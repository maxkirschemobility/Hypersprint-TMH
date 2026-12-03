import base64
import binascii
import json
import logging
from typing import Annotated, Literal

from fastapi import Body, FastAPI, HTTPException, Path
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, Response, StreamingResponse
from pydantic import BaseModel, Field, field_validator, model_validator

from app.agent import run_agent
from app.angebote import AngebotIn, Angebote
from app.briefing import make_briefing
from app.config import Settings
from app.feedback import NotFound, make_store
from app.groesse import BodyGrenze
from app.leads import LeadIn, Leads
from app.llm import LLM, make_llm
from app.supportagent import ANFRAGE_MAX, ki_vorschlag
from app.supportkontakt import KontaktIn, Kontaktanfragen
from app.tools import run_tool
from app.typenschild import BildFehler, Leser, make_leser, pruefe_bild
from app.uebergabe import CODE_MUSTER, Uebergabe
from app import luecken, wissen


logger = logging.getLogger("hypersprint")

# Grenzen gegen Token-Missbrauch (jeder Request kostet Bedrock-Tokens).
MAX_MESSAGE_CHARS = 4000
MAX_MESSAGES = 40
MAX_TOTAL_CHARS = 20000
MAX_JSON_CHARS = 4000


# Feedback: Screenshot als JPEG-Data-URL (Viewport, ~100-400 KB); großzügige Obergrenze gegen Missbrauch.
MAX_SCREENSHOT_BYTES = 1_500_000
JPEG_PREFIX = "data:image/jpeg;base64,"


# Markierungen als Daten (Heatmap): x/y normiert auf 0..1. Gespiegelt in apps/web/lib/feedback.ts.
# 30 Linien x 200 Punkte bleiben als JSON unter ~100 KB (DynamoDB-Itemgrenze 400 KB).
MAX_LINIEN = 30
MAX_PUNKTE = 200
Koordinate = Annotated[float, Field(ge=0, le=1, allow_inf_nan=False)]


class Markierung(BaseModel):
    stift: Literal["rot", "gruen"]
    punkte: list[tuple[Koordinate, Koordinate]] = Field(min_length=1, max_length=MAX_PUNKTE)


class Ansicht(BaseModel):
    breite: int = Field(ge=1, le=10000)
    hoehe: int = Field(ge=1, le=10000)


class FeedbackIn(BaseModel):
    name: str = Field(min_length=1, max_length=60)
    comment: str = Field(min_length=1, max_length=2000)
    page: str = Field(min_length=1, max_length=200)
    screenshot: str = Field(max_length=MAX_SCREENSHOT_BYTES * 4 // 3 + 100)
    markierungen: list[Markierung] = Field(default_factory=list, max_length=MAX_LINIEN)
    ansicht: Ansicht | None = None
    scroll_y: float | None = Field(default=None, ge=0, le=1_000_000, allow_inf_nan=False)

    def zeichnung(self) -> dict:
        """Zusatzdaten für die Heatmap; leer bei alten Clients ohne Markierungen."""
        return self.model_dump(include={"markierungen", "ansicht", "scroll_y"}, exclude_none=True) if self.markierungen or self.ansicht else {}

    @field_validator("name", "comment", "page")
    @classmethod
    def _not_blank(cls, v: str):
        v = v.strip()
        if not v:
            raise ValueError("darf nicht leer sein")
        return v

    @field_validator("screenshot")
    @classmethod
    def _jpeg(cls, v: str):
        if not v.startswith(JPEG_PREFIX):
            raise ValueError("Screenshot muss ein JPEG-Data-URL sein")
        try:
            raw = base64.b64decode(v[len(JPEG_PREFIX):], validate=True)
        except binascii.Error:
            raise ValueError("Screenshot ist kein gültiges Base64")
        if not raw.startswith(b"\xff\xd8") or len(raw) > MAX_SCREENSHOT_BYTES:
            raise ValueError("Screenshot ist kein gültiges JPEG")
        return v


class FeedbackUpdate(BaseModel):
    status: Literal["new", "prio", "progress", "done", "rejected"] | None = None
    position: float | None = Field(default=None, allow_inf_nan=False)

    @model_validator(mode="after")
    def _something(self):
        if self.status is None and self.position is None:
            raise ValueError("status oder position nötig")
        return self


def _small_dict(v: dict | None) -> dict | None:
    if v is not None and len(json.dumps(v)) > MAX_JSON_CHARS:
        raise ValueError("Objekt zu groß")
    return v


class BriefingRequest(BaseModel):
    passport: dict

    @field_validator("passport")
    @classmethod
    def _passport_small(cls, v):
        return _small_dict(v)


class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=MAX_MESSAGE_CHARS)


