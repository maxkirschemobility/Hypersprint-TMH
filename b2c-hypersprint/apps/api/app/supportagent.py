"""Support-Agent: Kundenanfrage -> Vorschlag (Zusammenfassung, Kategorie, Schritte, Antwortentwurf).

Nutzt nur freigegebene Einträge der Wissensbasis. Nichts wird gesendet, ein Mensch prüft.
Bedrock über die LLM-Schicht; im Stub oder bei KI-Fehler ein deterministischer Ersatz ("regeln").
Grenzen und Typen gespiegelt in apps/web/lib/supportagent.ts.
"""
import json
import logging
import re

from app import angaben
from app.llm import LLM

logger = logging.getLogger("hypersprint")

ANFRAGE_MAX = 3000
KANAELE = ("mail", "chat", "telefon")
KATEGORIEN = ("produkt", "installation", "tarif", "technik", "bestellung", "beschwerde", "sonstiges")
DRINGLICHKEITEN = ("niedrig", "normal", "hoch")
SICHERHEITEN = ("hoch", "mittel", "niedrig")
THEMEN = ("energie_tarif", "hems", "bidi", "allgemein")
ABSENDER = ("endkunde", "installateur", "unbekannt")
WEITERLEITUNGEN = ("first_level", "tmh_tech", "solarmanager", "tarif")
ANGABEN = ("seriennummer", "standort", "fehlercode", "kontakt")

MAX_TREFFER = 4
SCHWELLE = 2
MAX_SCHRITTE = 5
MIN_SCHRITTE = 2
BEGRUESSUNG = "Hallo,"
GRUSS = "Viele Grüße\nDein eyond Team"

_KANAL_NAME = {"mail": "Mail", "chat": "Chat", "telefon": "Telefonnotiz"}

_STOPPWOERTER = set("""
aber alle alles als also am an auch auf aus bei beim bin bis bitte da dabei damit dann das dass dein deine deinem deinen
dem den denn der des die dies diese diesem diesen dieser doch dort du durch ein eine einem einen einer eines er es etwas
euch euer fuer gibt habe haben hallo hat hatte hier ich ihr ihre im in ist ja jetzt kann kein keine koennen leider mal
man mein meine meinem meinen meiner mich mir mit muss nach nicht noch nun nur ob oder ohne schon sehr sein seit sich sie
sind so soll ueber um und uns unser unsere vom von vor war waren was weil wenn wer wie wieder wir wird wo wurde zu zum
zur danke gruss gruesse viele freundlichen frage fragen geht gerne gern einfach
""".split())

_SUFFIXE = ("ungen", "ung", "en", "er", "es", "e", "n", "s")

_KATEGORIE_WOERTER = {
    "beschwerde": ("beschwerde", "reklamation", "verärgert", "unzufrieden", "frechheit", "enttäuscht", "unverschämt"),
    "bestellung": ("bestellung", "bestellt", "lieferung", "geliefert", "rechnung", "zahlung", "storn", "vertrag", "auftrag"),
    "tarif": ("tarif", "strompreis", "flex", "dynamisch", "abschlag"),
    "installation": ("installation", "installateur", "einbau", "montage", "termin", "netzbetreiber", "anmeldung"),
    "technik": ("akku", "app", "fehler", "kaputt", "stromausfall", "notstrom", "smart meter", "lädt", "laden",
                "verbindung", "störung", "funktioniert nicht", "update"),
    "produkt": ("paket", "preis", "kosten", "garantie", "bidirektional", "energy manager", "wallbox", "nutzen", "lohnt"),
}

_DRINGEND = ("sofort", "dringend", "beschwerde", "seit wochen", "seit tagen", "verärgert", "kaputt", "stromausfall",
             "frist", "anwalt", "unverschämt", "frechheit", "endlich", "immer noch", "schon wieder", "ärger", "unzufrieden")
_NIEDRIG = ("interessiere", "überlege", "allgemeine frage", "kurze frage", "nur mal", "irgendwann")

