import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from app.uebergabe import Uebergabe

CODE = "abcDEF123_-abcDEF12345"
ERGEBNIS = {"hersteller": "SMA", "modell": "Sunny Tripower 8.0", "kategorie": "wechselrichter", "sicherheit": "hoch"}


class Uhr:
    def __init__(self):
        self.jetzt = 0.0

    def __call__(self) -> float:
        return self.jetzt


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub"))


def test_ablegen_und_einmalig_abholen(client):
    assert client.get(f"/api/uebergabe/{CODE}").json() == {"ergebnis": None}
    r = client.put(f"/api/uebergabe/{CODE}", json=ERGEBNIS)
    assert r.status_code == 204
    assert client.get(f"/api/uebergabe/{CODE}").json() == {"ergebnis": ERGEBNIS}
    assert client.get(f"/api/uebergabe/{CODE}").json() == {"ergebnis": None}


def test_nur_die_vier_felder_werden_gespeichert(client):
    client.put(f"/api/uebergabe/{CODE}", json={**ERGEBNIS, "bild": "data:image/jpeg;base64,AAAA"})
    assert client.get(f"/api/uebergabe/{CODE}").json() == {"ergebnis": ERGEBNIS}


@pytest.mark.parametrize("code", ["kurz", "a" * 65, "mit.punkt.und.genug.zeichen", "leer zeichen 1234567"])
def test_ungueltiger_code(client, code):
    assert client.put(f"/api/uebergabe/{code}", json=ERGEBNIS).status_code == 422
    assert client.get(f"/api/uebergabe/{code}").status_code == 422


@pytest.mark.parametrize("body", [
    {**ERGEBNIS, "kategorie": "toaster"},
    {**ERGEBNIS, "sicherheit": "sehr"},
    {**ERGEBNIS, "modell": "x" * 81},
    {"hersteller": None, "modell": None, "kategorie": None, "sicherheit": "niedrig"},
    {"hersteller": "SMA"},
])
def test_ungueltiges_ergebnis(client, body):
    assert client.put(f"/api/uebergabe/{CODE}", json=body).status_code == 422


def test_verfall_nach_15_minuten():
    uhr = Uhr()
    client = TestClient(create_app(llm_backend="stub", uebergabe=Uebergabe(uhr=uhr)))
    client.put(f"/api/uebergabe/{CODE}", json=ERGEBNIS)
    uhr.jetzt = 15 * 60 - 1
    assert client.get(f"/api/uebergabe/{CODE}").json() == {"ergebnis": ERGEBNIS}
    client.put(f"/api/uebergabe/{CODE}", json=ERGEBNIS)
    uhr.jetzt += 15 * 60
    assert client.get(f"/api/uebergabe/{CODE}").json() == {"ergebnis": None}


def test_aelteste_fliegen_raus_wenn_voll():
    speicher = Uebergabe(max_eintraege=2)
    for code in ("a", "b", "c"):
        speicher.ablegen(code, {"modell": code})
    assert speicher.abholen("a") is None
    assert speicher.abholen("b") == {"modell": "b"}
    assert speicher.abholen("c") == {"modell": "c"}
