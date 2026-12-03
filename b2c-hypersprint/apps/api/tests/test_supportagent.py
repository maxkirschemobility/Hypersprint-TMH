"""Support-Agent: Auswahl der Einträge, Regel-Ersatz, KI-Validierung und Endpunkt."""
import json

import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from app.supportagent import (
    ABSENDER, ANGABEN, DRINGLICHKEITEN, GRUSS, KATEGORIEN, SICHERHEITEN, THEMEN, WEITERLEITUNGEN, ki_vorschlag,
    regel_vorschlag, relevante_eintraege,
)
from app.wissen import START_EINTRAEGE, MemoryStore

FREIGEGEBENE_IDS = {e["id"] for e in START_EINTRAEGE if e["status"] == "freigegeben"}

SMART_METER = "Hallo, brauche ich für das Paket einen Smart Meter? Und muss ich mich selbst beim Netzbetreiber anmelden?"
AKKU_AERGER = ("Ich bin echt verärgert! Seit Wochen warte ich auf eine Antwort: Geht mein Akku kaputt, "
               "wenn das Auto das Haus versorgt? Was ist mit meiner Garantie?")
RECHNUNG = "Kann ich die Rechnung für die Steuererklärung als Handwerkerleistung absetzen?"
FAHRZEUG = "Kann mein Auto bidirektional laden? Ich fahre einen alten Kombi."


class FakeLLM:
    name = "fake"

    def __init__(self, text: str):
        self.text = text
        self.system = None
        self.user = None

    def stream(self, system, messages, tools):
        self.system, self.user = system, messages[-1]["content"][0]["text"]
        yield "text", self.text
        yield "stop", "end_turn"


class KaputtesLLM:
    name = "kaputt"

    def stream(self, system, messages, tools):
        raise RuntimeError("Bedrock down")
        yield  # pragma: no cover


def ki_json(**aenderungen) -> str:
    daten = {
        "zusammenfassung": "Kunde fragt nach Smart Meter.",
        "kategorie": "technik",
        "dringlichkeit": "normal",
        "quellen": ["smart-meter", "erfunden"],
        "handlungsschritte": ["Antwort prüfen", "Antwort senden"],
        "antwort": "Hallo Max,\n\ndu brauchst für den Start keinen Smart Meter.\n\nViele Grüße\nDein eyond Team",
        "wissensluecke": None,
        "sicherheit": "hoch",
    }
    return json.dumps({**daten, **aenderungen}, ensure_ascii=False)


def pruefe_format(v: dict):
    assert set(v) == {"zusammenfassung", "kategorie", "dringlichkeit", "quellen", "handlungsschritte", "antwort",
                      "wissensluecke", "sicherheit", "quelle", "thema", "absender", "stoerung", "weiterleitung",
                      "fehlende_angaben"}
    assert v["thema"] in THEMEN and v["absender"] in ABSENDER and isinstance(v["stoerung"], bool)
    assert v["weiterleitung"]["an"] in WEITERLEITUNGEN and v["weiterleitung"]["grund"]
    assert all(a in ANGABEN for a in v["fehlende_angaben"])
    assert v["kategorie"] in KATEGORIEN
    assert v["dringlichkeit"] in DRINGLICHKEITEN
    assert v["sicherheit"] in SICHERHEITEN
    assert v["quelle"] in ("ki", "regeln")
    assert 2 <= len(v["handlungsschritte"]) <= 5
    assert v["antwort"].startswith("Hallo") and v["antwort"].endswith(GRUSS)
    assert all(q["id"] in FREIGEGEBENE_IDS for q in v["quellen"])


# ---------- relevante_eintraege ----------

def test_findet_smart_meter():
    ids = [e["id"] for e in relevante_eintraege(SMART_METER, START_EINTRAEGE)]
    assert ids[0] == "smart-meter"


def test_findet_akku_und_garantie():
    ids = [e["id"] for e in relevante_eintraege(AKKU_AERGER, START_EINTRAEGE)]
    assert ids[0] == "akku"


def test_findet_stromausfall():
    ids = [e["id"] for e in relevante_eintraege("Was passiert bei einem Stromausfall?", START_EINTRAEGE)]
    assert ids[0] == "stromausfall"


