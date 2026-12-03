import base64

import pytest
from fastapi.testclient import TestClient

from app.groesse import MAX_BODY_BYTES, MAX_BODY_BYTES_BILD, grenze_fuer
from app.main import MAX_SCREENSHOT_BYTES, create_app

CHAT = {"messages": [{"role": "user", "content": "Hallo"}]}
JSON = {"content-type": "application/json"}


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub"))


def test_chat_ist_standardmaessig_aus(monkeypatch):
    monkeypatch.delenv("HS_CHAT_AKTIV", raising=False)
    assert TestClient(create_app("stub")).post("/api/chat", json=CHAT).status_code == 404


def test_chat_per_einstellung_an(monkeypatch):
    monkeypatch.setenv("HS_CHAT_AKTIV", "true")
    r = TestClient(create_app("stub")).post("/api/chat", json=CHAT)
    assert r.status_code == 200
    assert r.headers["content-type"].startswith("text/event-stream")


def test_zu_grosse_content_length_wird_mit_413_abgelehnt(client):
    r = client.post("/api/support/kontakt", content=b"x" * (MAX_BODY_BYTES + 1), headers=JSON)
    assert r.status_code == 413
    assert r.json() == {"detail": "Die Anfrage ist zu groß."}


def test_ohne_content_length_zaehlt_der_gelesene_body(client):
    def stuecke():
        for _ in range(3):
            yield b"x" * (MAX_BODY_BYTES // 2)

    assert client.post("/api/leads", content=stuecke(), headers=JSON).status_code == 413


def test_kleiner_body_ohne_content_length_kommt_an(client):
    def stuecke():
        yield b'{"anfrage": '
        yield b"1}"

    # Kommt durch die Grenze und scheitert erst an der Validierung (422), nicht mit 413.
    assert client.post("/api/support/vorschlag", content=stuecke(), headers=JSON).status_code == 422


def test_unter_der_grenze_normal(client):
    assert client.post("/api/support/kontakt", json={}).status_code == 422


def test_bild_endpunkte_duerfen_groessere_bodies_schicken():
    groesster = len(base64.b64encode(b"\xff" * MAX_SCREENSHOT_BYTES)) + 200_000  # Base64 + Markierungen/Text
    assert MAX_BODY_BYTES < groesster <= MAX_BODY_BYTES_BILD
    assert grenze_fuer("/api/feedback") == MAX_BODY_BYTES_BILD
    assert grenze_fuer("/api/typenschild") == MAX_BODY_BYTES_BILD
    assert grenze_fuer("/api/leads") == MAX_BODY_BYTES


def test_feedback_mit_groesstem_screenshot_passiert_die_grenze(client):
    bild = "data:image/jpeg;base64," + base64.b64encode(b"\xff\xd8" + b"\x00" * (MAX_SCREENSHOT_BYTES - 2)).decode()
    r = client.post("/api/feedback", json={"name": "A", "comment": "B", "page": "/", "screenshot": bild})
    assert r.status_code != 413
    assert client.post("/api/feedback", content=b"x" * (MAX_BODY_BYTES_BILD + 1), headers=JSON).status_code == 413
