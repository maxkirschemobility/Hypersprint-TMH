"""Support-Kontaktformular: anlegen, auflisten, Grenzen (422) und Obergrenze des Speichers."""
import re

import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from app.supportkontakt import BESCHREIBUNG_MAX, DATEI_MAX_BYTES, Kontaktanfragen

ANFRAGE = {
    "rolle": "endkunde",
    "geraet": "wallbox",
    "nummer": " K-104718 ",
    "name": "Jana Krüger",
    "anschrift": "Musterweg 3, 64347 Griesheim",
    "handy": "+49 171 2345678",
    "email": "jana@example.de",
    "seriennummer": "clb–2611 004718",
    "beschreibung": "Die Ladestation zeigt seit gestern einen roten Ring und lädt nicht.",
    "dateien": [{"name": "ring.jpg", "groesse": 123456}],
}


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub"))


def test_anlegen_und_auflisten_neueste_zuerst(client):
    assert client.get("/api/support/kontakt").json() == {"anfragen": []}
    r = client.post("/api/support/kontakt", json=ANFRAGE)
    assert r.status_code == 201
    ticket = r.json()["ticket"]
    assert re.fullmatch(r"EY-[A-Z0-9]{6}", ticket)
    zweites = client.post("/api/support/kontakt", json={**ANFRAGE, "rolle": "installateur", "geraet": "hems"}).json()["ticket"]

    anfragen = client.get("/api/support/kontakt").json()["anfragen"]
    assert [a["ticket"] for a in anfragen] == [zweites, ticket]
    erste = anfragen[1]
    assert erste["nummer"] == "K-104718"  # getrimmt
    assert erste["seriennummer"] == "CLB-2611004718"  # normalisiert wie im Web
    assert erste["dateien"] == [{"name": "ring.jpg", "groesse": 123456}]
    assert erste["zeit"].startswith("20") and erste["name"] == "Jana Krüger"


def test_auswege_nummer_und_seriennummer_duerfen_fehlen(client):
    r = client.post("/api/support/kontakt", json={**ANFRAGE, "nummer": None, "seriennummer": "", "dateien": []})
    assert r.status_code == 201
    anfrage = client.get("/api/support/kontakt").json()["anfragen"][0]
    assert anfrage["nummer"] is None and anfrage["seriennummer"] is None


@pytest.mark.parametrize("aenderung", [
    {"rolle": "interessent"},
    {"geraet": "waermepumpe"},
    {"name": "   "},
    {"name": "x" * 81},
    {"anschrift": ""},
    {"anschrift": "x" * 201},
    {"nummer": "x" * 31},
    {"handy": "ruf mich an"},
    {"handy": "12345"},
    {"email": "jana@example"},
    {"email": "a" * 115 + "@ex.de"},
    {"seriennummer": "KURZ1"},
    {"seriennummer": "OHNEZIFFERN"},
    {"seriennummer": "CLB/2611/004718"},
    {"beschreibung": "zu kurz"},
    {"beschreibung": "x" * (BESCHREIBUNG_MAX + 1)},
    {"dateien": [{"name": f"{i}.jpg", "groesse": 1} for i in range(6)]},
    {"dateien": [{"name": "gross.pdf", "groesse": DATEI_MAX_BYTES + 1}]},
    {"dateien": [{"name": "", "groesse": 1}]},
])
def test_grenzen_422(client, aenderung):
    assert client.post("/api/support/kontakt", json={**ANFRAGE, **aenderung}).status_code == 422
    assert client.get("/api/support/kontakt").json() == {"anfragen": []}


def test_fehlermeldung_ist_deutsch(client):
    r = client.post("/api/support/kontakt", json={**ANFRAGE, "beschreibung": "kurz"})
    assert "mindestens 10 Zeichen" in r.json()["detail"][0]["msg"]


def test_obergrenze_aelteste_fliegen_raus():
    client = TestClient(create_app(llm_backend="stub", kontaktanfragen=Kontaktanfragen(max_anfragen=2)))
    tickets = [client.post("/api/support/kontakt", json={**ANFRAGE, "name": f"Person {i}"}).json()["ticket"] for i in range(3)]
    anfragen = client.get("/api/support/kontakt").json()["anfragen"]
    assert [a["ticket"] for a in anfragen] == [tickets[2], tickets[1]]


def test_standard_obergrenze_200():
    speicher = Kontaktanfragen()
    for i in range(205):
        speicher.anlegen({"name": str(i)})
    liste = speicher.liste()
    assert len(liste) == 200 and liste[0]["name"] == "204" and liste[-1]["name"] == "5"
