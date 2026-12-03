"""Wissenslücken: Anonymisierung, Dedupe, Sortierung, Speicher (memory + aws-Attrappe) und Endpunkte."""
from decimal import Decimal

import pytest
from fastapi.testclient import TestClient

from app import luecken
from app.angaben import anonymisiere
from app.main import create_app
from app.wissen import MemoryStore as WissenMemoryStore

RECHNUNG = "Kann ich die Rechnung für die Steuererklärung als Handwerkerleistung absetzen?"
SMART_METER = "Hallo, brauche ich für das Paket einen Smart Meter? Und muss ich mich selbst beim Netzbetreiber anmelden?"


@pytest.fixture
def uhr(monkeypatch):
    """Steuerbare Zeit: jeder Aufruf eine Sekunde später."""
    zeiten = iter(f"2026-12-03T10:00:{s:02d}.000+00:00" for s in range(60))
    monkeypatch.setattr(luecken, "_jetzt", lambda: next(zeiten))


# ---------- Anonymisierung ----------

def test_anonymisiert_email_telefon_seriennummer_plz():
    text = anonymisiere("Bin max.muster@example.de, Tel 0171 1234567, SN ABC123456, wohne in 80331 München. Geht das?")
    for verboten in ("max.muster", "@", "0171", "1234567", "ABC123456", "80331"):
        assert verboten not in text
    assert "[…]" in text and "München" in text and "Geht das?" in text


def test_ohne_daten_bleibt_frage_gleich():
    assert anonymisiere(RECHNUNG) == RECHNUNG


# ---------- MemoryStore ----------

def test_gleiche_frage_zaehlt_hoch(uhr):
    store = luecken.MemoryStore()
    store.merken("Ist die Wallbox steuerlich absetzbar?", "bidi", "endkunde")
    zweit = store.merken("ist die wallbox   steuerlich absetzbar", "bidi", "endkunde")
    [eintrag] = store.list()
    assert eintrag["anzahl"] == 2 == zweit["anzahl"]
    assert eintrag["zuerst"] < eintrag["zuletzt"]
    assert set(eintrag) == {"id", "frage", "anzahl", "thema", "absender", "zuerst", "zuletzt"}


def test_speichert_nur_anonymisierte_frage():
    store = luecken.MemoryStore()
    store.merken("Darf ich unter 0171 1234567 oder max@example.de in 80331 die SN ABC123456 nennen?", "allgemein", "unbekannt")
    gespeichert = str(store.list())
    for verboten in ("0171", "max@example.de", "80331", "ABC123456"):
        assert verboten not in gespeichert


def test_frage_wird_gekappt():
    store = luecken.MemoryStore()
    assert len(store.merken("Warum " * 100 + "?", "allgemein", "unbekannt")["frage"]) <= 200


def test_leere_frage_wird_nicht_gespeichert():
    store = luecken.MemoryStore()
    assert store.merken("?! 80331", "allgemein", "unbekannt") is None
    assert store.list() == []


def test_list_sortiert_nach_zuletzt_absteigend_hoechstens_50(uhr):
    store = luecken.MemoryStore()
    store.merken("Frage eins?", "allgemein", "unbekannt")
    store.merken("Frage zwei?", "allgemein", "unbekannt")
    store.merken("Frage eins?", "allgemein", "unbekannt")
    assert [e["frage"] for e in store.list()] == ["Frage eins?", "Frage zwei?"]


def test_list_hoechstens_50():
    store = luecken.MemoryStore()
    for i in range(55):
        store.merken(f"Frage Nummer {chr(97 + i % 26)}{chr(97 + i // 26)}?", "allgemein", "unbekannt")
    assert len(store.list()) == 50


# ---------- AwsStore gegen eine kleine DynamoDB-Attrappe ----------

