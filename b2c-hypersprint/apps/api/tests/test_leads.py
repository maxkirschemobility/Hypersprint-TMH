"""Leads aus dem Konfigurator: anlegen, auflisten, Einwilligung, Grenzen (422) und Obergrenze des Speichers."""
import re

import pytest
from fastapi.testclient import TestClient

from app.leads import KONFIGURATION_MAX, NACHRICHT_MAX, Leads
from app.main import create_app

LEAD = {
    "vorname": " Jana ",
    "nachname": "Krüger",
    "email": "jana@example.de",
    "telefon": "0171 2345678",
    "nachricht": "Bitte nachmittags anrufen.",
    "plz": "64347",
    "einwilligung": True,
    "link": "https://example.de/eyond-home/?plz=64347#konfigurator",
    "konfiguration": {"plz": "64347", "pv": "ja", "kwp": 9, "geraete": {"pv": {"name": "SMA", "klasse": "kompatibel"}}, "neuesFeld": True},
    "ergebnis": {
        "passt": True, "empfehlung": "ChargeLine BiDi und eyond Energiemanager", "ersparnis_jahr": 812,
        "autarkie_heute": 38, "autarkie_nachher": 71, "amortisation_jahre": 4.2, "hardware": 3400,
        "anlage": [{"label": "PV-Anlage", "wert": "9 kWp · SMA"}],
        "pruefungen": [{"label": "PV-Anlage", "text": "SMA laut Liste kompatibel.", "stand": "ok"}],
    },
}


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub"))


def test_anlegen_und_auflisten_neueste_zuerst(client):
    assert client.get("/api/leads").json() == {"leads": []}
    r = client.post("/api/leads", json=LEAD)
    assert r.status_code == 201
    erster = r.json()["id"]
    assert re.fullmatch(r"L-[A-Z0-9]{6}", erster)
    zweiter = client.post("/api/leads", json={**LEAD, "vorname": "Tom"}).json()["id"]

    leads = client.get("/api/leads").json()["leads"]
    assert [l["id"] for l in leads] == [zweiter, erster]
    alt = leads[1]
    assert alt["vorname"] == "Jana"  # getrimmt
    assert alt["konfiguration"]["neuesFeld"] is True  # Zustand geht generisch mit
    assert alt["ergebnis"]["pruefungen"][0]["stand"] == "ok"
    assert alt["zeit"]


def test_ohne_einwilligung_422(client):
    assert client.post("/api/leads", json={**LEAD, "einwilligung": False}).status_code == 422
    body = {k: v for k, v in LEAD.items() if k != "einwilligung"}
    assert client.post("/api/leads", json=body).status_code == 422
    assert client.get("/api/leads").json() == {"leads": []}


def test_optionale_felder_leer_werden_none(client):
    client.post("/api/leads", json={**LEAD, "telefon": "", "nachricht": "  "})
    (lead,) = client.get("/api/leads").json()["leads"]
    assert lead["telefon"] is None and lead["nachricht"] is None


@pytest.mark.parametrize("aenderung", [
    {"email": "keine-mail"},
    {"telefon": "abc"},
    {"plz": "6434"},
    {"vorname": ""},
    {"nachname": "x" * 61},
    {"nachricht": "x" * (NACHRICHT_MAX + 1)},
    {"link": "javascript:alert(1)"},
    {"konfiguration": {"text": "x" * KONFIGURATION_MAX}},
    {"ergebnis": {**LEAD["ergebnis"], "autarkie_nachher": 101}},
    {"ergebnis": {**LEAD["ergebnis"], "pruefungen": [{"label": "X", "text": "y", "stand": "kaputt"}]}},
])
def test_grenzen_422(client, aenderung):
    assert client.post("/api/leads", json={**LEAD, **aenderung}).status_code == 422


def test_obergrenze_aelteste_fliegen_raus():
    speicher = Leads(max_leads=3)
    ids = [speicher.anlegen({"vorname": f"K{i}"}) for i in range(5)]
    assert [l["id"] for l in speicher.liste()] == list(reversed(ids[2:]))
