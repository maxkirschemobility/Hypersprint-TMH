"""Gemeinsame Wissensbasis (Support pflegt, Kund:innen und Installateure lesen freigegebene Einträge).

"memory" für lokal/Tests, "aws" = DynamoDB. Beide starten mit dem Startbestand aus wissen_start.json
(einzige Quelle, das Web importiert sie direkt in apps/web/lib/wissensbasis.ts). Änderungen mit optimistischer Sperre über `version`.
"""
import copy
import json
import logging
from datetime import datetime, timezone
from pathlib import Path
from typing import Protocol

from fastapi import FastAPI

logger = logging.getLogger("hypersprint")

KANAELE = ("faq", "assistent", "einwand", "briefing")
STATUS = ("entwurf", "freigegeben")
FELDER = ("thema", "frage", "antwort_kunde", "hinweis_installateur", "kanaele", "status", "geaendert_von")

START_EINTRAEGE: list[dict] = json.loads(Path(__file__).with_name("wissen_start.json").read_text(encoding="utf-8"))["eintraege"]


class NotFound(Exception):
    pass


class Konflikt(Exception):
    """Gespeicherte Version weicht ab; `aktuell` ist der gespeicherte Stand."""

    def __init__(self, aktuell: dict):
        super().__init__(aktuell["id"])
        self.aktuell = aktuell


class WissenStore(Protocol):
    def list(self) -> list[dict]: ...
    def get(self, wid: str) -> dict: ...
    def update(self, wid: str, felder: dict, version: int) -> dict: ...


def _jetzt() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def freigegeben(eintraege: list[dict], kanal: str) -> list[dict]:
    """Nur freigegebene Einträge des Kanals, Reihenfolge wie in der Liste."""
    return [e for e in eintraege if e["status"] == "freigegeben" and kanal in e["kanaele"]]


def _aktueller_stand(app: FastAPI) -> list[dict]:
    """Einträge aus dem Speicher; fällt er aus, gilt der Startbestand."""
    try:
        return app.state.wissen_store.list()
    except Exception:
        logger.exception("wissen list failed, nutze Startbestand")
        return START_EINTRAEGE


def wissen_fuer_ki(app: FastAPI, kanal: str) -> list[dict]:
    """Freigegebene Einträge eines Kanals für Chat/Briefing."""
    return freigegeben(_aktueller_stand(app), kanal)


def alle_freigegebenen(app: FastAPI) -> list[dict]:
    """Freigegebene Einträge aller Kanäle (Support-Agent)."""
    return [e for e in _aktueller_stand(app) if e["status"] == "freigegeben"]


class MemoryStore:
    def __init__(self):
        self._items: dict[str, dict] = {e["id"]: copy.deepcopy(e) for e in START_EINTRAEGE}

    def list(self):
        return [copy.deepcopy(e) for e in self._items.values()]

    def get(self, wid):
        if wid not in self._items:
            raise NotFound(wid)
        return copy.deepcopy(self._items[wid])

    def update(self, wid, felder, version):
        aktuell = self.get(wid)
        if aktuell["version"] != version:
            raise Konflikt(aktuell)
        neu = {**aktuell, **copy.deepcopy(felder), "version": version + 1, "geaendert_am": _jetzt()}
        self._items[wid] = neu
        return copy.deepcopy(neu)


def _von_dynamo(item: dict) -> dict:
    """DynamoDB-Item -> Wissenseintrag: Decimal -> int, internes Feld `reihenfolge` weg, Feldreihenfolge wie im Vertrag."""
    out = {k: v for k, v in item.items() if k != "reihenfolge"}
    out["version"] = int(out["version"])
    out["kanaele"] = list(out.get("kanaele") or [])
    reihenfolge = ("id", *FELDER[:-1], "version", "geaendert_am", "geaendert_von")
    return {k: out[k] for k in reihenfolge if k in out}


class AwsStore:
    def __init__(self, table: str, region: str):
        import boto3

        self._table = boto3.resource("dynamodb", region_name=region).Table(table)
        self._bereit = False

    def _scan(self) -> list[dict]:
        items, kwargs = [], {}
        while True:
            resp = self._table.scan(**kwargs)
            items += resp["Items"]
            if "LastEvaluatedKey" not in resp:
                return items
            kwargs["ExclusiveStartKey"] = resp["LastEvaluatedKey"]

    def _saeen(self) -> None:
        """Startbestand schreiben: fehlende Einträge anlegen, nie bearbeitete (Version 1) auf den aktuellen
        Startbestand bringen (z. B. neue Preise). Vom Support bearbeitete Einträge (Version > 1) bleiben unberührt.
        Idempotent, auch wenn mehrere Tasks gleichzeitig starten."""
        from botocore.exceptions import ClientError

        for i, e in enumerate(START_EINTRAEGE):
            try:
                self._table.put_item(Item={**e, "reihenfolge": i},
                                     ConditionExpression="attribute_not_exists(id) OR version = :eins",
                                     ExpressionAttributeValues={":eins": 1})
            except ClientError as err:
                if err.response["Error"]["Code"] != "ConditionalCheckFailedException":
                    raise

    def list(self):
        if not self._bereit:  # einmal je Prozess: Startbestand anlegen bzw. aktualisieren
            self._saeen()
            self._bereit = True
        items = self._scan()
        items.sort(key=lambda i: (int(i.get("reihenfolge", len(START_EINTRAEGE))), i["id"]))
        return [_von_dynamo(i) for i in items]

    def get(self, wid):
        if not self._bereit:
            self.list()  # sät eine leere Tabelle, bevor einzelne Einträge gelesen werden
        item = self._table.get_item(Key={"id": wid}, ConsistentRead=True).get("Item")
        if item is None:
            raise NotFound(wid)
        return _von_dynamo(item)

    def update(self, wid, felder, version):
        from botocore.exceptions import ClientError

        if not self._bereit:
            self.list()
        werte = {**felder, "version": version + 1, "geaendert_am": _jetzt()}
        names = {f"#f{i}": k for i, k in enumerate(werte)}
        values = {f":f{i}": v for i, v in enumerate(werte.values())}
        names["#v"], values[":alt"] = "version", version
        try:
            resp = self._table.update_item(
                Key={"id": wid},
                UpdateExpression="SET " + ", ".join(f"#f{i} = :f{i}" for i in range(len(werte))),
                ConditionExpression="attribute_exists(id) AND #v = :alt",
                ExpressionAttributeNames=names,
                ExpressionAttributeValues=values,
                ReturnValues="ALL_NEW",
            )
        except ClientError as err:
            if err.response["Error"]["Code"] == "ConditionalCheckFailedException":
                raise Konflikt(self.get(wid))  # get wirft NotFound, wenn es die id nicht gibt
            raise
        return _von_dynamo(resp["Attributes"])


def make_wissen_store(backend: str, table: str, region: str) -> WissenStore:
    if backend == "aws":
        return AwsStore(table, region)
    return MemoryStore()