class ChatRequest(BaseModel):
    channel: str | None = Field(default=None, max_length=60)
    focus: str | None = Field(default=None, max_length=600)
    config: dict | None = None
    passport: dict | None = None

    @field_validator("config", "passport")
    @classmethod
    def _dict_small(cls, v):
        return _small_dict(v)
    messages: list[Message] = Field(min_length=1, max_length=MAX_MESSAGES)

    @model_validator(mode="after")
    def _limit_total_size(self):
        if sum(len(m.content) for m in self.messages) > MAX_TOTAL_CHARS:
            raise ValueError("Unterhaltung zu lang")
        return self


def _text(max_length: int):
    return Annotated[str, Field(min_length=1, max_length=max_length)]


class WissenIn(BaseModel):
    """Änderung eines Wissenseintrags (Grenzen gespiegelt in apps/web/lib/wissensbasis.ts, GRENZEN)."""

    version: int = Field(ge=1)
    thema: _text(60)
    frage: _text(200)
    antwort_kunde: _text(600)
    hinweis_installateur: _text(600)
    kanaele: list[Literal["faq", "assistent", "einwand", "briefing"]] = Field(max_length=len(wissen.KANAELE))
    status: Literal["entwurf", "freigegeben"]
    geaendert_von: _text(60)

    @field_validator("thema", "frage", "antwort_kunde", "hinweis_installateur", "geaendert_von", mode="before")
    @classmethod
    def _strip(cls, v):
        return v.strip() if isinstance(v, str) else v

    @field_validator("kanaele")
    @classmethod
    def _keine_duplikate(cls, v: list[str]):
        if len(set(v)) != len(v):
            raise ValueError("Kanäle doppelt")
        return v


class SupportAnfrageIn(BaseModel):
    """Kundenanfrage für den Support-Agenten (Grenze gespiegelt in apps/web/lib/supportagent.ts, ANFRAGE_MAX)."""

    anfrage: str
    kanal: Literal["mail", "chat", "telefon"] = "mail"

    @field_validator("anfrage")
    @classmethod
    def _anfrage(cls, v: str):
        v = v.strip()
        if not v:
            raise ValueError("Bitte füg eine Anfrage ein.")
        if len(v) > ANFRAGE_MAX:
            raise ValueError(f"Die Anfrage ist zu lang (höchstens {ANFRAGE_MAX} Zeichen).")
        return v


class TypenschildIn(BaseModel):
    # Größe und Format prüft pruefe_bild, damit die Meldungen deutsch sind (nicht Pydantics 422).
    bild: str


class UebergabeIn(BaseModel):
    """Erkennungsergebnis vom Handy für den Desktop: nur diese vier Felder, kein Bild. Werte wie app/typenschild.py."""
    hersteller: str | None = Field(None, max_length=80)
    modell: str | None = Field(None, max_length=80)
    kategorie: Literal["wechselrichter", "speicher", "wallbox", "waermepumpe", "smartmeter"] | None = None
    sicherheit: Literal["hoch", "mittel", "niedrig"]

    @model_validator(mode="after")
    def _nicht_leer(self):
        if not self.hersteller and not self.modell:
            raise ValueError("hersteller oder modell fehlt")
        return self


BESTAETIGUNG_ZURUECKSETZEN = "ZURUECKSETZEN"  # gespiegelt in apps/web/lib/testdaten.ts

UebergabeCode = Annotated[str, Path(pattern=CODE_MUSTER)]


