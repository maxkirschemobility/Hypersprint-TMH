from pathlib import Path

import pytest
from botocore.exceptions import ClientError
from fastapi.testclient import TestClient

from app.main import create_app
from app.wissen import START_EINTRAEGE, AwsStore, Konflikt, MemoryStore, NotFound, freigegeben, wissen_fuer_ki

ROOT = Path(__file__).resolve().parents[3]


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub", wissen_store=MemoryStore()))


def body_von(eintrag: dict, **aenderungen) -> dict:
    felder = ("version", "thema", "frage", "antwort_kunde", "hinweis_installateur", "kanaele", "status", "geaendert_von")
    return {**{k: eintrag[k] for k in felder}, **aenderungen}


def test_startbestand_hat_genau_eine_quelle():
    # Das Web importiert apps/api/app/wissen_start.json direkt (apps/web/lib/wissensbasis.ts), eine Kopie gibt es nicht.
    assert (ROOT / "apps/api/app/wissen_start.json").is_file()
    assert not (ROOT / "apps/web/content/wissen-start.json").exists()
    assert "api/app/wissen_start.json" in (ROOT / "apps/web/lib/wissensbasis.ts").read_text()


def test_get_liefert_startbestand_in_reihenfolge(client):
    r = client.get("/api/wissen")
    assert r.status_code == 200
    assert r.json()["eintraege"] == START_EINTRAEGE


def test_put_erhoeht_version_und_setzt_geaendert_am(client):
    alt = client.get("/api/wissen").json()["eintraege"][0]
    r = client.put(f"/api/wissen/{alt['id']}", json=body_von(alt, thema="  Neues Thema  ", geaendert_von="Support"))
    assert r.status_code == 200
    neu = r.json()
    assert neu["id"] == alt["id"] and neu["version"] == alt["version"] + 1
    assert neu["thema"] == "Neues Thema" and neu["geaendert_von"] == "Support"
    assert neu["geaendert_am"] != alt["geaendert_am"] and neu["geaendert_am"].endswith("+00:00")
    assert "." not in neu["geaendert_am"]  # Sekundengenau
    liste = client.get("/api/wissen").json()["eintraege"]
    assert liste[0] == neu and [e["id"] for e in liste] == [e["id"] for e in START_EINTRAEGE]


def test_put_mit_alter_version_ist_409_mit_aktuellem_stand(client):
    alt = client.get("/api/wissen").json()["eintraege"][1]
    aktuell = client.put(f"/api/wissen/{alt['id']}", json=body_von(alt, frage="Erste Änderung?")).json()
    r = client.put(f"/api/wissen/{alt['id']}", json=body_von(alt, frage="Zweite Änderung?"))
    assert r.status_code == 409
    assert r.json()["aktuell"] == aktuell and r.json()["detail"]


def test_unbekannte_id_ist_404(client):
    alt = START_EINTRAEGE[0]
    assert client.put("/api/wissen/gibt-es-nicht", json=body_von(alt)).status_code == 404


@pytest.mark.parametrize(
    "aenderung",
    [
        {"thema": "x" * 61},
        {"frage": "x" * 201},
        {"antwort_kunde": "x" * 601},
        {"hinweis_installateur": "x" * 601},
        {"geaendert_von": "x" * 61},
        {"thema": "   "},
        {"antwort_kunde": ""},
        {"geaendert_von": " "},
        {"kanaele": ["faq", "newsletter"]},
        {"kanaele": ["faq", "faq"]},
        {"status": "archiviert"},
        {"version": "eins"},
    ],
)
def test_ungueltige_eingaben_sind_422(client, aenderung):
    alt = START_EINTRAEGE[0]
    r = client.put(f"/api/wissen/{alt['id']}", json=body_von(alt, **aenderung))
    assert r.status_code == 422
    assert client.get("/api/wissen").json()["eintraege"][0] == alt