# Einordnung nach dem Board des Operations-Teams (Energy- oder HW-Thema, Installer/Endkunde, Weiterleitung).
# Reihenfolge = Vorrang bei Gleichstand: Hardware vor Energie.
_THEMA_WOERTER = {
    "bidi": ("bidi", "bidirektional", "wallbox", "chargeline", "ladestation", "v2h", "v2g", "lädt nicht", "ladevorgang"),
    "hems": ("energy manager", "energiemanager", "hems", "solarmanager", "solar manager", "solar-manager"),
    "energie_tarif": ("tarif", "strompreis", "stromvertrag", "abschlag", "zähler", "smart meter", "flex", "dynamisch",
                      "netzbetreiber", "einspeis", "getec"),
}
_STOERUNG = ("funktioniert nicht", "geht nicht", "fehler", "störung", "offline", "defekt", "ist kaputt",
             "ausgefallen", "lädt nicht", "keine verbindung", "error", "reagiert nicht", "startet nicht",
             "blinkt rot", "keine daten")
_TARIF_ABWICKLUNG = ("tarif", "abschlag", "stromvertrag", "zählerwechsel", "zähler wechsel", "strompreis", "kündig")
_INSTALLATEUR = ("mein kunde", "meine kundin", "meines kunden", "meiner kundin", "unser kunde", "unsere kundin",
                 "unseren kunden", "beim kunden", "bei kunde", "bei der kundin", "installation bei", "als installateur",
                 "unser betrieb", "unseren betrieb", "elektrobetrieb", "fachbetrieb", "gmbh", "meisterbetrieb")
_ICH_FORM = re.compile(r"\b(ich|mein|meine|meinem|meinen|meiner|mir|mich)\b", re.IGNORECASE)

_GRUND = {
    "solarmanager": "Störung am Energy Manager (HEMS): Fehleranalyse beim Support von Solarmanager.",
    "tmh_tech": "Störung an der Bidi-Wallbox: Fehleranalyse beim TMH Tech Support.",
    "tarif": "Strom- oder Tarifvertrag: Abwicklung über das Tarif-Team (GETEC/DAM).",
    "first_level": "Im 1st Level klären, mit der Wissensbasis oder einer Rückfrage beim Fachteam.",
}
_RUECKFRAGE = {
    "seriennummer": ("die Seriennummer des Geräts (steht auf dem Typenschild)", ("seriennummer",)),
    "standort": ("deine Postleitzahl oder die Adresse der Anlage", ("postleitzahl", "plz", "adresse", "standort")),
    "fehlercode": ("den Fehlercode oder die Fehlermeldung (gern als Foto)", ("fehlercode", "fehlermeldung")),
    "kontakt": ("eine Telefonnummer oder E-Mail-Adresse, unter der wir dich erreichen",
                ("telefonnummer", "e-mail", "erreichen")),
}

STANDARD_SCHRITTE_TREFFER = ("Antwortentwurf prüfen, an die Anfrage anpassen und senden",)
SCHRITTE_OHNE_WISSEN = (
    "Zwischenantwort senden und den Eingang bestätigen",
    "An Fachteam weitergeben",
    "Antwort des Fachteams als neuen Wissenseintrag vorschlagen",
)