def create_app(
    llm_backend: str | None = None, typenschild_leser: Leser | None = None, wissen_store: wissen.WissenStore | None = None,
    llm: LLM | None = None, luecken_store: luecken.LueckenStore | None = None, uebergabe: Uebergabe | None = None,
    kontaktanfragen: Kontaktanfragen | None = None, leads: Leads | None = None, angebote: Angebote | None = None,
) -> FastAPI:
    settings = Settings()
    backend = llm_backend or settings.llm_backend
    llm = llm or make_llm(backend, settings.bedrock_model_id, settings.aws_region)
    leser = typenschild_leser or make_leser(backend, settings.bedrock_model_id, settings.aws_region)
    store = make_store(settings.feedback_backend, settings.feedback_table, settings.feedback_bucket, settings.aws_region)
    wissen_speicher = wissen_store or wissen.make_wissen_store(settings.wissen_backend, settings.wissen_table, settings.aws_region)
    luecken_speicher = luecken_store or luecken.make_luecken_store(settings.luecken_backend, settings.luecken_table, settings.aws_region)
    uebergabe_speicher = uebergabe or Uebergabe()
    kontakt_speicher = kontaktanfragen or Kontaktanfragen()
    lead_speicher = leads or Leads()
    angebot_speicher = angebote or Angebote()
    app = FastAPI(title="hyperSPRINT API")
    app.state.wissen_store = wissen_speicher  # für Chat/Briefing: wissen.wissen_fuer_ki(app, kanal)
    if settings.cors_origins:
        app.add_middleware(CORSMiddleware, allow_origins=settings.cors_origins, allow_methods=["*"], allow_headers=["*"])
    app.add_middleware(BodyGrenze)  # zuletzt hinzugefügt = äußerste Schicht: zu große Bodies nie parsen

    @app.get("/api/health")
    def health():
        return {"status": "ok", "llm": llm.name}

    @app.get("/api/tariffs")
    def tariffs():
        return run_tool("get_tariffs", {})

    if settings.chat_aktiv:  # sonst gibt es die Route nicht (404), Chat im Web ist ebenfalls aus

        @app.post("/api/chat")
        def chat(req: ChatRequest):
            def events():
                try:
                    for name, data in run_agent(llm, [m.model_dump() for m in req.messages], settings.max_tool_rounds, req.focus, req.config, req.passport, wissen=wissen.wissen_fuer_ki(app, "assistent")):
                        yield f"event: {name}\ndata: {json.dumps(data, ensure_ascii=False)}\n\n"
                except Exception:  # Fehler im Stream sichtbar machen, Details nur ins Log (keine ARNs/IDs nach außen)
                    logger.exception("chat failed")
                    yield f"event: error\ndata: {json.dumps({'message': 'Da ist etwas schiefgelaufen. Bitte versuche es gleich noch einmal.'})}\n\n"

            return StreamingResponse(
                events(), media_type="text/event-stream", headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"}
            )

    @app.post("/api/briefing")
    def briefing(req: BriefingRequest):
        return make_briefing(llm, req.passport, wissen.wissen_fuer_ki(app, "briefing"))

    @app.post("/api/support/vorschlag")
    def support_vorschlag(body: SupportAnfrageIn):
        vorschlag = ki_vorschlag(llm, body.anfrage, body.kanal, wissen.alle_freigegebenen(app))
        if vorschlag["wissensluecke"]:
            try:  # Sammeln darf den Vorschlag nie verhindern
                luecken_speicher.merken(vorschlag["wissensluecke"], vorschlag["thema"], vorschlag["absender"])
            except Exception:
                logger.exception("luecke speichern failed")
        return vorschlag

    @app.get("/api/support/luecken")
    def support_luecken():
        return {"luecken": luecken_speicher.list()}

    @app.post("/api/support/kontakt", status_code=201)
    def support_kontakt_anlegen(body: KontaktIn):
        # Prototyp: nur im Arbeitsspeicher ablegen, keine E-Mail, keine Dateiinhalte.
        return {"ticket": kontakt_speicher.anlegen(body.model_dump())}

    @app.get("/api/support/kontakt")
    def support_kontakt_liste():
        return {"anfragen": kontakt_speicher.liste()}

    @app.post("/api/leads", status_code=201)
    def lead_anlegen(body: LeadIn):
        # Prototyp: nur im Arbeitsspeicher ablegen, keine E-Mail an Partnerbetriebe.
        return {"id": lead_speicher.anlegen(body.model_dump())}

    @app.get("/api/leads")
    def lead_liste():
        return {"leads": lead_speicher.liste()}

    @app.post("/api/angebote", status_code=201)
    def angebot_anlegen(body: AngebotIn):
        # Prototyp: nur im Arbeitsspeicher ablegen, keine E-Mail und kein PDF.
        return {"id": angebot_speicher.anlegen(body.model_dump())}

    @app.get("/api/angebote")
    def angebot_liste():
        return {"angebote": angebot_speicher.liste()}

    @app.post("/api/testdaten/zuruecksetzen")
    def testdaten_zuruecksetzen(body: Annotated[dict | None, Body()] = None):
        # Moderation vor jedem Interview: nur was Testpersonen anlegen (In-Memory). Feedback, Wissen und Lücken bleiben.
        # Schutz: Basic Auth (ADR 0003) plus Bestätigungswort gegen versehentliche Aufrufe.
        if not body or body.get("bestaetigung") != BESTAETIGUNG_ZURUECKSETZEN:
            raise HTTPException(400, f'Zum Zurücksetzen {{"bestaetigung": "{BESTAETIGUNG_ZURUECKSETZEN}"}} mitschicken.')
        return {"geloescht": {
            "leads": lead_speicher.leeren(), "angebote": angebot_speicher.leeren(),
            "support_anfragen": kontakt_speicher.leeren(), "uebergaben": uebergabe_speicher.leeren(),
        }}

    @app.post("/api/typenschild")
    def typenschild(body: TypenschildIn):
        try:
            fmt, raw = pruefe_bild(body.bild)
        except BildFehler as e:
            raise HTTPException(e.status, e.meldung)
        try:
            return leser.lese(fmt, raw)
        except Exception:  # Details nur ins Log
            logger.exception("typenschild failed")
            raise HTTPException(502, "Das Typenschild konnte gerade nicht gelesen werden. Bitte versuche es noch einmal.")

    @app.put("/api/uebergabe/{code}", status_code=204)
    def uebergabe_ablegen(code: UebergabeCode, body: UebergabeIn):
        uebergabe_speicher.ablegen(code, body.model_dump())
        return Response(status_code=204)

    @app.get("/api/uebergabe/{code}")
    def uebergabe_abholen(code: UebergabeCode):
        return {"ergebnis": uebergabe_speicher.abholen(code)}

    @app.post("/api/feedback", status_code=201)
    def feedback_create(body: FeedbackIn):
        raw = base64.b64decode(body.screenshot[len(JPEG_PREFIX):])
        item = store.create(body.name, body.comment, body.page, raw, body.zeichnung())
        return {"id": item["id"]}

    @app.get("/api/feedback")
    def feedback_list():
        return {"items": store.list()}

    @app.get("/api/feedback/{fid}/screenshot")
    def feedback_screenshot(fid: str):
        try:
            return Response(store.screenshot(fid), media_type="image/jpeg", headers={"Cache-Control": "private, max-age=3600"})
        except NotFound:
            raise HTTPException(404, "Feedback nicht gefunden")

    @app.patch("/api/feedback/{fid}")
    def feedback_update(fid: str, body: FeedbackUpdate):
        try:
            return store.update(fid, body.status, body.position)
        except NotFound:
            raise HTTPException(404, "Feedback nicht gefunden")

    @app.get("/api/wissen")
    def wissen_list():
        return {"eintraege": wissen_speicher.list()}

    @app.put("/api/wissen/{wid}")
    def wissen_update(wid: str, body: WissenIn):
        try:
            return wissen_speicher.update(wid, body.model_dump(exclude={"version"}), body.version)
        except wissen.NotFound:
            raise HTTPException(404, "Wissenseintrag nicht gefunden")
        except wissen.Konflikt as k:
            return JSONResponse(
                status_code=409,
                content={"detail": "Jemand anderes hat diesen Eintrag inzwischen geändert. Bitte prüfe den aktuellen Stand.", "aktuell": k.aktuell},
            )

    return app


app = create_app()
