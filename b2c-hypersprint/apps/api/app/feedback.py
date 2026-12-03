"""Feedback-Speicher: Metadaten + Screenshot. "memory" für lokal/Tests, "aws" = DynamoDB + S3."""
import json
import secrets
from datetime import datetime, timezone
from decimal import Decimal
from typing import Protocol

STATUSES = ("new", "prio", "progress", "done", "rejected")


class NotFound(Exception):
    pass


class FeedbackStore(Protocol):
    def create(self, name: str, comment: str, page: str, screenshot: bytes, extra: dict | None = None) -> dict: ...
    def list(self) -> list[dict]: ...
    def screenshot(self, fid: str) -> bytes: ...
    def update(self, fid: str, status: str | None, position: float | None) -> dict: ...


def _new_item(name: str, comment: str, page: str) -> dict:
    now = datetime.now(timezone.utc)
    fid = f"{now:%Y%m%dT%H%M%S}-{secrets.token_hex(3)}"
    # position: kleiner = weiter oben in der Spalte; neue Einträge landen oben.
    return {"id": fid, "name": name, "comment": comment, "page": page, "created_at": now.isoformat(timespec="seconds"), "status": "new", "position": -now.timestamp()}


def _normalize(item: dict) -> dict:
    """Älteren Einträgen (Status open, keine Position) die heutige Form geben; Decimal (DynamoDB) -> float."""
    out = dict(item)
    if isinstance(out.get("zeichnung"), str):  # AwsStore: Markierungen kompakt als ein JSON-String
        out.update(json.loads(out.pop("zeichnung")))
    out.setdefault("markierungen", [])
    if out.get("status") not in STATUSES:
        out["status"] = "new"
    if out.get("position") is None:
        out["position"] = -datetime.fromisoformat(out["created_at"]).timestamp()
    out["position"] = float(out["position"])
    return out


def _ordered(items: list[dict]) -> list[dict]:
    return sorted((_normalize(i) for i in items), key=lambda i: (i["position"], i["id"]))


class MemoryStore:
    def __init__(self):
        self._items: dict[str, dict] = {}
        self._images: dict[str, bytes] = {}

    def create(self, name, comment, page, screenshot, extra=None):
        item = {**_new_item(name, comment, page), **(extra or {})}
        self._items[item["id"]] = item
        self._images[item["id"]] = screenshot
        return item

    def list(self):
        return _ordered(list(self._items.values()))

    def screenshot(self, fid):
        if fid not in self._images:
            raise NotFound(fid)
        return self._images[fid]

    def update(self, fid, status, position):
        if fid not in self._items:
            raise NotFound(fid)
        if status is not None:
            self._items[fid]["status"] = status
        if position is not None:
            self._items[fid]["position"] = position
        return _normalize(self._items[fid])


class AwsStore:
    def __init__(self, table: str, bucket: str, region: str):
        import boto3

        self._table = boto3.resource("dynamodb", region_name=region).Table(table)
        self._s3 = boto3.client("s3", region_name=region)
        self._bucket = bucket

    def _key(self, fid: str) -> str:
        return f"screenshots/{fid}.jpg"

    def create(self, name, comment, page, screenshot, extra=None):
        item = _new_item(name, comment, page)
        # Erst das Bild, dann der Eintrag: ein Eintrag ohne Bild soll nie sichtbar werden.
        self._s3.put_object(Bucket=self._bucket, Key=self._key(item["id"]), Body=screenshot, ContentType="image/jpeg")
        stored = {**item, "position": Decimal(str(item["position"]))}  # DynamoDB akzeptiert kein float
        if extra:
            # Ein JSON-String statt verschachtelter Zahlenlisten: keine Decimal-Umwandlung, deutlich kleiner (400-KB-Itemgrenze).
            stored["zeichnung"] = json.dumps(extra, separators=(",", ":"))
        self._table.put_item(Item=stored)
        return {**item, **(extra or {})}

    def list(self):
        items, kwargs = [], {}
        while True:  # bei ~300 Einträgen reicht ein Scan, aber Paginierung der Scan-Antwort beachten
            resp = self._table.scan(**kwargs)
            items += resp["Items"]
            if "LastEvaluatedKey" not in resp:
                return _ordered(items)
            kwargs["ExclusiveStartKey"] = resp["LastEvaluatedKey"]

    def screenshot(self, fid):
        try:
            return self._s3.get_object(Bucket=self._bucket, Key=self._key(fid))["Body"].read()
        except self._s3.exceptions.NoSuchKey:
            raise NotFound(fid)

    def update(self, fid, status, position):
        from botocore.exceptions import ClientError

        sets, names, values = [], {}, {}
        if status is not None:
            sets.append("#s = :s")
            names["#s"] = "status"
            values[":s"] = status
        if position is not None:
            sets.append("#p = :p")
            names["#p"] = "position"
            values[":p"] = Decimal(str(position))  # DynamoDB akzeptiert kein float
        try:
            resp = self._table.update_item(
                Key={"id": fid},
                UpdateExpression="SET " + ", ".join(sets),
                ConditionExpression="attribute_exists(id)",
                ExpressionAttributeNames=names,
                ExpressionAttributeValues=values,
                ReturnValues="ALL_NEW",
            )
        except ClientError as e:
            if e.response["Error"]["Code"] == "ConditionalCheckFailedException":
                raise NotFound(fid)
            raise
        return _normalize(resp["Attributes"])


def make_store(backend: str, table: str, bucket: str, region: str) -> FeedbackStore:
    if backend == "aws":
        return AwsStore(table, bucket, region)
    return MemoryStore()
