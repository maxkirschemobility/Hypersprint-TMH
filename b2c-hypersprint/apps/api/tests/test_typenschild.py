import base64

import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from app.typenschild import (
    LEER, MAX_BILD_BYTES, STUB_ERGEBNIS, BedrockLeser, BildFehler, parse_antwort, pruefe_bild,
)

JPEG = b"\xff\xd8\xff\xe0" + b"\x00" * 100
PNG = b"\x89PNG\r\n\x1a\n" + b"\x00" * 100


def data_url(raw: bytes, typ: str = "jpeg") -> str:
    return f"data:image/{typ};base64," + base64.b64encode(raw).decode()


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub"))


# --- Validierung an der Grenze ---

def test_stub_liefert_deterministisches_ergebnis(client):
    r = client.post("/api/typenschild", json={"bild": data_url(JPEG)})
    assert r.status_code == 200
    assert r.json() == STUB_ERGEBNIS
    assert set(r.json()) == {"hersteller", "modell", "kategorie", "sicherheit"}


def test_png_und_webp_sind_erlaubt(client):
    assert client.post("/api/typenschild", json={"bild": data_url(PNG, "png")}).status_code == 200
    webp = b"RIFF\x00\x00\x00\x00WEBPVP8 " + b"\x00" * 50
    assert client.post("/api/typenschild", json={"bild": data_url(webp, "webp")}).status_code == 200


def test_falscher_typ_wird_mit_deutscher_meldung_abgelehnt(client):
    r = client.post("/api/typenschild", json={"bild": "data:image/gif;base64,R0lGOD"})
    assert r.status_code == 415
    assert "JPEG, PNG oder WebP" in r.json()["detail"]
    assert client.post("/api/typenschild", json={"bild": "kein bild"}).status_code == 415


def test_zu_grosses_bild_wird_abgelehnt(client):
    r = client.post("/api/typenschild", json={"bild": data_url(b"\xff\xd8" + b"\x00" * MAX_BILD_BYTES)})
    assert r.status_code == 413
    assert "zu groß" in r.json()["detail"]


def test_kaputtes_base64_und_falsche_signatur(client):
    r = client.post("/api/typenschild", json={"bild": "data:image/jpeg;base64,***"})
    assert r.status_code == 400
    r = client.post("/api/typenschild", json={"bild": data_url(PNG, "jpeg")})
    assert r.status_code == 415


def test_pruefe_bild_liefert_format_fuer_bedrock():
    assert pruefe_bild(data_url(JPEG, "jpg"))[0] == "jpeg"
    with pytest.raises(BildFehler):
        pruefe_bild(data_url(b"", "jpeg"))


def test_fehler_im_leser_wird_502_ohne_details():
    class Kaputt:
        def lese(self, fmt, raw):
            raise RuntimeError("arn:aws:secret")

    c = TestClient(create_app(llm_backend="stub", typenschild_leser=Kaputt()))
    r = c.post("/api/typenschild", json={"bild": data_url(JPEG)})
    assert r.status_code == 502
    assert "arn" not in r.text


# --- Parsing der Modellantwort ---

def test_parse_reines_json():
    t = '{"hersteller": "Fronius", "modell": "Symo GEN24 10.0 Plus", "kategorie": "wechselrichter", "sicherheit": "hoch"}'
    assert parse_antwort(t) == {"hersteller": "Fronius", "modell": "Symo GEN24 10.0 Plus", "kategorie": "wechselrichter", "sicherheit": "hoch"}


def test_parse_toleriert_codeblock_und_text():
    t = 'Hier ist das Ergebnis:\n```json\n{"hersteller": "BYD", "modell": "Battery-Box HVS", "kategorie": "Batterie", "sicherheit": "mittel"}\n```'
    assert parse_antwort(t) == {"hersteller": "BYD", "modell": "Battery-Box HVS", "kategorie": "speicher", "sicherheit": "mittel"}


def test_parse_normalisiert_unbekanntes():
    t = '{"hersteller": "  SMA ", "modell": "unbekannt", "kategorie": "toaster", "sicherheit": "sehr hoch"}'
    assert parse_antwort(t) == {"hersteller": "SMA", "modell": None, "kategorie": None, "sicherheit": "niedrig"}


def test_parse_kaputte_antwort_gibt_leeres_ergebnis():
    assert parse_antwort("Ich kann das nicht lesen.") == LEER
    assert parse_antwort("{kein json}") == LEER
    assert parse_antwort('{"hersteller": null, "modell": null, "sicherheit": "hoch"}')["sicherheit"] == "niedrig"


def test_bedrock_leser_schickt_bild_und_parst_antwort():
    class FakeClient:
        def __init__(self):
            self.kwargs = None

        def converse(self, **kwargs):
            self.kwargs = kwargs
            return {"output": {"message": {"content": [
                {"text": '```json\n{"hersteller": "SMA", "modell": "Sunny Boy 5.0", '},
                {"text": '"kategorie": "wechselrichter", "sicherheit": "hoch"}\n```'},
            ]}}}

    fake = FakeClient()
    ergebnis = BedrockLeser("model-x", "eu-central-1", client=fake).lese("png", PNG)
    assert ergebnis == {"hersteller": "SMA", "modell": "Sunny Boy 5.0", "kategorie": "wechselrichter", "sicherheit": "hoch"}
    assert fake.kwargs["modelId"] == "model-x"
    content = fake.kwargs["messages"][0]["content"]
    assert content[0]["image"] == {"format": "png", "source": {"bytes": PNG}}
    assert "JSON" in content[1]["text"]