def test_nichts_fuer_rechnungsfrage():
    assert relevante_eintraege(RECHNUNG, START_EINTRAEGE) == []


def test_entwurf_wird_nie_gewaehlt():
    assert "fahrzeuge" not in [e["id"] for e in relevante_eintraege(FAHRZEUG, START_EINTRAEGE)]


def test_max_begrenzt():
    assert len(relevante_eintraege(SMART_METER + " " + AKKU_AERGER, START_EINTRAEGE, max=1)) == 1


# ---------- regel_vorschlag ----------

@pytest.mark.parametrize("anfrage", [SMART_METER, AKKU_AERGER, RECHNUNG, FAHRZEUG])
def test_regel_vorschlag_format(anfrage):
    v = regel_vorschlag(anfrage, "mail", START_EINTRAEGE)
    pruefe_format(v)
    assert v["quelle"] == "regeln"
    assert "fahrzeuge" not in [q["id"] for q in v["quellen"]]


def test_regel_vorschlag_mit_treffer_nutzt_antwort_aus_wissen():
    v = regel_vorschlag(SMART_METER, "mail", START_EINTRAEGE)
    smart_meter = next(e for e in START_EINTRAEGE if e["id"] == "smart-meter")
    assert v["quellen"][0] == {"id": "smart-meter", "thema": smart_meter["thema"]}
    assert smart_meter["antwort_kunde"].strip() in v["antwort"]
    assert v["wissensluecke"] is None
    assert v["sicherheit"] == "mittel"


def test_regel_vorschlag_ohne_treffer_ist_ehrlich():
    v = regel_vorschlag(RECHNUNG, "chat", START_EINTRAEGE)
    assert v["quellen"] == []
    assert "melden uns" in v["antwort"]
    assert "An Fachteam weitergeben" in v["handlungsschritte"]
    assert "Steuererklärung" in v["wissensluecke"]
    assert v["sicherheit"] == "niedrig"
    assert v["kategorie"] == "bestellung"


def test_dringlichkeit_hoch_bei_aerger():
    assert regel_vorschlag(AKKU_AERGER, "mail", START_EINTRAEGE)["dringlichkeit"] == "hoch"
    assert regel_vorschlag(SMART_METER, "mail", START_EINTRAEGE)["dringlichkeit"] == "normal"


# ---------- ki_vorschlag ----------

def test_ki_uebernimmt_gueltiges_json_und_entfernt_fremde_quellen():
    llm = FakeLLM("Hier ist mein Vorschlag:\n```json\n" + ki_json() + "\n```")
    v = ki_vorschlag(llm, SMART_METER, "mail", START_EINTRAEGE)
    pruefe_format(v)
    assert v["quelle"] == "ki"
    assert v["quellen"] == [{"id": "smart-meter", "thema": "Smart Meter über Metrify"}]
    assert v["antwort"].startswith("Hallo Max")
    assert v["sicherheit"] == "hoch"


def test_ki_bekommt_relevante_eintraege_und_prompt():
    llm = FakeLLM(ki_json())
    ki_vorschlag(llm, SMART_METER, "mail", START_EINTRAEGE)
    assert "nichts" in llm.system.lower() and "JSON" in llm.system
    daten = json.loads(llm.user)
    assert daten["eintraege"][0]["id"] == "smart-meter"
    assert "vorhandene_themen" not in daten


def test_ki_bekommt_themenueberblick_ohne_treffer():
    llm = FakeLLM(ki_json(quellen=[], wissensluecke="Ist die Installation steuerlich absetzbar?"))
    v = ki_vorschlag(llm, RECHNUNG, "mail", START_EINTRAEGE)
    daten = json.loads(llm.user)
    assert daten["eintraege"] == []
    assert "Notstrom" in daten["vorhandene_themen"]
    assert "Bidi-fähige Autos" not in daten["vorhandene_themen"]  # Entwurf
    assert v["quellen"] == [] and v["sicherheit"] == "mittel"  # ohne Quellen nie "hoch"
    assert v["wissensluecke"] == "Ist die Installation steuerlich absetzbar?"


