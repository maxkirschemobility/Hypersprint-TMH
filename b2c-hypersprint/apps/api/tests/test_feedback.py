import base64

import pytest
from fastapi.testclient import TestClient

from app.main import create_app

JPEG = base64.b64encode(b"\xff\xd8\xff\xe0fake-jpeg-bytes").decode()
GOOD = {"name": "Käthe", "comment": "Button ist zu klein", "page": "/journey/", "screenshot": f"data:image/jpeg;base64,{JPEG}"}


@pytest.fixture
def client():
    return TestClient(create_app(llm_backend="stub"))


def test_create_list_and_screenshot(client):
    r = client.post("/api/feedback", json=GOOD)
    assert r.status_code == 201
    fid = r.json()["id"]

    items = client.get("/api/feedback").json()["items"]
    assert len(items) == 1
    assert items[0]["id"] == fid and items[0]["name"] == "Käthe" and items[0]["page"] == "/journey/"
    assert items[0]["status"] == "new" and items[0]["created_at"]
    assert "screenshot" not in items[0]

    img = client.get(f"/api/feedback/{fid}/screenshot")
    assert img.status_code == 200 and img.headers["content-type"] == "image/jpeg"
    assert img.content.startswith(b"\xff\xd8")


def test_new_entries_start_in_new_and_newest_is_on_top(client):
    a = client.post("/api/feedback", json=GOOD).json()["id"]
    b = client.post("/api/feedback", json={**GOOD, "comment": "zweites"}).json()["id"]
    items = client.get("/api/feedback").json()["items"]
    assert [i["status"] for i in items] == ["new", "new"]
    assert [i["id"] for i in items] == [b, a]


def test_status_roundtrip_through_all_columns(client):
    fid = client.post("/api/feedback", json=GOOD).json()["id"]
    for status in ["prio", "progress", "done", "rejected", "new"]:
        r = client.patch(f"/api/feedback/{fid}", json={"status": status})
        assert r.status_code == 200 and r.json()["status"] == status
    assert client.get("/api/feedback").json()["items"][0]["status"] == "new"


def test_position_reorders_within_list(client):
    a = client.post("/api/feedback", json=GOOD).json()["id"]
    b = client.post("/api/feedback", json=GOOD).json()["id"]
    first, second = [i["id"] for i in client.get("/api/feedback").json()["items"]]
    last_pos = client.get("/api/feedback").json()["items"][1]["position"]
    client.patch(f"/api/feedback/{first}", json={"position": last_pos + 1})
    assert [i["id"] for i in client.get("/api/feedback").json()["items"]] == [second, first]


@pytest.mark.parametrize("body", [{}, {"status": "open"}, {"status": "irgendwas"}, {"position": "oben"}])
def test_update_rejects_bad_input(client, body):
    fid = client.post("/api/feedback", json=GOOD).json()["id"]
    assert client.patch(f"/api/feedback/{fid}", json=body).status_code == 422


def test_unknown_id_is_404(client):
    assert client.patch("/api/feedback/nope", json={"status": "done"}).status_code == 404
    assert client.get("/api/feedback/nope/screenshot").status_code == 404


@pytest.mark.parametrize(
    "patch",
    [
        {"name": "  "},
        {"name": "x" * 61},
        {"comment": ""},
        {"comment": "x" * 2001},
        {"page": "x" * 201},
        {"screenshot": "data:image/png;base64,AAAA"},
        {"screenshot": "data:image/jpeg;base64,%%%"},
        {"screenshot": "data:image/jpeg;base64," + base64.b64encode(b"kein jpeg").decode()},
        {"screenshot": "data:image/jpeg;base64," + base64.b64encode(b"\xff\xd8" + b"0" * 1_600_000).decode()},
    ],
)
def test_invalid_input_is_rejected(client, patch):
    assert client.post("/api/feedback", json={**GOOD, **patch}).status_code == 422
    assert client.get("/api/feedback").json()["items"] == []


def test_aws_store_create_sends_no_floats_to_dynamodb():
    """Regression: DynamoDB lehnt float ab (TypeError -> 500); position muss als Decimal rausgehen."""
    from decimal import Decimal
    from unittest.mock import MagicMock

    from app.feedback import AwsStore

    store = AwsStore.__new__(AwsStore)
    store._table, store._s3, store._bucket = MagicMock(), MagicMock(), "b"
    store.create("n", "c", "/p", b"\xff\xd8")
    item = store._table.put_item.call_args.kwargs["Item"]
    assert isinstance(item["position"], Decimal)


MARKIERT = {
    **GOOD,
    "markierungen": [{"stift": "rot", "punkte": [[0.1, 0.2], [0.15, 0.25]]}, {"stift": "gruen", "punkte": [[0.5, 0.5]]}],
    "ansicht": {"breite": 390, "hoehe": 844},
    "scroll_y": 120.5,
}


def test_markierungen_roundtrip(client):
    assert client.post("/api/feedback", json=MARKIERT).status_code == 201
    item = client.get("/api/feedback").json()["items"][0]
    assert item["markierungen"] == MARKIERT["markierungen"]
    assert item["ansicht"] == {"breite": 390, "hoehe": 844}
    assert item["scroll_y"] == 120.5


def test_alte_eintraege_ohne_markierungen_bleiben_gueltig(client):
    assert client.post("/api/feedback", json=GOOD).status_code == 201
    item = client.get("/api/feedback").json()["items"][0]
    assert item["markierungen"] == []
    assert "ansicht" not in item


@pytest.mark.parametrize(
    "patch",
    [
        {"markierungen": [{"stift": "blau", "punkte": [[0.1, 0.1]]}]},
        {"markierungen": [{"stift": "rot", "punkte": [[1.1, 0.1]]}]},
        {"markierungen": [{"stift": "rot", "punkte": [[-0.1, 0.1]]}]},
        {"markierungen": [{"stift": "rot", "punkte": [[0.1]]}]},
        {"markierungen": [{"stift": "rot", "punkte": [["a", 0.1]]}]},
        {"markierungen": [{"stift": "rot", "punkte": []}]},
        {"markierungen": [{"stift": "rot", "punkte": [[0.1, 0.1]] * 201}]},
        {"markierungen": [{"stift": "rot", "punkte": [[0.1, 0.1]]}] * 31},
        {"ansicht": {"breite": 0, "hoehe": 800}},
        {"ansicht": {"breite": "x", "hoehe": 800}},
        {"scroll_y": -1},
    ],
)
def test_ungueltige_markierungen_werden_abgelehnt(client, patch):
    assert client.post("/api/feedback", json={**MARKIERT, **patch}).status_code == 422
    assert client.get("/api/feedback").json()["items"] == []


def test_aws_store_speichert_markierungen_kompakt_und_liest_sie_zurueck():
    """DynamoDB: Markierungen als ein JSON-String (keine floats, klein), beim Lesen wieder als Liste."""
    from unittest.mock import MagicMock

    from app.feedback import AwsStore

    store = AwsStore.__new__(AwsStore)
    store._table, store._s3, store._bucket = MagicMock(), MagicMock(), "b"
    extra = {"markierungen": MARKIERT["markierungen"], "ansicht": MARKIERT["ansicht"], "scroll_y": 120.5}
    store.create("n", "c", "/p", b"\xff\xd8", extra)
    saved = store._table.put_item.call_args.kwargs["Item"]
    assert isinstance(saved["zeichnung"], str) and "markierungen" not in saved
    store._table.scan.return_value = {"Items": [saved]}
    item = store.list()[0]
    assert item["markierungen"] == MARKIERT["markierungen"] and item["scroll_y"] == 120.5 and "zeichnung" not in item
