"""Briefing für den Installateur: LLM-Text aus dem Passport, bei Fehler deterministische Vorlage."""
import json
import logging

from app.agent import PREISE_UVP, _freigegeben, public_passport
from app.llm import BRIEFING_PREFIX, LLM

logger = logging.getLogger("hypersprint")

BRIEFING_KANAL = "briefing"
MAX_HINWEISE = 2
SMART_METER_ID = "smart-meter"

BRIEFING_PROMPT = (
    f"{BRIEFING_PREFIX} in 4 bis 6 Stichpunkten (je höchstens 15 Wörter): was beim Kunden vorhanden ist, "
    "was fehlt, was vor Ort zu prüfen ist. Nur Fakten aus den Angaben, nichts erfinden, "
    f"keine Preise außer diesen: {PREISE_UVP}. "
    "Reiner Text ohne Markdown: keine Sternchen, keine Rauten, jede Zeile beginnt mit „- “."
)


def _yes(value) -> bool:
    return value == "ja"


def fallback_briefing(passport: dict) -> str:
    check = passport.get("check") or {}
    lines = []
    if _yes(check.get("pv")):
        kwp = check.get("pvKwp")
        lines.append(f"- PV vorhanden{f' ({kwp} kWp)' if kwp else ''}")
    else:
        lines.append("- Keine PV-Anlage angegeben")
    if _yes(check.get("speicher")):
        kwh = check.get("speicherKwh")
        lines.append(f"- Speicher vorhanden{f' ({kwh} kWh)' if kwh else ''}")
    else:
        lines.append("- Kein Speicher angegeben")
    if _yes(check.get("wallbox")):
        bidi = check.get("wallboxBidi")
        lines.append("- Wallbox vorhanden" + (", bidirektional" if bidi == "ja" else ", nicht bidirektional" if bidi == "nein" else ""))
    else:
        lines.append("- Keine Wallbox vorhanden")
    lines.append("- Smart Meter vorhanden" if check.get("smartMeter") == "ja" else "- Smart Meter fehlt oder unbekannt")
    if check.get("fahrzeugBidi"):
        lines.append(f"- Fahrzeug bidirektional: {check['fahrzeugBidi']}")
    fotos = passport.get("fotos") or {}
    lines.append(f"- Fotos vorhanden: {'ja' if any(fotos.values()) else 'nein'}")
    ort = (passport.get("objekt") or {}).get("installationsort")
    if ort:
        lines.append(f"- Installationsort: {ort}")
    return "\n".join(lines)


def briefing_hinweise(passport: dict, wissen: list[dict] | None) -> list[str]:
    """Bis zu 2 freigegebene Briefing-Hinweise; Smart Meter nur, wenn der Kunde keinen hat."""
    hat_smart_meter = _yes((passport.get("check") or {}).get("smartMeter"))
    passend = [e for e in _freigegeben(wissen, BRIEFING_KANAL) if not (hat_smart_meter and e.get("id") == SMART_METER_ID)]
    return [
        f"- Hinweis aus der Wissensbasis ({e['thema']}): {e['hinweis_installateur']}"
        for e in passend[:MAX_HINWEISE]
    ]


def _mit_hinweisen(text: str, passport: dict, wissen: list[dict] | None) -> str:
    return "\n".join([text, *briefing_hinweise(passport, wissen)])


def make_briefing(llm: LLM, passport: dict, wissen: list[dict] | None = None) -> dict:
    data = json.dumps(public_passport(passport), ensure_ascii=False)
    messages = [{"role": "user", "content": [{"text": data}]}]
    try:
        text = "".join(p for kind, p in llm.stream(BRIEFING_PROMPT, messages, []) if kind == "text").strip()
    except Exception:
        logger.exception("briefing failed")
        text = ""
    if text:
        return {"text": _mit_hinweisen(text, passport, wissen), "quelle": "llm"}
    return {"text": _mit_hinweisen(fallback_briefing(passport), passport, wissen), "quelle": "vorlage"}
