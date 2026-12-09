import json

import pytest
from fastapi.testclient import TestClient

from app.main import create_app


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub"))


def parse_sse(body: str) -> list[tuple[str, dict]]:
    events = []
    for block in body.strip().split("\n\n"):
        lines = dict(line.split(": ", 1) for line in block.splitlines())
        events.append((lines["event"], json.loads(lines["data"])))
    return events


def test_health(client):
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok", "llm": "stub"}


def test_tariffs_are_marked_as_mock(client):
    r = client.get("/api/tariffs")
    assert r.status_code == 200
    body = r.json()
    assert body["mock"] is True
    assert len(body["tariffs"]) >= 2
    assert {"id", "name", "price_ct_per_kwh"} <= body["tariffs"][0].keys()


def test_chat_streams_text_and_done(client):
    r = client.post("/api/chat", json={"messages": [{"role": "user", "content": "Hallo"}]})
    assert r.status_code == 200
    assert r.headers["content-type"].startswith("text/event-stream")
    events = parse_sse(r.text)
    assert events[0][0] == "text"
    assert events[-1][0] == "done"


def test_chat_runs_tool_when_asked_for_tariffs(client):
    r = client.post("/api/chat", json={"messages": [{"role": "user", "content": "Welche Tarife gibt es?"}]})
    names = [e[0] for e in parse_sse(r.text)]
    assert "tool" in names
    tool = next(d for n, d in parse_sse(r.text) if n == "tool")
    assert tool["name"] == "get_tariffs"
    assert tool["result"]["mock"] is True


def test_chat_rejects_empty_messages(client):
    r = client.post("/api/chat", json={"messages": []})
    assert r.status_code == 422


def test_agent_sends_bedrock_shaped_tool_blocks():
    """Bedrock verlangt toolUse.toolUseId (nicht id); der Stub validiert das nicht, also hier prüfen."""
    from app.agent import run_agent

    seen = []

    class Spy:
        name = "spy"

        def stream(self, system, messages, tools):
            seen.append(messages)
            if len(seen) == 1:
                yield "tool_use", {"toolUseId": "t1", "name": "get_tariffs", "input": {}}
                yield "stop", "tool_use"
            else:
                yield "text", "ok"
                yield "stop", "end_turn"

    list(run_agent(Spy(), [{"role": "user", "content": "Tarife?"}]))
    tool_use = seen[1][-2]["content"][0]["toolUse"]
    assert tool_use["toolUseId"] == "t1" and "id" not in tool_use
    assert seen[1][-1]["content"][0]["toolResult"]["toolUseId"] == "t1"


def test_cors_is_off_by_default_and_on_via_env(monkeypatch):
    assert "access-control-allow-origin" not in TestClient(create_app("stub")).get(
        "/api/health", headers={"Origin": "http://localhost:3000"}).headers
    monkeypatch.setenv("HS_CORS_ORIGINS", '["http://localhost:3000"]')
    r = TestClient(create_app("stub")).get("/api/health", headers={"Origin": "http://localhost:3000"})
    assert r.headers["access-control-allow-origin"] == "http://localhost:3000"


def test_chat_accepts_channel_focus_and_passes_it_to_prompt():
    from app.agent import build_system_prompt

    assert "Mercedes" in build_system_prompt("Kunde kommt über Mercedes")
    assert build_system_prompt(None) == build_system_prompt("")
    client = TestClient(create_app("stub"))
    res = client.post(
        "/api/chat",
        json={"channel": "oem-mercedes", "focus": "Kunde kommt über Mercedes", "messages": [{"role": "user", "content": "Hallo"}]},
    )
    assert res.status_code == 200
    assert "event: done" in res.text


def test_chat_rejects_overlong_focus():
    client = TestClient(create_app("stub"))
    res = client.post("/api/chat", json={"focus": "x" * 601, "messages": [{"role": "user", "content": "Hi"}]})
    assert res.status_code == 422


def test_chat_rejects_oversized_input(client):
    long = {"role": "user", "content": "x" * 4001}
    assert client.post("/api/chat", json={"messages": [long]}).status_code == 422
    many = [{"role": "user", "content": "hi"}] * 41
    assert client.post("/api/chat", json={"messages": many}).status_code == 422
    total = [{"role": "user", "content": "x" * 3900}] * 6
    assert client.post("/api/chat", json={"messages": total}).status_code == 422


def test_chat_error_does_not_leak_details(monkeypatch):
    import app.main as main

    def boom(*a, **k):
        raise RuntimeError("arn:aws:bedrock:eu-central-1:123456789012:secret")
        yield  # pragma: no cover

    monkeypatch.setattr(main, "run_agent", boom)
    r = TestClient(main.create_app("stub")).post("/api/chat", json={"messages": [{"role": "user", "content": "Hi"}]})
    assert "123456789012" not in r.text
    assert "event: error" in r.text


def test_system_prompt_contains_baukasten_config():
    from app.agent import build_system_prompt

    p = build_system_prompt(None, {"auswahl": {"pv": "have"}, "autarkie": 30})
    assert "update_baukasten" in p and '"pv": "have"' in p


def test_chat_stub_emits_update_baukasten_event_and_rejects_big_config():
    client = TestClient(create_app("stub"))
    res = client.post(
        "/api/chat",
        json={"config": {"auswahl": {"pv": "none"}}, "messages": [{"role": "user", "content": "Ich habe einen Speicher"}]},
    )
    assert "event: tool" in res.text and "update_baukasten" in res.text
    big = client.post("/api/chat", json={"config": {"x": "y" * 5000}, "messages": [{"role": "user", "content": "Hi"}]})
    assert big.status_code == 422