def test_freigegeben_filtert_status_und_kanal_stabil():
    eintraege = [
        {"id": "a", "status": "freigegeben", "kanaele": ["faq", "briefing"]},
        {"id": "b", "status": "entwurf", "kanaele": ["faq", "briefing"]},
        {"id": "c", "status": "freigegeben", "kanaele": ["einwand"]},
        {"id": "d", "status": "freigegeben", "kanaele": ["briefing"]},
    ]
    assert [e["id"] for e in freigegeben(eintraege, "briefing")] == ["a", "d"]
    assert [e["id"] for e in freigegeben(eintraege, "einwand")] == ["c"]
    assert freigegeben(eintraege, "assistent") == []


def test_wissen_fuer_ki_liest_den_store_der_app():
    app = create_app(llm_backend="stub", wissen_store=MemoryStore())
    ids = [e["id"] for e in wissen_fuer_ki(app, "assistent")]
    assert ids == [e["id"] for e in freigegeben(START_EINTRAEGE, "assistent")]
    assert "fahrzeuge" not in ids  # Entwurf


def test_wissen_fuer_ki_faellt_auf_startbestand_zurueck():
    class Kaputt:
        def list(self):
            raise RuntimeError("DynamoDB weg")

    app = create_app(llm_backend="stub", wissen_store=Kaputt())
    assert wissen_fuer_ki(app, "briefing") == freigegeben(START_EINTRAEGE, "briefing")


def test_memory_store_konflikt_und_notfound():
    store = MemoryStore()
    with pytest.raises(NotFound):
        store.get("nope")
    eintrag = store.get("preis")
    with pytest.raises(Konflikt) as info:
        store.update("preis", {"thema": "x"}, eintrag["version"] + 5)
    assert info.value.aktuell == eintrag


# --- AwsStore gegen eine kleine DynamoDB-Attrappe (nur die genutzten Bedingungen) ---


def _ccf():
    return ClientError({"Error": {"Code": "ConditionalCheckFailedException", "Message": "x"}}, "Op")


class FakeTable:
    def __init__(self):
        self.items: dict[str, dict] = {}
        self.puts = 0

    def scan(self, **kwargs):
        return {"Items": [dict(i) for i in self.items.values()]}

    def get_item(self, Key, **kwargs):
        item = self.items.get(Key["id"])
        return {"Item": dict(item)} if item else {}

    def put_item(self, Item, ConditionExpression=None, ExpressionAttributeValues=None):
        vorhanden = self.items.get(Item["id"])
        if ConditionExpression == "attribute_not_exists(id)":
            if vorhanden:
                raise _ccf()
        else:
            # Startbestand aktualisieren: nur neu oder noch nie bearbeitet (Version 1)
            assert ConditionExpression == "attribute_not_exists(id) OR version = :eins"
            if vorhanden and int(vorhanden["version"]) != int(ExpressionAttributeValues[":eins"]):
                raise _ccf()
        assert not any(isinstance(v, float) for v in Item.values())
        self.puts += 1
        self.items[Item["id"]] = dict(Item)

    def update_item(self, Key, UpdateExpression, ConditionExpression, ExpressionAttributeNames, ExpressionAttributeValues, ReturnValues):
        from decimal import Decimal

        item = self.items.get(Key["id"])
        if item is None or item["version"] != ExpressionAttributeValues[":alt"]:
            raise _ccf()
        assignments = UpdateExpression.removeprefix("SET ").split(", ")
        for a in assignments:
            name, value = a.split(" = ")
            item[ExpressionAttributeNames[name]] = ExpressionAttributeValues[value]
        assert isinstance(item["version"], (int, Decimal))
        return {"Attributes": dict(item)}


def aws_store(table: FakeTable) -> AwsStore:
    store = AwsStore.__new__(AwsStore)
    store._table, store._bereit = table, False
    return store


def test_aws_store_saet_leere_tabelle_einmal_und_haelt_reihenfolge():
    table = FakeTable()
    store = aws_store(table)
    assert store.list() == START_EINTRAEGE
    assert table.puts == len(START_EINTRAEGE)
    assert all("reihenfolge" in i for i in table.items.values())
    # Zweite Instanz (weiterer Task): schreibt unbearbeitete Einträge mit identischem Inhalt neu, Ergebnis gleich.
    assert aws_store(table).list() == START_EINTRAEGE
    assert table.puts == 2 * len(START_EINTRAEGE)


