"""Formular-Grenzen im Web (`GRENZEN`/`MAX_*` in apps/web/lib/*.ts) stimmen mit den Pydantic-Grenzen der API überein.

Bewusst ohne Generator: der Test liest die TypeScript-Konstanten per Regex und vergleicht sie mit den Feld-Metadaten der
Modelle. Ändert sich eine Seite, schlägt er fehl, bis die andere nachzieht.
"""
import re
from pathlib import Path

import pytest
from annotated_types import Ge, Le, MaxLen, MinLen

from app import leads, supportkontakt
from app.main import FeedbackIn, Markierung, WissenIn

WEB_LIB = Path(__file__).resolve().parents[2] / "web" / "lib"


def _zahl(ausdruck: str) -> int:
    """`5 * 1024 * 1024`, `1_800_000` oder `60` → int (nur Ganzzahlen und Multiplikation)."""
    ergebnis = 1
    for teil in ausdruck.split("*"):
        ergebnis *= int(teil.strip().replace("_", ""))
    return ergebnis


def ts_grenzen(datei: str) -> dict[str, int]:
    """Das Objekt `export const GRENZEN = { … } as const;` aus apps/web/lib/<datei>."""
    quelle = (WEB_LIB / datei).read_text()
    treffer = re.search(r"export const GRENZEN = \{(.*?)\} as const;", quelle, re.S)
    assert treffer, f"GRENZEN fehlt in {datei}"
    return {k: _zahl(v) for k, v in re.findall(r"(\w+):\s*([\d_ *]+)", treffer.group(1))}


def ts_konstante(datei: str, name: str) -> int:
    treffer = re.search(rf"export const {name} = ([\d_ *]+);", (WEB_LIB / datei).read_text())
    assert treffer, f"{name} fehlt in {datei}"
    return _zahl(treffer.group(1))


ATTRIBUT = {MaxLen: "max_length", MinLen: "min_length", Ge: "ge", Le: "le"}


def grenze(modell, feld: str, art=MaxLen) -> int:
    """Grenze eines Pydantic-Feldes (max_length, min_length, ge, le) aus den Feld-Metadaten."""
    for m in modell.model_fields[feld].metadata:
        if isinstance(m, art):
            return getattr(m, ATTRIBUT[art])
    raise AssertionError(f"{modell.__name__}.{feld} hat keine Grenze {art.__name__}")


def test_leads():
    web = ts_grenzen("leads.ts")
    assert web == {
        "vorname": grenze(leads.LeadIn, "vorname"),
        "nachname": grenze(leads.LeadIn, "nachname"),
        "email": grenze(leads.LeadIn, "email"),
        "telefon": leads.TELEFON_MAX,
        "nachricht": grenze(leads.LeadIn, "nachricht"),
        "link": grenze(leads.LeadIn, "link"),
        "konfiguration": leads.KONFIGURATION_MAX,
    }


def test_supportkontakt():
    k = supportkontakt.KontaktIn
    assert ts_grenzen("supportkontakt.ts") == {
        "nummer": grenze(k, "nummer"),
        "name": grenze(k, "name"),
        "anschrift": grenze(k, "anschrift"),
        "email": grenze(k, "email"),
        "beschreibungMin": supportkontakt.BESCHREIBUNG_MIN,
        "beschreibungMax": supportkontakt.BESCHREIBUNG_MAX,
        "dateien": grenze(k, "dateien"),
        "dateiBytes": grenze(supportkontakt.DateiIn, "groesse", Le),
        "dateiname": grenze(supportkontakt.DateiIn, "name"),
    }


def test_wissensbasis():
    web = ts_grenzen("wissensbasis.ts")
    assert web == {feld: grenze(WissenIn, feld) for feld in ("thema", "frage", "antwort_kunde", "hinweis_installateur", "geaendert_von")}


@pytest.mark.parametrize(("konstante", "erwartet"), [
    ("MAX_NAME", lambda: grenze(FeedbackIn, "name")),
    ("MAX_COMMENT", lambda: grenze(FeedbackIn, "comment")),
    ("MAX_LINIEN", lambda: grenze(FeedbackIn, "markierungen")),
    ("MAX_PUNKTE", lambda: grenze(Markierung, "punkte")),
])
def test_feedback(konstante, erwartet):
    assert ts_konstante("feedback.ts", konstante) == erwartet()


def test_parser_erkennt_ausdruecke():
    assert _zahl("5 * 1024 * 1024") == 5 * 1024 * 1024
    assert _zahl("1_800_000") == 1_800_000
