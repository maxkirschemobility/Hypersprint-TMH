"""Größengrenze für Request-Bodies (reine ASGI-Middleware).

Bodies über der Grenze werden mit 413 abgelehnt, bevor FastAPI sie parst: zuerst über Content-Length, ohne Länge
(chunked) beim Mitlesen. Standard sind 2 MiB. Nur Feedback (Screenshot) und Typenschild (Foto) dürfen mehr: Bild
höchstens 1,5 MB, als Base64 rund 2 MB, dazu beim Feedback Markierungen und Text, daher 2,5 MiB.
"""

import json

MAX_BODY_BYTES = 2 * 1024 * 1024
MAX_BODY_BYTES_BILD = 5 * 1024 * 1024 // 2
BILD_PFADE = frozenset({"/api/feedback", "/api/typenschild"})

_MELDUNG = json.dumps({"detail": "Die Anfrage ist zu groß."}).encode()


def grenze_fuer(pfad: str) -> int:
    return MAX_BODY_BYTES_BILD if pfad.rstrip("/") in BILD_PFADE else MAX_BODY_BYTES


async def _antwort(send, status: int, body: bytes) -> None:
    await send({"type": "http.response.start", "status": status,
                "headers": [(b"content-type", b"application/json"), (b"content-length", str(len(body)).encode())]})
    await send({"type": "http.response.body", "body": body})


class BodyGrenze:
    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            return await self.app(scope, receive, send)
        grenze = grenze_fuer(scope["path"])
        laenge = dict(scope.get("headers") or []).get(b"content-length")
        if laenge is not None:
            try:
                n = int(laenge)
            except ValueError:
                return await _antwort(send, 400, json.dumps({"detail": "Ungültige Content-Length."}).encode())
            if n > grenze:
                return await _antwort(send, 413, _MELDUNG)
            return await self.app(scope, receive, send)

        # Ohne Content-Length: Body mitlesen (höchstens bis zur Grenze puffern) und danach weiterreichen.
        teile: list[dict] = []
        gelesen = 0
        while True:
            nachricht = await receive()
            if nachricht["type"] != "http.request":
                teile.append(nachricht)
                break
            gelesen += len(nachricht.get("body", b""))
            if gelesen > grenze:
                return await _antwort(send, 413, _MELDUNG)
            teile.append(nachricht)
            if not nachricht.get("more_body", False):
                break

        async def wiedergabe():
            return teile.pop(0) if teile else await receive()

        return await self.app(scope, wiedergabe, send)