SYSTEM_PROMPT = (
    "Du bist der Support-Assistent von eyond. Ein Mensch aus dem Support fügt eine Kundenanfrage ein. "
    "Du schlägst eine Bearbeitung vor, nichts wird automatisch gesendet. "
    "Nutze ausschließlich Fakten aus den mitgegebenen freigegebenen Wissenseinträgen (je Eintrag id, thema, frage, "
    "antwort_kunde, hinweis_installateur). Erfinde nichts. Mach keine Zusagen zu Garantie, Preisen, Terminen oder "
    "Kulanz, die nicht in den Einträgen stehen. Steht zu einem Teil der Anfrage nichts in den Einträgen, sag in der "
    "Antwort ehrlich, dass ihr das klärt und euch meldet, nimm den Schritt „An Fachteam weitergeben“ auf und formuliere "
    "in wissensluecke die fehlende Frage für einen neuen Wissenseintrag (sonst null). "
    "Ordne die Anfrage ein: thema (energie_tarif = Strom, Tarif, Zähler; hems = Energy Manager/Solarmanager; "
    "bidi = Bidi-Wallbox/ChargeLine; sonst allgemein), absender (installateur bei Hinweisen wie „mein Kunde“, "
    "„Installation bei Kunde“ oder Firmenname; endkunde; sonst unbekannt), stoerung (true, wenn etwas nicht "
    "funktioniert, ein Fehler, offline oder ein Fehlercode genannt wird). weiterleitung.an: Störung HEMS -> "
    "solarmanager, Störung Bidi -> tmh_tech, Strom-/Tarifvertrag, Abschlag, Zähler- oder Tarifwechsel -> tarif, "
    "sonst first_level; weiterleitung.grund ist ein kurzer Satz. fehlende_angaben nur bei Störung: seriennummer, "
    "standort (PLZ/Adresse), fehlercode, wenn sie fehlen; kontakt nur bei kanal telefon ohne Telefonnummer oder "
    "E-Mail. Fehlen Angaben, frag in der Antwort freundlich gezielt danach, je Angabe eine Zeile mit „- “. "
    "Die Antwort an die Kundin oder den Kunden ist in Du-Ansprache, freundlich, Klartext ohne Markdown, beginnt mit "
    "„Hallo“ und endet mit „Viele Grüße“, Zeilenumbruch, „Dein eyond Team“. "
    "handlungsschritte: 2 bis 5 konkrete Schritte für den Support im Imperativ. "
    "quellen: nur die ids der Einträge, die du tatsächlich verwendet hast. "
    "Gib ausschließlich ein JSON-Objekt aus, ohne Text davor oder danach: "
    '{"zusammenfassung": string (1-2 Sätze), '
    '"kategorie": "produkt"|"installation"|"tarif"|"technik"|"bestellung"|"beschwerde"|"sonstiges", '
    '"dringlichkeit": "niedrig"|"normal"|"hoch", "quellen": [string], "handlungsschritte": [string], '
    '"antwort": string, "wissensluecke": string|null, "sicherheit": "hoch"|"mittel"|"niedrig", '
    '"thema": "energie_tarif"|"hems"|"bidi"|"allgemein", "absender": "endkunde"|"installateur"|"unbekannt", '
    '"stoerung": boolean, "weiterleitung": {"an": "first_level"|"tmh_tech"|"solarmanager"|"tarif", "grund": string}, '
    '"fehlende_angaben": ["seriennummer"|"standort"|"fehlercode"|"kontakt"]}'
)


# ---------- Textaufbereitung ----------

def _normalisiere(text: str) -> str:
    text = text.lower()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        text = text.replace(a, b)
    return text


def _stamm(wort: str) -> str:
    for s in _SUFFIXE:
        if wort.endswith(s) and len(wort) - len(s) >= 4:
            return wort[: -len(s)]
    return wort


def _staemme(text: str) -> set[str]:
    woerter = re.findall(r"[a-z0-9]+", _normalisiere(text))
    return {_stamm(w) for w in woerter if len(w) >= 3 and w not in _STOPPWOERTER}


def _passt(a: str, b: str) -> bool:
    """Gleicher Stamm oder einer ist Präfix des anderen (mind. 4 Zeichen), z. B. akku ~ akkustand."""
    if a == b:
        return True
    kurz, lang = (a, b) if len(a) <= len(b) else (b, a)
    return len(kurz) >= 4 and lang.startswith(kurz)


def _enthaelt(text: str, woerter: tuple[str, ...]) -> int:
    t = text.lower()
    return sum(1 for w in woerter if w in t)


# ---------- Auswahl relevanter Einträge ----------

def _punkte(anfrage_staemme: set[str], eintrag: dict) -> int:
    felder = ((3, _staemme(eintrag.get("thema", ""))), (2, _staemme(eintrag.get("frage", ""))),
              (1, _staemme(eintrag.get("antwort_kunde", ""))))
    summe, kern = 0, False
    for wort in anfrage_staemme:
        gewicht = max((g for g, staemme in felder if any(_passt(wort, s) for s in staemme)), default=0)
        summe += gewicht
        kern = kern or gewicht >= 2
    # Nur Treffer im Antworttext (z. B. „rechnet“ ~ „Rechnung“) reichen nicht: Thema oder Frage muss passen.
    return summe if kern else 0


