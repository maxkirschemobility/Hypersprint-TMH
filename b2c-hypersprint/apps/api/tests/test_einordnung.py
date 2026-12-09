"""Support-Agent v2: Einordnung nach Board Service & Operations (Thema, Absender, Störung, Weiterleitung, Angaben)."""
import json

import pytest

from app.supportagent import GRUSS, einordnung, ki_vorschlag, regel_vorschlag
from app.wissen import START_EINTRAEGE

HEMS_STOERUNG = "Mein Energy Manager ist seit gestern offline, in der App sehe ich keine Daten mehr."
BIDI_STOERUNG = "Die Bidi-Wallbox lädt nicht mehr und zeigt Fehler E42. SN ABC123456, Standort 80331 München."
TARIF = "Wie hoch ist mein monatlicher Abschlag im Flex-Tarif und kann ich ihn ändern?"
SMART_METER = "Hallo, brauche ich für das Paket einen Smart Meter? Und muss ich mich selbst beim Netzbetreiber anmelden?"
INSTALLATEUR = "Bei meinem Kunden haben wir letzte Woche die Wallbox montiert, Installation bei Kunde Müller. Wie melde ich das an?"


class FakeLLM:
    name = "fake"

    def __init__(self, text: str):
        self.text = text
        self.system = None

    def stream(self, system, messages, tools):
        self.system = system
        yield "text", self.text


def ki_json(**aenderungen) -> str:
    daten = {
        "zusammenfassung": "Bidi-Wallbox lädt nicht.",
        "kategorie": "technik",
        "dringlichkeit": "normal",
        "quellen": [],
        "handlungsschritte": ["Fehler prüfen", "Weiterleiten"],
        "antwort": "Hallo,\n\ndanke für deine Nachricht, wir schauen uns das an.\n\nViele Grüße\nDein eyond Team",
        "wissensluecke": None,
        "sicherheit": "mittel",
        "thema": "bidi",
        "absender": "endkunde",
        "stoerung": True,
        "weiterleitung": {"an": "tmh_tech", "grund": "Fehleranalyse Bidi."},
        "fehlende_angaben": [],
    }
    return json.dumps({**daten, **aenderungen}, ensure_ascii=False)


# ---------- Regeln: Thema, Störung, Weiterleitung ----------

def test_hems_stoerung_geht_an_solarmanager():
    e = einordnung(HEMS_STOERUNG, "mail")
    assert (e["thema"], e["stoerung"], e["weiterleitung"]["an"]) == ("hems", True, "solarmanager")
    assert e["weiterleitung"]["grund"]


def test_bidi_stoerung_mit_fehlercode_geht_an_tmh_tech():
    e = einordnung(BIDI_STOERUNG, "mail")
    assert (e["thema"], e["stoerung"], e["weiterleitung"]["an"]) == ("bidi", True, "tmh_tech")


def test_tarif_und_abschlag_gehen_ans_tarif_team():
    e = einordnung(TARIF, "mail")
    assert (e["thema"], e["stoerung"], e["weiterleitung"]["an"]) == ("energie_tarif", False, "tarif")


def test_smart_meter_frage_ohne_stoerung_bleibt_im_first_level():
    e = einordnung(SMART_METER, "mail")
    assert e["stoerung"] is False
    assert e["weiterleitung"]["an"] == "first_level"
    assert e["fehlende_angaben"] == []


def test_ohne_stichwort_allgemein():
    assert einordnung("Habt ihr am Samstag geöffnet?", "chat")["thema"] == "allgemein"


# ---------- Regeln: Absender ----------

@pytest.mark.parametrize("anfrage, absender", [
    (INSTALLATEUR, "installateur"),
    ("Elektro Huber GmbH: Welche Kabel braucht die Wallbox?", "installateur"),
    (TARIF, "endkunde"),
    ("Gibt es die Wallbox auch in Weiß?", "unbekannt"),
])
def test_absender(anfrage, absender):
    assert einordnung(anfrage, "mail")["absender"] == absender


# ---------- Regeln: fehlende Angaben ----------

def test_stoerung_ohne_angaben_fehlen_alle_drei():
    assert einordnung(HEMS_STOERUNG, "mail")["fehlende_angaben"] == ["seriennummer", "standort", "fehlercode"]


def test_stoerung_mit_allen_angaben_fehlt_nichts():
    assert einordnung(BIDI_STOERUNG, "mail")["fehlende_angaben"] == []


def test_telefon_ohne_kontakt_fragt_nach_kontakt():
    assert einordnung(BIDI_STOERUNG, "telefon")["fehlende_angaben"] == ["kontakt"]
    assert einordnung(SMART_METER, "telefon")["fehlende_angaben"] == ["kontakt"]


@pytest.mark.parametrize("kontakt", ["Rückruf unter 0171 1234567", "Mail an max@example.de", "Tel. +49 89 123456"])
def test_telefon_mit_kontakt(kontakt):
    assert einordnung(f"{BIDI_STOERUNG} {kontakt}", "telefon")["fehlende_angaben"] == []