class FakeTable:
    def __init__(self):
        self.items: dict[str, dict] = {}

    def update_item(self, Key, UpdateExpression, ExpressionAttributeNames, ExpressionAttributeValues, ReturnValues):
        assert "if_not_exists(#e, :j)" in UpdateExpression and "ADD #n :eins" in UpdateExpression
        n, v = ExpressionAttributeNames, ExpressionAttributeValues
        item = self.items.setdefault(Key["id"], {"id": Key["id"]})
        item.update({n["#f"]: v[":f"], n["#t"]: v[":t"], n["#a"]: v[":a"], n["#l"]: v[":j"]})
        item.setdefault(n["#e"], v[":j"])
        item[n["#n"]] = Decimal(item.get(n["#n"], 0)) + v[":eins"]  # so liefert boto3 Zahlen
        return {"Attributes": dict(item)}

    def scan(self, **kwargs):
        return {"Items": [dict(i) for i in self.items.values()]}


def aws_store(table: FakeTable) -> luecken.AwsStore:
    store = luecken.AwsStore.__new__(luecken.AwsStore)
    store._table = table
    return store


def test_aws_store_zaehlt_hoch_und_liefert_ints(uhr):
    table = FakeTable()
    store = aws_store(table)
    store.merken("Gibt es Förderung für die Wallbox?", "bidi", "endkunde")
    store.merken("Gibt es Förderung für die Wallbox", "bidi", "endkunde")
    store.merken("Andere Frage?", "allgemein", "unbekannt")
    liste = store.list()
    assert [e["frage"] for e in liste] == ["Andere Frage?", "Gibt es Förderung für die Wallbox"]  # letzte Formulierung
    assert liste[1]["anzahl"] == 2 and isinstance(liste[1]["anzahl"], int)
    assert liste[1]["zuerst"] < liste[1]["zuletzt"]


# ---------- Endpunkte ----------

class KaputterStore:
    def merken(self, frage, thema, absender):
        raise RuntimeError("DynamoDB down")

    def list(self):
        return []


def _client(store) -> TestClient:
    return TestClient(create_app(llm_backend="stub", wissen_store=WissenMemoryStore(), luecken_store=store))


def test_vorschlag_mit_luecke_wird_gesammelt():
    client = _client(luecken.MemoryStore())
    for _ in range(2):
        assert client.post("/api/support/vorschlag", json={"anfrage": RECHNUNG}).status_code == 200
    r = client.get("/api/support/luecken")
    assert r.status_code == 200
    [eintrag] = r.json()["luecken"]
    assert eintrag["anzahl"] == 2
    assert "Steuererklärung" in eintrag["frage"]
    assert eintrag["thema"] == "allgemein" and eintrag["absender"] == "endkunde"


def test_vorschlag_ohne_luecke_wird_nicht_gesammelt():
    client = _client(luecken.MemoryStore())
    assert client.post("/api/support/vorschlag", json={"anfrage": SMART_METER}).json()["wissensluecke"] is None
    assert client.get("/api/support/luecken").json() == {"luecken": []}


def test_speicherfehler_verhindert_vorschlag_nicht():
    r = _client(KaputterStore()).post("/api/support/vorschlag", json={"anfrage": RECHNUNG})
    assert r.status_code == 200 and r.json()["wissensluecke"]


def test_stoerung_ist_keine_wissensluecke():
    """Eine Störung wird weitergeleitet, nicht als offenes Wissens-Thema gesammelt; die Antwort bestätigt die Störungsmeldung."""
    from fastapi.testclient import TestClient

    from app.luecken import MemoryStore as LueckenSpeicher
    from app.main import create_app

    c = TestClient(create_app(llm_backend="stub", luecken_store=LueckenSpeicher()))
    v = c.post("/api/support/vorschlag", json={"anfrage": "Der Energy Manager ist offline, in der App sehe ich keine Daten mehr.", "kanal": "telefon"}).json()
    assert v["stoerung"] is True
    assert v["wissensluecke"] is None
    assert "Störung" in v["antwort"]
    assert c.get("/api/support/luecken").json()["luecken"] == []