def _bewertet(anfrage: str, eintraege: list[dict]) -> list[tuple[int, dict]]:
    staemme = _staemme(anfrage)
    paare = [(_punkte(staemme, e), e) for e in eintraege if e.get("status") == "freigegeben"]
    treffer = [(p, e) for p, e in paare if p >= SCHWELLE]
    return sorted(treffer, key=lambda pe: -pe[0])  # stabil: bei Gleichstand Reihenfolge der Wissensbasis


def relevante_eintraege(anfrage: str, eintraege: list[dict], max: int = MAX_TREFFER) -> list[dict]:
    """Freigegebene Einträge (alle Kanäle), die zur Anfrage passen, beste zuerst."""
    return [e for _, e in _bewertet(anfrage, eintraege)[:max]]


# ---------- Einordnung (Board Service & Operations) ----------

def _thema(anfrage: str) -> str:
    punkte = {t: _enthaelt(anfrage, woerter) for t, woerter in _THEMA_WOERTER.items()}
    beste = max(punkte.values())
    return next(t for t, p in punkte.items() if p == beste) if beste else "allgemein"


def _absender(anfrage: str) -> str:
    if _enthaelt(anfrage, _INSTALLATEUR):
        return "installateur"
    return "endkunde" if _ICH_FORM.search(anfrage) else "unbekannt"


def _stoerung(anfrage: str) -> bool:
    return bool(_enthaelt(anfrage, _STOERUNG)) or angaben.hat_fehlercode(anfrage)


def _weiterleitung(anfrage: str, thema: str, stoerung: bool) -> dict:
    if stoerung and thema == "hems":
        an = "solarmanager"
    elif stoerung and thema == "bidi":
        an = "tmh_tech"
    elif _enthaelt(anfrage, _TARIF_ABWICKLUNG):
        an = "tarif"
    else:
        an = "first_level"
    return {"an": an, "grund": _GRUND[an]}


def _fehlende_angaben(anfrage: str, kanal: str, stoerung: bool) -> list[str]:
    fehlend = []
    if stoerung:
        pruefungen = (("seriennummer", angaben.hat_seriennummer), ("standort", angaben.hat_standort),
                      ("fehlercode", angaben.hat_fehlercode))
        fehlend = [name for name, vorhanden in pruefungen if not vorhanden(anfrage)]
    if kanal == "telefon" and not angaben.hat_kontakt(anfrage):
        fehlend.append("kontakt")
    return fehlend


def einordnung(anfrage: str, kanal: str) -> dict:
    """Deterministische Einordnung: thema, absender, stoerung, weiterleitung, fehlende_angaben."""
    thema, stoerung = _thema(anfrage), _stoerung(anfrage)
    return {
        "thema": thema,
        "absender": _absender(anfrage),
        "stoerung": stoerung,
        "weiterleitung": _weiterleitung(anfrage, thema, stoerung),
        "fehlende_angaben": _fehlende_angaben(anfrage, kanal, stoerung),
    }


_ZIEL_NAME = {"first_level": "1st Level Support", "tmh_tech": "TMH Tech Support (BiDi)",
              "solarmanager": "Solarmanager Support (HEMS)", "tarif": "Tarif-Team (GETEC/DAM)"}
_ANGABE_NAME = {"seriennummer": "Seriennummer", "standort": "Standort/PLZ", "fehlercode": "Fehlercode", "kontakt": "Kontakt"}


def _stoerung_schritte(ordnung: dict, dringlichkeit: str) -> list[str]:
    """Schritte bei Störungen: Angaben anfordern, an das Ziel nach Operations-Board weiterleiten, Status melden."""
    schritte = []
    if dringlichkeit == "hoch":
        schritte.append("Kund:in noch heute persönlich zurückmelden")
    if ordnung["fehlende_angaben"]:
        namen = ", ".join(_ANGABE_NAME[a] for a in ordnung["fehlende_angaben"])
        schritte.append(f"Fehlende Angaben anfordern ({namen}) – der Antwortentwurf fragt danach")
    schritte.append(f"Ticket an {_ZIEL_NAME[ordnung['weiterleitung']['an']]} weiterleiten")
    schritte.append("Kund:in über den Bearbeitungsstand informieren, sobald es Neuigkeiten gibt")
    return schritte