def test_telefonnummer_zaehlt_nicht_als_plz():
    assert "standort" in einordnung(f"{HEMS_STOERUNG} Rückruf 089 12345", "mail")["fehlende_angaben"]


# ---------- Antwortentwurf fragt nach ----------

def test_regel_antwort_fragt_gezielt_nach_fehlenden_angaben():
    v = regel_vorschlag(HEMS_STOERUNG, "mail", START_EINTRAEGE)
    assert v["fehlende_angaben"] == ["seriennummer", "standort", "fehlercode"]
    assert "- die Seriennummer" in v["antwort"]
    assert "- deine Postleitzahl" in v["antwort"]
    assert "- den Fehlercode" in v["antwort"]
    assert v["antwort"].endswith(GRUSS)


def test_regel_antwort_ohne_fehlende_angaben_fragt_nicht():
    assert "schick uns bitte noch" not in regel_vorschlag(BIDI_STOERUNG, "mail", START_EINTRAEGE)["antwort"]


def test_ki_antwort_bekommt_rueckfrage_wenn_sie_fehlt():
    v = ki_vorschlag(FakeLLM(ki_json(fehlende_angaben=["seriennummer", "fehlercode"])), BIDI_STOERUNG, "mail",
                     START_EINTRAEGE)
    assert "- die Seriennummer" in v["antwort"] and "- den Fehlercode" in v["antwort"]
    assert v["antwort"].endswith(GRUSS)


def test_ki_antwort_mit_eigener_rueckfrage_bleibt_unveraendert():
    antwort = ("Hallo,\n\nschick uns bitte noch:\n- die Seriennummer\n- den Fehlercode\n\nViele Grüße\nDein eyond Team")
    v = ki_vorschlag(FakeLLM(ki_json(antwort=antwort, fehlende_angaben=["seriennummer", "fehlercode"])),
                     BIDI_STOERUNG, "mail", START_EINTRAEGE)
    assert v["antwort"] == antwort


# ---------- KI-Pfad: Validierung ----------

def test_ki_gueltige_einordnung_wird_uebernommen():
    llm = FakeLLM(ki_json(absender="installateur"))
    v = ki_vorschlag(llm, BIDI_STOERUNG, "mail", START_EINTRAEGE)
    assert v["quelle"] == "ki"
    assert v["absender"] == "installateur"
    assert v["weiterleitung"] == {"an": "tmh_tech", "grund": "Fehleranalyse Bidi."}
    assert "fehlende_angaben" in llm.system and "weiterleitung" in llm.system


def test_ki_ungueltige_enums_werden_durch_regelwerte_ersetzt():
    llm = FakeLLM(ki_json(thema="auto", absender="chef", stoerung="ja", weiterleitung={"an": "egal", "grund": "x"},
                          fehlende_angaben=["schuhgroesse"]))
    v = ki_vorschlag(llm, HEMS_STOERUNG, "mail", START_EINTRAEGE)
    regeln = einordnung(HEMS_STOERUNG, "mail")
    assert v["quelle"] == "ki"
    for feld in ("thema", "absender", "stoerung", "weiterleitung", "fehlende_angaben"):
        assert v[feld] == regeln[feld], feld


def test_ki_fehlende_einordnung_wird_durch_regelwerte_ersetzt():
    daten = json.loads(ki_json())
    for feld in ("thema", "absender", "stoerung", "weiterleitung", "fehlende_angaben"):
        del daten[feld]
    v = ki_vorschlag(FakeLLM(json.dumps(daten)), TARIF, "mail", START_EINTRAEGE)
    assert v["weiterleitung"]["an"] == "tarif" and v["thema"] == "energie_tarif"


def test_ki_weiterleitung_ohne_grund_bekommt_standardgrund():
    v = ki_vorschlag(FakeLLM(ki_json(weiterleitung={"an": "tarif"})), TARIF, "mail", START_EINTRAEGE)
    assert v["weiterleitung"]["an"] == "tarif" and v["weiterleitung"]["grund"]


def test_stoerung_schritte_passen_zur_weiterleitung():
    """Bei Störungen: Schritte nennen das Weiterleitungsziel und die fehlenden Angaben, nicht „Wissenseintrag vorschlagen“."""
    from app.supportagent import regel_vorschlag
    from app.wissen import START_EINTRAEGE

    v = regel_vorschlag("Unsere Bidi-Wallbox zeigt Fehler E42 und lädt nicht mehr. Gruß, Elektro Huber GmbH", "mail", START_EINTRAEGE)
    text = " ".join(v["handlungsschritte"])
    assert v["weiterleitung"]["an"] == "tmh_tech"
    assert "TMH Tech" in text
    assert "Seriennummer" in text
    assert "Wissenseintrag" not in text
