import json

import pytest
from fastapi.testclient import TestClient

from app.agent import build_energy_manager_prompt, run_agent
from app.briefing import fallback_briefing, make_briefing
from app.main import create_app

PASSPORT = {
    "plz": "80331",
    "objekt": {"installationsort": "Garage", "stellplatz": "ja"},
    "fotos": {"installationsort": "data:abc", "zaehlerschrank": None},
    "check": {"smartMeter": "nein", "pv": "ja", "pvKwp": "8.4", "speicher": "ja", "speicherKwh": "10",
              "wallbox": "ja", "wallboxBidi": "nein", "fahrzeugBidi": "ja"},
    "kontakt": {"vorname": "Erika", "email": "erika@example.com"},
    "einwilligungen": {"weitergabe": True},
}


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub"))


class RecordingLLM:
    name = "rec"

    def __init__(self):
        self.tools = None

    def stream(self, system, messages, tools):
        self.tools = tools
        yield "text", "ok"
        yield "stop", "end_turn"


class BrokenLLM:
    name = "broken"

    def stream(self, system, messages, tools):
        raise RuntimeError("boom")
        yield


def test_chat_with_passport_streams_text(client):
    r = client.post("/api/chat", json={"passport": PASSPORT, "messages": [{"role": "user", "content": "Hallo"}]})
    assert r.status_code == 200
    assert "event: text" in r.text


def test_stub_answers_smart_meter_question(client):
    r = client.post("/api/chat", json={"passport": PASSPORT, "messages": [{"role": "user", "content": "Brauche ich einen Smart Meter?"}]})
    assert "Metrify" in r.text


def test_prompt_has_prices_and_no_contact_data():
    prompt = build_energy_manager_prompt(PASSPORT)
    assert "3.789 €" in prompt
    assert "6 € pro Monat" in prompt
    assert "erika@example.com" not in prompt
    assert "einwilligungen" not in prompt
    assert "data:abc" not in prompt


def test_passport_mode_filters_tools():
    llm = RecordingLLM()
    list(run_agent(llm, [{"role": "user", "content": "Hi"}], passport=PASSPORT))
    names = {t["toolSpec"]["name"] for t in llm.tools}
    assert names == {"get_tariffs", "check_compatibility"}


def test_briefing_endpoint_with_stub(client):
    r = client.post("/api/briefing", json={"passport": PASSPORT})
    assert r.status_code == 200
    body = r.json()
    assert body["text"].startswith("- ")
    assert body["quelle"] == "llm"


def test_briefing_falls_back_on_llm_error():
    result = make_briefing(BrokenLLM(), PASSPORT)
    assert result["quelle"] == "vorlage"
    assert "PV" in result["text"]
    assert result["text"].startswith("- ")


def test_fallback_briefing_lines():
    lines = fallback_briefing(PASSPORT).splitlines()
    assert all(line.startswith("- ") for line in lines)


def test_oversized_passport_rejected(client):
    big = {"x": "a" * 5000}
    assert client.post("/api/briefing", json={"passport": big}).status_code == 422
    r = client.post("/api/chat", json={"passport": big, "messages": [{"role": "user", "content": "Hi"}]})
    assert r.status_code == 422
