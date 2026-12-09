"""Wissenslücken des Support-Agenten sammeln (Kernfrage, wie oft, wann).

Gespeichert wird nur die anonymisierte Frage (≤ 200 Zeichen) plus thema/absender, keine Anfrage-Volltexte.
Gleiche Frage (normalisiert) zählt hoch. "memory" für lokal/Tests, "aws" = DynamoDB (PK id = Hash der Frage).
"""
import copy
import hashlib
import re
from datetime import datetime, timezone
from typing import Protocol

from app.angaben import anonymisiere

FRAGE_MAX = 200
MAX_LISTE = 50


class LueckenStore(Protocol):
    def merken(self, frage: str, thema: str, absender: str) -> dict | None: ...
    def list(self) -> list[dict]: ...


def _jetzt() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds")


def normalisiere(frage: str) -> str:
    """Kleinschreibung, Satzzeichen und Mehrfach-Leerzeichen weg."""
    return " ".join(re.sub(r"[^\w\s]", " ", frage.lower()).split())


def _vorbereitet(frage: str) -> tuple[str, str] | None:
    """(id, anonymisierte Frage) oder None, wenn nach der Anonymisierung nichts übrig bleibt."""
    sauber = " ".join(anonymisiere(frage).split())[:FRAGE_MAX]
    norm = normalisiere(sauber)
    if not norm:
        return None
    return hashlib.sha256(norm.encode()).hexdigest()[:32], sauber


def _sortiert(items: list[dict]) -> list[dict]:
    return sorted(items, key=lambda i: (i["zuletzt"], i["id"]), reverse=True)[:MAX_LISTE]


class MemoryStore:
    def __init__(self):
        self._items: dict[str, dict] = {}

    def merken(self, frage, thema, absender):
        vorbereitet = _vorbereitet(frage)
        if vorbereitet is None:
            return None
        lid, sauber = vorbereitet
        jetzt = _jetzt()
        alt = self._items.get(lid)
        self._items[lid] = {"id": lid, "frage": sauber, "anzahl": (alt["anzahl"] if alt else 0) + 1, "thema": thema,
                            "absender": absender, "zuerst": alt["zuerst"] if alt else jetzt, "zuletzt": jetzt}
        return copy.deepcopy(self._items[lid])

    def list(self):
        return _sortiert([copy.deepcopy(i) for i in self._items.values()])


def _von_dynamo(item: dict) -> dict:
    return {"id": item["id"], "frage": item["frage"], "anzahl": int(item["anzahl"]), "thema": item["thema"],
            "absender": item["absender"], "zuerst": item["zuerst"], "zuletzt": item["zuletzt"]}


class AwsStore:
    def __init__(self, table: str, region: str):
        import boto3

        self._table = boto3.resource("dynamodb", region_name=region).Table(table)

    def merken(self, frage, thema, absender):
        vorbereitet = _vorbereitet(frage)
        if vorbereitet is None:
            return None
        lid, sauber = vorbereitet
        # Ein atomares Update: zählt hoch und setzt „zuerst“ nur beim ersten Mal (mehrere Tasks gleichzeitig ok).
        resp = self._table.update_item(
            Key={"id": lid},
            UpdateExpression="SET #f = :f, #t = :t, #a = :a, #l = :j, #e = if_not_exists(#e, :j) ADD #n :eins",
            ExpressionAttributeNames={"#f": "frage", "#t": "thema", "#a": "absender", "#l": "zuletzt", "#e": "zuerst",
                                      "#n": "anzahl"},
            ExpressionAttributeValues={":f": sauber, ":t": thema, ":a": absender, ":j": _jetzt(), ":eins": 1},
            ReturnValues="ALL_NEW",
        )
        return _von_dynamo(resp["Attributes"])

    def list(self):
        items, kwargs = [], {}
        while True:
            resp = self._table.scan(**kwargs)
            items += resp["Items"]
            if "LastEvaluatedKey" not in resp:
                return _sortiert([_von_dynamo(i) for i in items])
            kwargs["ExclusiveStartKey"] = resp["LastEvaluatedKey"]


def make_luecken_store(backend: str, table: str, region: str) -> LueckenStore:
    if backend == "aws":
        return AwsStore(table, region)
    return MemoryStore()
