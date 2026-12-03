"""Agent-Tools mit Mock-Daten. Alles hier ist ausgedacht (kein Tarif-/Solarmanager-Zugang)
und trägt deshalb in jeder Antwort `mock: true`."""

TARIFFS = [
    {"id": "dyn-home", "name": "Dynamischer Hausstrom (Beispiel)", "price_ct_per_kwh": 29.9, "base_fee_eur_month": 9.9},
    {"id": "fix-home", "name": "Festpreis Hausstrom (Beispiel)", "price_ct_per_kwh": 33.5, "base_fee_eur_month": 7.9},
    {"id": "ev-flex", "name": "Auto-Ladetarif flexibel (Beispiel)", "price_ct_per_kwh": 26.5, "base_fee_eur_month": 4.9},
]

# Produktstufen (unbestätigte Annahmen aus dem Handover, siehe Wiki `handover-b2c-hypersprint`).
# V2H = Wartetarif (nichts wird eingespeist), V2G = Flagship (Einspeisung ins Netz).
STAGE_FEED_IN_FACTOR = {"v2h": 0.7, "v2g": 1.0}  # Wartestufe ca. 30 % weniger Vergütung (Mock)
STAGES = [
    {"id": "v2h", "name": "eyond Home Wartetarif (V2H, Beispiel)", "role": "Vorprodukt, Auto versorgt das Haus",
     "feed_in_factor": STAGE_FEED_IN_FACTOR["v2h"]},
    {"id": "v2g", "name": "eyond Home Flagship (V2G, Beispiel)", "role": "Zielprodukt, Einspeisung ins Netz",
     "feed_in_factor": STAGE_FEED_IN_FACTOR["v2g"]},
]
FEED_IN_CT_PER_KWH = 8.0  # Mock-Annahme Einspeisevergütung

KNOWN_INVERTERS = ("sma", "fronius", "kostal", "huawei", "solaredge", "goodwe")

BAUKASTEN_OPTIONS = {
    "pv": ["none", "have", "want"],
    "smartmeter": ["none", "have", "want"],
    "hems": ["none", "have", "want"],
    "speicher": ["none", "have", "want"],
    "wallbox": ["none", "third", "bidi-have", "bidi-want"],
    "auto": ["none", "other", "bidi"],
    "tarif": ["none", "want"],
}

TOOL_SPECS = [
    {"toolSpec": {
        "name": "update_baukasten",
        "description": (
            "Ändert die Auswahl im Baukasten auf der Seite, wenn der Kunde sagt, was er hat oder möchte. "
            "Nur die genannten Bausteine angeben. have = hat er schon, want = möchte er dazunehmen, none = nein. "
            "wallbox: third = hat eine Wallbox eines Drittanbieters, bidi-have = hat eine BiDi, bidi-want = möchte die ChargeLine BiDi. "
            "auto: other = E-Auto ohne BiDi-Fähigkeit, bidi = BiDi-fähiges E-Auto."
        ),
        "inputSchema": {"json": {
            "type": "object",
            "properties": {k: {"type": "string", "enum": v} for k, v in BAUKASTEN_OPTIONS.items()},
        }},
    }},

    {"toolSpec": {
        "name": "get_tariffs",
        "description": "Liefert die verfügbaren Beispiel-Tarife (Mock-Daten).",
        "inputSchema": {"json": {"type": "object", "properties": {}}},
    }},
    {"toolSpec": {
        "name": "check_compatibility",
        "description": "Prüft, ob ein Wechselrichter-Hersteller/-Modell kompatibel ist (Mock-Liste).",
        "inputSchema": {"json": {
            "type": "object",
            "properties": {"inverter": {"type": "string", "description": "Hersteller und Modell"}},
            "required": ["inverter"],
        }},
    }},
    {"toolSpec": {
        "name": "estimate_savings",
        "description": "Grobe Jahresersparnis in Euro (Mock-Formel, keine belastbare Rechnung).",
        "inputSchema": {"json": {
            "type": "object",
            "properties": {
                "pv_kwp": {"type": "number"},
                "annual_kwh": {"type": "number"},
                "has_ev": {"type": "boolean"},
                "stage": {"type": "string", "enum": list(STAGE_FEED_IN_FACTOR),
                          "description": "v2h = Wartetarif (im Haus), v2g = Flagship (Einspeisung). Standard: v2g"},
            },
            "required": ["pv_kwp", "annual_kwh"],
        }},
    }},
]


def _update_baukasten(args: dict) -> dict:
    applied, errors = {}, []
    for key, value in args.items():
        if key not in BAUKASTEN_OPTIONS:
            errors.append(f"unbekannter Baustein: {key}")
        elif value not in BAUKASTEN_OPTIONS[key]:
            errors.append(f"ungültiger Wert für {key}: {value}")
        else:
            applied[key] = value
    if errors and not applied:
        return {"error": "; ".join(errors), "allowed": BAUKASTEN_OPTIONS}
    return {"ok": True, "applied": applied, **({"ignored": errors} if errors else {})}


def run_tool(name: str, args: dict) -> dict:
    if name == "update_baukasten":
        return _update_baukasten(args)
    if name == "get_tariffs":
        return {"mock": True, "tariffs": TARIFFS, "stages": STAGES}
    if name == "check_compatibility":
        inv = str(args.get("inverter", "")).lower()
        known = any(k in inv for k in KNOWN_INVERTERS)
        # Unbekannt heißt nicht inkompatibel: None statt False
        return {"mock": True, "inverter": args.get("inverter"), "compatible": True if known else None}
    if name == "estimate_savings":
        pv = float(args.get("pv_kwp", 0))
        kwh = float(args.get("annual_kwh", 0))
        self_use = min(pv * 950 * 0.35, kwh)  # 950 kWh/kWp, 35 % Eigenverbrauch (Annahme)
        stage = args.get("stage", "v2g")
        if stage not in STAGE_FEED_IN_FACTOR:
            return {"error": f"ungültige Stufe: {stage}", "allowed": list(STAGE_FEED_IN_FACTOR)}
        saving = self_use * 0.30 + (pv * 80 if args.get("has_ev") else 0)
        # Einspeisevergütung nur mit EV (Auto als Speicher), je Stufe gewichtet
        if args.get("has_ev"):
            saving += max(pv * 950 - self_use, 0) * FEED_IN_CT_PER_KWH / 100 * STAGE_FEED_IN_FACTOR[stage]
        return {
            "mock": True, "stage": stage, "annual_saving_eur": round(saving),
            "assumptions": "950 kWh/kWp, 35 % Eigenverbrauch, 30 ct/kWh, "
                           f"Einspeisevergütung Faktor {STAGE_FEED_IN_FACTOR[stage]} (Annahme)",
        }
    return {"error": f"unbekanntes Tool: {name}"}