def _rueckfrage(fehlend: list[str]) -> str:
    zeilen = [f"- {_RUECKFRAGE[a][0]}" for a in fehlend]
    return "\n".join(["Damit wir dir schnell helfen können, schick uns bitte noch:", *zeilen])


def _mit_rueckfrage(antwort: str, fehlend: list[str]) -> str:
    """Fragt die Antwort nicht nach jeder fehlenden Angabe, kommt vor dem Gruß ein Absatz dazu."""
    text = antwort.lower()
    if all(any(w in text for w in _RUECKFRAGE[a][1]) for a in fehlend):
        return antwort
    rumpf = antwort.removesuffix(GRUSS).rstrip()
    return f"{rumpf}\n\n{_rueckfrage(fehlend)}\n\n{GRUSS}"


# ---------- Deterministischer Ersatz ----------

def _kategorie(anfrage: str) -> str:
    punkte = {k: _enthaelt(anfrage, woerter) for k, woerter in _KATEGORIE_WOERTER.items()}
    beste = max(punkte.values())
    return next(k for k, p in punkte.items() if p == beste) if beste else "sonstiges"


def _dringlichkeit(anfrage: str) -> str:
    if _enthaelt(anfrage, _DRINGEND):
        return "hoch"
    if _enthaelt(anfrage, _NIEDRIG):
        return "niedrig"
    return "normal"


def _saetze(text: str) -> list[str]:
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", " ".join(text.split())) if s.strip()]


def _kappe(text: str, laenge: int) -> str:
    text = " ".join(text.split())
    return text if len(text) <= laenge else text[: laenge - 1].rstrip() + "…"


def _kernfrage(anfrage: str) -> str:
    saetze = _saetze(anfrage)
    fragen = [s for s in saetze if s.endswith("?") and len(s) > 12]
    satz = fragen[0] if fragen else (saetze[0] if saetze else anfrage)
    return _kappe(satz, 200)


def _antwort(absaetze: list[str]) -> str:
    return "\n\n".join([BEGRUESSUNG, *absaetze, GRUSS])


def _quellen(treffer: list[dict]) -> list[dict]:
    return [{"id": e["id"], "thema": e["thema"]} for e in treffer]


_STOERUNG_TEXT = ("Wir haben deine Störungsmeldung aufgenommen und geben sie an das zuständige Technik-Team weiter. "
                  "Wir melden uns, sobald wir mehr wissen.")


def regel_vorschlag(anfrage: str, kanal: str, eintraege: list[dict]) -> dict:
    """Deterministischer Vorschlag im Vertragsformat, nur aus freigegebenen Einträgen."""
    treffer = relevante_eintraege(anfrage, eintraege)
    ordnung = einordnung(anfrage, kanal)
    rueckfrage = [_rueckfrage(ordnung["fehlende_angaben"])] if ordnung["fehlende_angaben"] else []
    dringlichkeit = _dringlichkeit(anfrage)
    kanal_name = _KANAL_NAME.get(kanal, "Anfrage")
    zitat = _kappe(anfrage, 160)
    einleitung = "danke für deine Nachricht."
    if dringlichkeit == "hoch":
        einleitung += " Es tut uns leid, dass dich das gerade ärgert. Wir kümmern uns darum."

    if treffer:
        themen = ", ".join(e["thema"] for e in treffer)
        schritte = [*STANDARD_SCHRITTE_TREFFER,
                    *(f"Hinweis zu „{e['thema']}“ beachten: {e['hinweis_installateur']}" for e in treffer[:2])]
        if dringlichkeit == "hoch":
            schritte.insert(0, "Kund:in noch heute persönlich zurückmelden")
        return {
            "zusammenfassung": f"{kanal_name} zu: {themen}. Kund:in schreibt: „{zitat}“",
            "kategorie": _kategorie(anfrage),
            "dringlichkeit": dringlichkeit,
            "quellen": _quellen(treffer),
            "handlungsschritte": schritte[:MAX_SCHRITTE],
            "antwort": _antwort([einleitung, *(e["antwort_kunde"].strip() for e in treffer[:3]), *rueckfrage,
                                 "Wenn noch etwas offen ist, melde dich gern bei uns."]),
            "wissensluecke": None,
            "sicherheit": "mittel",
            "quelle": "regeln",
            **ordnung,
        }

    return {
        "zusammenfassung": f"{kanal_name} ohne passenden Eintrag in der Wissensbasis. Kund:in schreibt: „{zitat}“",
        "kategorie": _kategorie(anfrage),
        "dringlichkeit": dringlichkeit,
        "quellen": [],
        "handlungsschritte": (_stoerung_schritte(ordnung, dringlichkeit)[:MAX_SCHRITTE] if ordnung["stoerung"]
                              else list(SCHRITTE_OHNE_WISSEN)),
        "antwort": _antwort([einleitung, _STOERUNG_TEXT if ordnung["stoerung"] else
                             "Zu deiner Frage haben wir gerade keine geprüfte Antwort parat. "
                             "Wir klären das mit unserem Fachteam und melden uns bei dir.", *rueckfrage]),
        # Störungen werden weitergeleitet, sie sind keine Wissenslücke für die Wissensbasis.
        "wissensluecke": None if ordnung["stoerung"] else _kernfrage(anfrage),
        "sicherheit": "niedrig",
        "quelle": "regeln",
        **ordnung,
    }