def test_ki_ungueltige_enums_und_rahmen_werden_repariert():
    llm = FakeLLM(ki_json(kategorie="quatsch", dringlichkeit="egal", antwort="**Du** brauchst keinen Smart Meter.",
                          handlungsschritte=[f"Schritt {i}" for i in range(8)]))
    v = ki_vorschlag(llm, SMART_METER, "mail", START_EINTRAEGE)
    pruefe_format(v)
    assert v["kategorie"] == "sonstiges" and v["dringlichkeit"] == "normal"
    assert "*" not in v["antwort"]
    assert len(v["handlungsschritte"]) == 5


@pytest.mark.parametrize("text", ["kein json", '{"zusammenfassung": "x"', ki_json(handlungsschritte=["nur einer"]),
                                  ki_json(antwort="")])
def test_ki_kaputte_antwort_faellt_auf_regeln(text):
    v = ki_vorschlag(FakeLLM(text), SMART_METER, "mail", START_EINTRAEGE)
    pruefe_format(v)
    assert v["quelle"] == "regeln"


def test_ki_fehler_faellt_auf_regeln():
    assert ki_vorschlag(KaputtesLLM(), SMART_METER, "mail", START_EINTRAEGE)["quelle"] == "regeln"


# ---------- Endpunkt ----------

@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub", wissen_store=MemoryStore()))


def test_endpunkt_stub_liefert_regeln(client):
    r = client.post("/api/support/vorschlag", json={"anfrage": SMART_METER})
    assert r.status_code == 200
    v = r.json()
    pruefe_format(v)
    assert v["quelle"] == "regeln"


def test_endpunkt_mit_ki(client):
    app = create_app(llm=FakeLLM(ki_json()), wissen_store=MemoryStore())
    r = TestClient(app).post("/api/support/vorschlag", json={"anfrage": SMART_METER, "kanal": "chat"})
    assert r.status_code == 200 and r.json()["quelle"] == "ki"


@pytest.mark.parametrize("body", [{"anfrage": "   "}, {"anfrage": ""}, {"anfrage": "x" * 3001}, {},
                                  {"anfrage": "Hallo", "kanal": "fax"}])
def test_endpunkt_422(client, body):
    assert client.post("/api/support/vorschlag", json=body).status_code == 422


def test_endpunkt_deutsche_meldung(client):
    r = client.post("/api/support/vorschlag", json={"anfrage": "x" * 3001})
    assert "zu lang" in json.dumps(r.json(), ensure_ascii=False)


def test_endpunkt_grenze_nach_strip(client):
    assert client.post("/api/support/vorschlag", json={"anfrage": "  " + "x" * 3000 + "  "}).status_code == 200


def test_endpunkt_nutzt_geaenderten_stand(client):
    eintrag = client.get("/api/wissen").json()["eintraege"]
    smart_meter = next(e for e in eintrag if e["id"] == "smart-meter")
    body = {k: smart_meter[k] for k in ("version", "thema", "frage", "antwort_kunde", "hinweis_installateur", "kanaele", "geaendert_von")}
    neu = {**body, "status": "freigegeben", "antwort_kunde": "Neue geprüfte Antwort zum Smart Meter."}
    assert client.put("/api/wissen/smart-meter", json=neu).status_code == 200
    v = client.post("/api/support/vorschlag", json={"anfrage": SMART_METER}).json()
    assert "Neue geprüfte Antwort zum Smart Meter." in v["antwort"]

    zurueckgezogen = {**neu, "version": smart_meter["version"] + 1, "status": "entwurf"}
    assert client.put("/api/wissen/smart-meter", json=zurueckgezogen).status_code == 200
    v = client.post("/api/support/vorschlag", json={"anfrage": SMART_METER}).json()
    assert "smart-meter" not in [q["id"] for q in v["quellen"]]


def test_rechnungsfrage_ist_wissensluecke_nicht_preis():
    """Regression: „rechnet“/„Wallbox“ im Antworttext von „Preis“ allein reichen nicht – die Frage muss beim Thema oder der Frage treffen."""
    from app.supportagent import regel_vorschlag, relevante_eintraege
    from app.wissen import START_EINTRAEGE

    anfrage = "Auf meiner Rechnung für die Wallbox stehen 19 % Umsatzsteuer, müssten das nicht 0 % sein?"
    assert relevante_eintraege(anfrage, START_EINTRAEGE) == []
    v = regel_vorschlag(anfrage, "mail", START_EINTRAEGE)
    assert v["quellen"] == []
    assert v["wissensluecke"]
