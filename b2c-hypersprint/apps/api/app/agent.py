"""Beratungs-Agent: Tool-Loop über ein LLM, liefert Events für den SSE-Stream."""
import json
from collections.abc import Iterator

from app.llm import LLM
from app.tools import TOOL_SPECS, run_tool

PASSPORT_TOOLS = {"get_tariffs", "check_compatibility"}
PRIVATE_PASSPORT_KEYS = ("kontakt", "einwilligungen")
# Konditionen laut Offering Studio (Arbeitsstand), gespiegelt aus apps/web/lib/konditionen.ts.
PREISE_UVP = (
    "ChargeLine BiDi 2.990 € UVP, eyond HEMS 799 € UVP, zusammen 3.789 € UVP ohne Installation, "
    "dazu 6 € pro Monat Gebühr für den Energiemanager (mit eyond Stromtarif bis zum Lieferbeginn kostenfrei)"
)

SYSTEM_PROMPT = (
    "Du bist ein freundlicher Energieberater für Eigenheimbesitzer (PV, E-Auto, Heimspeicher). "
    "Duze den Kunden, antworte kurz auf Deutsch. Nutze die Tools für Tarife, Kompatibilität und "
    "Ersparnis. Alle Zahlen stammen aus Mock-Daten: weise darauf hin und erfinde nichts dazu.\n"
    "Produktstufen: V2H (Strom im Haus nutzen) ist das Vorprodukt, der Wartetarif, mit etwa 30 % weniger "
    "Vergütung, weil nichts ins Netz eingespeist wird. V2G/H2G (Einspeisung ins Netz) ist das Flagship. "
    "Erkläre bei Bedarf beide Stufen und den Weg von V2H zu V2G; Details zum Wechsel sind noch offen, sag das ehrlich. "
    "Ein Smart Meter ist für den Start nicht nötig; wer keinen hat, bekommt ihn später über unseren Partner metrify. "
    f"Preise als Richtwert (unbestätigt): {PREISE_UVP}. Den Endpreis legt der "
    "Installateur des Kunden fest, nenne nie einen verbindlichen Festpreis. "
    "Zu Leasing und virtuellen Meilen gibt es noch keine Antwort: sag, dass wir das mit dem Kunden klären, und erfinde nichts."
)


WISSEN_KANAL = "assistent"


def _freigegeben(wissen: list[dict] | None, kanal: str) -> list[dict]:
    """Nur freigegebene Einträge des Kanals; Entwürfe erreichen nie Kund:innen oder Installateure."""
    return [e for e in wissen or [] if e.get("status") == "freigegeben" and kanal in e.get("kanaele", [])]


def wissen_abschnitt(wissen: list[dict] | None) -> str:
    """Freigegebene Assistent-Einträge als Klartext-Abschnitt; leer, wenn es keine gibt."""
    eintraege = _freigegeben(wissen, WISSEN_KANAL)
    if not eintraege:
        return ""
    zeilen = "\n".join(f"Frage: {e['frage']} Antwort: {e['antwort_kunde']}" for e in eintraege)
    return (
        "\nFreigegebenes Wissen (verbindlich, nur daraus Fakten nennen):\n"
        f"{zeilen}\n"
        "Bei Fragen zu diesen Themen verwende genau diese Aussagen und erfinde nichts dazu. "
        "Bei Widerspruch zu den Angaben oben gilt das freigegebene Wissen."
    )


def build_system_prompt(focus: str | None = None, config: dict | None = None, wissen: list[dict] | None = None) -> str:
    prompt = SYSTEM_PROMPT
    if focus:
        prompt += f"\nKontext dieser Seite: {focus}"
    if config:
        prompt += (
            "\nAuf der Seite gibt es einen Baukasten, mit dem der Kunde seine Ausstattung wählt. "
            "Aktuelle Auswahl, Autarkie, Kosten und Warenkorb (JSON, alles Mock-Werte): "
            f"{json.dumps(config, ensure_ascii=False)}\n"
            "Wenn der Kunde sagt, was er hat oder möchte, ändere die Auswahl mit dem Tool update_baukasten "
            "und sag kurz, was du eingestellt hast. Erfinde keine Preise: nenne nur Werte aus dem Warenkorb."
        )
    return prompt + wissen_abschnitt(wissen)


def public_passport(passport: dict) -> dict:
    """Passport ohne Kontaktdaten und Einwilligungen; Fotos nur als ja/nein."""
    data = {k: v for k, v in passport.items() if k not in PRIVATE_PASSPORT_KEYS}
    if isinstance(data.get("fotos"), dict):
        data["fotos"] = {k: "ja" if v else "nein" for k, v in data["fotos"].items()}
    return data


def build_energy_manager_prompt(passport: dict, wissen: list[dict] | None = None) -> str:
    return (
        "Du bist der eyond Energy Manager und hilfst beim Angebot für bidirektionales Laden "
        "(ChargeLine BiDi + eyond HEMS). Duze den Kunden, antworte auf Deutsch in höchstens 3 bis 4 kurzen Sätzen.\n"
        f"Angaben des Kunden (JSON): {json.dumps(public_passport(passport), ensure_ascii=False)}\n"
        f"Preise ausschließlich: {PREISE_UVP}. Den Endpreis legt der Installateur fest. "
        "Nenne keine Förderung und mache keine Zusagen zu Fristen, Ersparnis-Beträgen oder zur Kompatibilität "
        "einzelner Automodelle: verweise dafür auf den Installateur. "
        "Gib keine Anleitungen zu Eingriffen an Elektroinstallation oder Zählerschrank. "
        "Antworte als reiner Text ohne Markdown (keine Sternchen, keine Rauten, keine Listen)."
    ) + wissen_abschnitt(wissen)


def run_agent(
    llm: LLM, messages: list[dict], max_rounds: int = 4, focus: str | None = None,
    config: dict | None = None, passport: dict | None = None, wissen: list[dict] | None = None,
) -> Iterator[tuple[str, dict]]:
    if passport is not None:
        system = build_energy_manager_prompt(passport, wissen)
        tools = [t for t in TOOL_SPECS if t["toolSpec"]["name"] in PASSPORT_TOOLS]
    else:
        system, tools = build_system_prompt(focus, config, wissen), TOOL_SPECS
    convo = [{"role": m["role"], "content": [{"text": m["content"]}]} for m in messages]
    for _ in range(max_rounds):
        text, uses, stop = "", [], "end_turn"
        for kind, payload in llm.stream(system, convo, tools):
            if kind == "text":
                text += payload
                yield "text", {"delta": payload}
            elif kind == "tool_use":
                uses.append(payload)
            elif kind == "stop":
                stop = payload
        if not uses:
            break
        assistant = ([{"text": text}] if text else []) + [{"toolUse": u} for u in uses]
        results = []
        for u in uses:
            result = run_tool(u["name"], u["input"])
            yield "tool", {"name": u["name"], "input": u["input"], "result": result}
            results.append({"toolResult": {"toolUseId": u["toolUseId"], "content": [{"json": result}]}})
        convo += [{"role": "assistant", "content": assistant}, {"role": "user", "content": results}]
    yield "done", {"stop": stop}