# ---------- KI-Vorschlag ----------

class UngueltigeAntwort(ValueError):
    pass


def _eintrag_fuer_ki(e: dict) -> dict:
    return {k: e.get(k, "") for k in ("id", "thema", "frage", "antwort_kunde", "hinweis_installateur")}


def _nutzerdaten(anfrage: str, kanal: str, treffer: list[dict], alle: list[dict]) -> str:
    daten: dict = {"kanal": kanal, "anfrage": anfrage, "eintraege": [_eintrag_fuer_ki(e) for e in treffer]}
    if not treffer:
        daten["hinweis"] = ("Kein freigegebener Eintrag passt zur Anfrage. Zum Überblick die vorhandenen Themen; "
                            "daraus darfst du keine Fakten nennen.")
        daten["vorhandene_themen"] = [e["thema"] for e in alle if e.get("status") == "freigegeben"]
    return json.dumps(daten, ensure_ascii=False)


def _json_aus(text: str) -> dict:
    start, ende = text.find("{"), text.rfind("}")
    if start < 0 or ende <= start:
        raise UngueltigeAntwort("kein JSON")
    try:
        data = json.loads(text[start:ende + 1])
    except json.JSONDecodeError as e:
        raise UngueltigeAntwort("JSON kaputt") from e
    if not isinstance(data, dict):
        raise UngueltigeAntwort("kein Objekt")
    return data


def _pflichttext(data: dict, feld: str, laenge: int) -> str:
    wert = data.get(feld)
    if not isinstance(wert, str) or not wert.strip():
        raise UngueltigeAntwort(f"{feld} fehlt")
    return wert.strip()[:laenge]


def _ohne_markdown(text: str) -> str:
    """Markdown weg; Aufzählungen bleiben als einfache Zeilen mit „- “."""
    text = re.sub(r"(?m)^\s*[-•*]\s+", "- ", text)
    return re.sub(r"[*_`#]+", "", text).strip()


def _gerahmt(antwort: str) -> str:
    antwort = _ohne_markdown(antwort)
    if not antwort.startswith("Hallo"):
        antwort = f"{BEGRUESSUNG}\n\n{antwort}"
    if not antwort.endswith(GRUSS):
        antwort = re.sub(r"\n*(Viele Grüße|Liebe Grüße|Beste Grüße)[\s\S]*$", "", antwort).rstrip()
        antwort = f"{antwort}\n\n{GRUSS}"
    return antwort


def _enum(wert, erlaubt: tuple[str, ...], ersatz: str) -> str:
    return wert if wert in erlaubt else ersatz


def _ki_weiterleitung(wert, ersatz: dict) -> dict:
    if not isinstance(wert, dict) or wert.get("an") not in WEITERLEITUNGEN:
        return ersatz
    grund = wert.get("grund")
    return {"an": wert["an"], "grund": _kappe(grund, 200) if isinstance(grund, str) and grund.strip() else _GRUND[wert["an"]]}


def _ki_fehlende_angaben(wert, ersatz: list[str]) -> list[str]:
    if not isinstance(wert, list) or any(a not in ANGABEN for a in wert):
        return ersatz
    return list(dict.fromkeys(wert))


