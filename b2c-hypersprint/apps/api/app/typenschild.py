"""Typenschild lesen: Foto eines Geräts -> Hersteller, Modell, Kategorie.

Validierung des Bildes passiert hier (Grenze der API), der Abgleich mit der Kompatibilitätsliste im Web.
Grenzen werden in apps/web/lib/typenschild.ts gespiegelt.
"""
import base64
import binascii
import json
import logging
import re
from typing import Protocol

logger = logging.getLogger("hypersprint")

# Dekodierte Bildgröße. Das Web verkleinert vorher auf ~1280 px (typisch 100-400 KB).
MAX_BILD_BYTES = 1_500_000
MAX_BILD_CHARS = MAX_BILD_BYTES * 4 // 3 + 100

FORMATE = {"jpeg": b"\xff\xd8", "png": b"\x89PNG", "webp": b"RIFF"}
_DATA_URL = re.compile(r"^data:image/(jpeg|jpg|png|webp);base64,")

KATEGORIEN = ("wechselrichter", "speicher", "wallbox", "waermepumpe", "smartmeter")
_KATEGORIE_ALIAS = {
    "batterie": "speicher", "batteriespeicher": "speicher", "heimspeicher": "speicher",
    "wärmepumpe": "waermepumpe", "smart meter": "smartmeter", "smart-meter": "smartmeter", "zähler": "smartmeter",
    "ladestation": "wallbox", "inverter": "wechselrichter",
}
SICHERHEIT = ("hoch", "mittel", "niedrig")

PROMPT = (
    "Du siehst das Foto eines Typenschilds (Wechselrichter, Batteriespeicher, Wallbox, Wärmepumpe oder Smart Meter). "
    "Lies Hersteller und Modellbezeichnung ab. Antworte ausschließlich mit einem JSON-Objekt, ohne Text davor oder danach: "
    '{"hersteller": string|null, "modell": string|null, "kategorie": '
    '"wechselrichter"|"speicher"|"wallbox"|"waermepumpe"|"smartmeter"|null, "sicherheit": "hoch"|"mittel"|"niedrig"}. '
    "hersteller: kurzer Markenname (z. B. „SMA“ statt „SMA Solar Technology AG“). "
    "modell: Produktname mit Leistungsangabe, ohne Seriennummer und Artikelnummer. "
    "Was du nicht sicher lesen kannst, setzt du auf null. Erfinde nichts."
)

STUB_ERGEBNIS = {"hersteller": "SMA", "modell": "Sunny Tripower 8.0", "kategorie": "wechselrichter", "sicherheit": "hoch"}
LEER = {"hersteller": None, "modell": None, "kategorie": None, "sicherheit": "niedrig"}


class BildFehler(ValueError):
    """Ungültiges Bild; status ist der HTTP-Code, die Meldung geht an die Nutzer:in."""

    def __init__(self, status: int, meldung: str):
        super().__init__(meldung)
        self.status = status
        self.meldung = meldung


def pruefe_bild(bild: str) -> tuple[str, bytes]:
    """Data-URL -> (Bedrock-Format, Rohbytes). Wirft BildFehler mit deutscher Meldung."""
    if len(bild) > MAX_BILD_CHARS:
        raise BildFehler(413, "Das Foto ist zu groß. Bitte nimm ein kleineres Foto (höchstens 1,5 MB).")
    m = _DATA_URL.match(bild)
    if not m:
        raise BildFehler(415, "Bitte schick ein Foto als JPEG, PNG oder WebP.")
    fmt = "jpeg" if m.group(1) == "jpg" else m.group(1)
    try:
        raw = base64.b64decode(bild[m.end():], validate=True)
    except binascii.Error:
        raise BildFehler(400, "Das Foto ist beschädigt. Bitte versuche es noch einmal.")
    if not raw:
        raise BildFehler(400, "Das Foto ist leer. Bitte versuche es noch einmal.")
    if len(raw) > MAX_BILD_BYTES:
        raise BildFehler(413, "Das Foto ist zu groß. Bitte nimm ein kleineres Foto (höchstens 1,5 MB).")
    if not raw.startswith(FORMATE[fmt]):
        raise BildFehler(415, "Das Foto passt nicht zum angegebenen Format. Bitte versuche es noch einmal.")
    return fmt, raw


def _text(v) -> str | None:
    if not isinstance(v, str):
        return None
    v = " ".join(v.split())[:80]
    return v if v and v.lower() not in ("null", "unbekannt", "unknown", "n/a", "-") else None


def _kategorie(v) -> str | None:
    if not isinstance(v, str):
        return None
    k = v.strip().lower()
    k = _KATEGORIE_ALIAS.get(k, k)
    return k if k in KATEGORIEN else None


def parse_antwort(text: str) -> dict:
    """Modellantwort -> Ergebnis. Toleriert Codeblöcke und Text um das JSON; sonst leeres Ergebnis."""
    start, ende = text.find("{"), text.rfind("}")
    if start < 0 or ende <= start:
        return dict(LEER)
    try:
        data = json.loads(text[start:ende + 1])
    except json.JSONDecodeError:
        return dict(LEER)
    if not isinstance(data, dict):
        return dict(LEER)
    hersteller, modell = _text(data.get("hersteller")), _text(data.get("modell"))
    sicherheit = data.get("sicherheit") if data.get("sicherheit") in SICHERHEIT else "niedrig"
    if not hersteller and not modell:
        sicherheit = "niedrig"
    return {"hersteller": hersteller, "modell": modell, "kategorie": _kategorie(data.get("kategorie")), "sicherheit": sicherheit}


class Leser(Protocol):
    def lese(self, fmt: str, raw: bytes) -> dict: ...


class StubLeser:
    """Deterministisch, damit Tests und lokale Demo ohne AWS laufen."""

    def lese(self, fmt: str, raw: bytes) -> dict:
        return dict(STUB_ERGEBNIS)


class BedrockLeser:
    """Converse-API mit Bild-Content-Block; das Modell kommt aus der bestehenden Konfiguration."""

    def __init__(self, model_id: str, region: str, client=None):
        if client is None:
            import boto3  # lazy: Tests/Stub brauchen kein AWS

            client = boto3.client("bedrock-runtime", region_name=region)
        self._client = client
        self._model_id = model_id

    def lese(self, fmt: str, raw: bytes) -> dict:
        resp = self._client.converse(
            modelId=self._model_id,
            messages=[{"role": "user", "content": [
                {"image": {"format": fmt, "source": {"bytes": raw}}},
                {"text": PROMPT},
            ]}],
            inferenceConfig={"maxTokens": 300},  # ohne temperature: wie die übrigen Bedrock-Aufrufe, neuere Modelle lehnen den Parameter teils ab
        )
        blocks = resp.get("output", {}).get("message", {}).get("content", [])
        text = "".join(b.get("text", "") for b in blocks)
        ergebnis = parse_antwort(text)
        if ergebnis == LEER:
            logger.warning("typenschild: Antwort nicht lesbar: %s", text[:200])
        return ergebnis


def make_leser(backend: str, model_id: str, region: str) -> Leser:
    if backend == "bedrock":
        return BedrockLeser(model_id, region)
    return StubLeser()
