"""Zurücksetzen der Testdaten vor jedem Interview: leert nur die In-Memory-Stores, nie Feedback, Wissen oder Lücken."""
import base64

import pytest
from fastapi.testclient import TestClient

from app.angebote import Angebote
from app.leads import Leads
from app.luecken import MemoryStore as MemoryLueckenStore
from app.main import create_app
from app.supportkontakt import Kontaktanfragen
from app.uebergabe import Uebergabe

URL = "/api/testdaten/zuruecksetzen"
BESTAETIGT = {"bestaetigung": "ZURUECKSETZEN"}
JPEG = base64.b64encode(b"\xff\xd8\xff\xe0fake-jpeg-bytes").decode()
FEEDBACK = {"name": "Moderation", "comment": "E1: Notiz", "page": "/eyond-home/", "screenshot": f"data:image/jpeg;base64,{JPEG}"}


@pytest.fixture
def stores():
    return {
        "leads": Leads(), "angebote": Angebote(), "kontaktanfragen": Kontaktanfragen(), "uebergabe": Uebergabe(),
        "luecken_store": MemoryLueckenStore(),
    }


@pytest.fixture
def client(stores):
    return TestClient(create_app(llm_backend="stub", **stores))


def _befuellen(stores):
    for _ in range(3):
        stores["leads"].anlegen({"vorname": "Jana"})
    stores["angebote"].anlegen({"vorname": "Jana"})
    stores["kontaktanfragen"].anlegen({"name": "Erika"})
    stores["kontaktanfragen"].anlegen({"name": "Max"})
    stores["uebergabe"].ablegen("a" * 16, {"hersteller": "SMA"})


def test_leert_stores_und_meldet_zaehler(client, stores):
    _befuellen(stores)
    r = client.post(URL, json=BESTAETIGT)
    assert r.status_code == 200
    assert r.json() == {"geloescht": {"leads": 3, "angebote": 1, "support_anfragen": 2, "uebergaben": 1}}
    assert client.get("/api/leads").json() == {"leads": []}
    assert client.get("/api/angebote").json() == {"angebote": []}
    assert client.get("/api/support/kontakt").json() == {"anfragen": []}
    assert client.get(f"/api/uebergabe/{'a' * 16}").json() == {"ergebnis": None}


def test_leere_stores_ergeben_nullen(client):
    r = client.post(URL, json=BESTAETIGT)
    assert r.json() == {"geloescht": {"leads": 0, "angebote": 0, "support_anfragen": 0, "uebergaben": 0}}


@pytest.mark.parametrize("body", [None, {}, {"bestaetigung": "ja"}, {"bestaetigung": "zuruecksetzen"}])
def test_ohne_bestaetigung_400_und_nichts_geloescht(client, stores, body):
    _befuellen(stores)
    r = client.post(URL, json=body) if body is not None else client.post(URL)
    assert r.status_code == 400
    assert len(client.get("/api/leads").json()["leads"]) == 3


def test_feedback_wissen_und_luecken_bleiben(client, stores):
    stores["luecken_store"].merken("Wie lange dauert die Installation?", "installation", "endkunde")
    r = client.post("/api/feedback", json=FEEDBACK)
    assert r.status_code == 201
    wissen_vorher = client.get("/api/wissen").json()
    client.post(URL, json=BESTAETIGT)
    assert len(client.get("/api/feedback").json()["items"]) == 1
    assert len(client.get("/api/support/luecken").json()["luecken"]) == 1
    assert client.get("/api/wissen").json() == wissen_vorher