def test_aws_store_seeding_ist_idempotent_bei_gleichzeitigem_start():
    table = FakeTable()
    store = aws_store(table)
    # Ein vom Support bearbeiteter Eintrag (Version > 1) bleibt beim Säen unberührt.
    table.items["preis"] = {"id": "preis", "reihenfolge": 1, **{k: v for k, v in START_EINTRAEGE[1].items() if k != "id"}, "thema": "schon da", "version": 2}
    store._saeen()
    assert table.items["preis"]["thema"] == "schon da"


def test_aws_store_update_und_konflikt():
    from decimal import Decimal

    table = FakeTable()
    store = aws_store(table)
    store.list()
    table.items["akku"]["version"] = Decimal(1)  # so liefert boto3 Zahlen
    neu = store.update("akku", {"thema": "Akku neu"}, 1)
    assert neu["version"] == 2 and isinstance(neu["version"], int) and neu["thema"] == "Akku neu"
    assert "reihenfolge" not in neu
    with pytest.raises(Konflikt) as info:
        store.update("akku", {"thema": "zu spät"}, 1)
    assert info.value.aktuell == neu
    with pytest.raises(NotFound):
        store.update("gibt-es-nicht", {"thema": "x"}, 1)
    assert [e["id"] for e in store.list()] == [e["id"] for e in START_EINTRAEGE]


def test_aws_store_get_saet_auch_ohne_vorheriges_list():
    store = aws_store(FakeTable())
    assert store.get("smart-meter") == START_EINTRAEGE[0]
    with pytest.raises(NotFound):
        store.get("nope")


def test_briefing_nutzt_den_gespeicherten_stand_der_wissensbasis(client):
    """Support ändert einen Eintrag, das nächste Briefing enthält den neuen Hinweis (Verdrahtung main.py)."""
    from tests.test_bestellung_llm import PASSPORT

    akku = next(e for e in client.get("/api/wissen").json()["eintraege"] if e["id"] == "akku")
    neu = "Neuer Hinweis vom Support zum Mindest-Akku."
    assert client.put("/api/wissen/akku", json=body_von(akku, hinweis_installateur=neu, geaendert_von="Support")).status_code == 200
    text = client.post("/api/briefing", json={"passport": PASSPORT}).json()["text"]
    assert neu in text


def test_briefing_ohne_entwurf(client):
    """Wird ein Eintrag auf Entwurf gesetzt, verschwindet er aus dem Briefing."""
    from tests.test_bestellung_llm import PASSPORT

    akku = next(e for e in client.get("/api/wissen").json()["eintraege"] if e["id"] == "akku")
    assert client.put("/api/wissen/akku", json=body_von(akku, status="entwurf", geaendert_von="Support")).status_code == 200
    text = client.post("/api/briefing", json={"passport": PASSPORT}).json()["text"]
    assert akku["hinweis_installateur"] not in text


def test_aws_startbestand_aktualisiert_nur_unbearbeitete_eintraege():
    """Alter Startbestand auf AWS (z. B. Preis 3.798 €) wird beim Start ersetzt; vom Support bearbeitete Einträge bleiben."""
    from decimal import Decimal

    table = FakeTable()
    alt_preis = {**next(e for e in START_EINTRAEGE if e["id"] == "preis"), "antwort_kunde": "Alt: 3.798 €", "version": Decimal(1), "reihenfolge": Decimal(1)}
    bearbeitet = {**next(e for e in START_EINTRAEGE if e["id"] == "akku"), "antwort_kunde": "Vom Support geändert", "version": Decimal(3), "reihenfolge": Decimal(2)}
    table.items = {"preis": alt_preis, "akku": bearbeitet}
    eintraege = {e["id"]: e for e in aws_store(table).list()}
    assert eintraege["preis"]["antwort_kunde"] == next(e for e in START_EINTRAEGE if e["id"] == "preis")["antwort_kunde"]
    assert eintraege["akku"]["antwort_kunde"] == "Vom Support geändert"
    assert eintraege["akku"]["version"] == 3
    assert set(eintraege) == {e["id"] for e in START_EINTRAEGE}