def _ki_einordnung(data: dict, regeln: dict) -> dict:
    """Einordnung der KI übernehmen; Ungültiges durch die Regel-Werte ersetzen."""
    stoerung = data.get("stoerung")
    return {
        "thema": _enum(data.get("thema"), THEMEN, regeln["thema"]),
        "absender": _enum(data.get("absender"), ABSENDER, regeln["absender"]),
        "stoerung": stoerung if isinstance(stoerung, bool) else regeln["stoerung"],
        "weiterleitung": _ki_weiterleitung(data.get("weiterleitung"), regeln["weiterleitung"]),
        "fehlende_angaben": _ki_fehlende_angaben(data.get("fehlende_angaben"), regeln["fehlende_angaben"]),
    }


def pruefe_ki_antwort(text: str, treffer: list[dict], regeln: dict) -> dict:
    """Modellantwort -> Vorschlag im Vertragsformat. Wirft UngueltigeAntwort, wenn Pflichtteile fehlen.

    `regeln` ist die deterministische Einordnung (einordnung()), Ersatz für ungültige Felder.
    """
    data = _json_aus(text)
    erlaubt = {e["id"]: e for e in treffer}
    ids = data.get("quellen") if isinstance(data.get("quellen"), list) else []
    ids = [q.get("id") if isinstance(q, dict) else q for q in ids]
    quellen = [{"id": i, "thema": erlaubt[i]["thema"]} for i in dict.fromkeys(ids) if isinstance(i, str) and i in erlaubt]

    roh = data.get("handlungsschritte") if isinstance(data.get("handlungsschritte"), list) else []
    schritte = [_kappe(_ohne_markdown(s), 240) for s in roh if isinstance(s, str) and s.strip()][:MAX_SCHRITTE]
    if len(schritte) < MIN_SCHRITTE:
        raise UngueltigeAntwort("zu wenige Handlungsschritte")

    luecke = data.get("wissensluecke")
    luecke = _kappe(luecke, 200) if isinstance(luecke, str) and luecke.strip() and luecke.strip().lower() != "null" else None
    sicherheit = data.get("sicherheit") if data.get("sicherheit") in SICHERHEITEN else "niedrig"
    if not quellen and sicherheit == "hoch":
        sicherheit = "mittel"
    ordnung = _ki_einordnung(data, regeln)
    if ordnung["stoerung"]:
        luecke = None  # Störungen werden weitergeleitet, keine Wissenslücke
    antwort = _gerahmt(_pflichttext(data, "antwort", 3000))
    if ordnung["fehlende_angaben"]:
        antwort = _mit_rueckfrage(antwort, ordnung["fehlende_angaben"])
    return {
        "zusammenfassung": _kappe(_pflichttext(data, "zusammenfassung", 600), 400),
        "kategorie": data.get("kategorie") if data.get("kategorie") in KATEGORIEN else "sonstiges",
        "dringlichkeit": data.get("dringlichkeit") if data.get("dringlichkeit") in DRINGLICHKEITEN else "normal",
        "quellen": quellen,
        "handlungsschritte": schritte,
        "antwort": antwort,
        "wissensluecke": luecke,
        "sicherheit": sicherheit,
        "quelle": "ki",
        **ordnung,
    }


def ki_vorschlag(llm: LLM, anfrage: str, kanal: str, eintraege: list[dict]) -> dict:
    """Vorschlag über das LLM; im Stub, bei Fehler oder ungültiger Antwort der Regel-Ersatz."""
    if llm.name == "stub":
        return regel_vorschlag(anfrage, kanal, eintraege)
    treffer = relevante_eintraege(anfrage, eintraege)
    messages = [{"role": "user", "content": [{"text": _nutzerdaten(anfrage, kanal, treffer, eintraege)}]}]
    try:
        text = "".join(p for art, p in llm.stream(SYSTEM_PROMPT, messages, []) if art == "text")
        return pruefe_ki_antwort(text, treffer, einordnung(anfrage, kanal))
    except UngueltigeAntwort as e:
        logger.warning("supportagent: KI-Antwort ungültig (%s)", e)
    except Exception:
        logger.exception("supportagent: KI fehlgeschlagen")
    return regel_vorschlag(anfrage, kanal, eintraege)
