"""Vorgemerkte Angebote aus dem Konfigurator: anlegen, auflisten, Einwilligung, Grenzen (422) und Obergrenze."""
import re

import pytest
from fastapi.testclient import TestClient

from app.angebote import Angebote
from app.leads import KONFIGURATION_MAX
from app.main import create_app

ANGEBOT = {
    "email": " jana@example.de ",
    "vorname": "Jana",
    "einwilligung": True,
    "link": "https://example.de/eyond-home/?plz=64347#konfigurator",
    "konfiguration": {"plz": "64347", "pv": "ja", "kwp": 9, "neuesFeld": True},
    "ergebnis": {
        "passt": True, "empfehlung": "ChargeLine BiDi und eyond Energiemanager", "ersparnis_jahr": 812,
        "autarkie_heute": 38, "autarkie_nachher": 71, "amortisation_jahre": 4.2, "hardware": 3400,
        "anlage": [{"label": "PV-Anlage", "wert": "9 kWp · SMA"}], "pruefungen": [],
    },
}


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub"))


def test_anlegen_und_auflisten_neueste_zuerst(client):
    assert client.get("/api/angebote").json() == {"angebote": []}
    r = client.post("/api/angebote", json=ANGEBOT)
    assert r.status_code == 201
    erster = r.json()["id"]
    assert re.fullmatch(r"A-[A-Z0-9]{6}", erster)
    zweiter = client.post("/api/angebote", json={**ANGEBOT, "vorname": None}).json()["id"]

    angebote = client.get("/api/angebote").json()["angebote"]
    assert [a["id"] for a in angebote] == [zweiter, erster]
    assert angebote[0]["vorname"] is None
    alt = angebote[1]
    assert alt["email"] == "jana@example.de"  # getrimmt
    assert alt["konfiguration"]["neuesFeld"] is True
    assert alt["link"].startswith("https://")
    assert alt["zeit"]
    # Vormerkungen landen nicht bei den Leads der Partnerbetriebe
    assert client.get("/api/leads").json() == {"leads": []}


def test_vorname_leer_wird_none(client):
    client.post("/api/angebote", json={**ANGEBOT, "vorname": "  "})
    (a,) = client.get("/api/angebote").json()["angebote"]
    assert a["vorname"] is None


def test_ohne_einwilligung_422(client):
    assert client.post("/api/angebote", json={**ANGEBOT, "einwilligung": False}).status_code == 422
    body = {k: v for k, v in ANGEBOT.items() if k != "einwilligung"}
    assert client.post("/api/angebote", json=body).status_code == 422
    assert client.get("/api/angebote").json() == {"angebote": []}


@pytest.mark.parametrize("aenderung", [
    {"email": "keine-mail"},
    {"email": ""},
    {"vorname": "x" * 61},
    {"link": "javascript:alert(1)"},
    {"konfiguration": {"text": "x" * KONFIGURATION_MAX}},
    {"ergebnis": {**ANGEBOT["ergebnis"], "autarkie_nachher": 101}},
])
def test_grenzen_422(client, aenderung):
    assert client.post("/api/angebote", json={**ANGEBOT, **aenderung}).status_code == 422


def test_obergrenze_aelteste_fliegen_raus():
    speicher = Angebote(max_angebote=3)
    ids = [speicher.anlegen({"email": f"k{i}@x.de"}) for i in range(5)]
    assert [a["id"] for a in speicher.liste()] == list(reversed(ids[2:]))
