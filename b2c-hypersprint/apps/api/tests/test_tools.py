from app.tools import run_tool, TOOL_SPECS


def test_specs_have_names_and_schemas():
    names = {s["toolSpec"]["name"] for s in TOOL_SPECS}
    assert names == {"get_tariffs", "check_compatibility", "estimate_savings", "update_baukasten"}


def test_compatibility_known_and_unknown_inverter():
    ok = run_tool("check_compatibility", {"inverter": "SMA Sunny Boy"})
    assert ok["compatible"] is True and ok["mock"] is True
    unknown = run_tool("check_compatibility", {"inverter": "Phantasie GmbH"})
    assert unknown["compatible"] is None  # unbekannt, nicht "nein"


def test_estimate_savings_scales_with_pv_and_marks_mock():
    small = run_tool("estimate_savings", {"pv_kwp": 5, "annual_kwh": 4000, "has_ev": False})
    big = run_tool("estimate_savings", {"pv_kwp": 10, "annual_kwh": 4000, "has_ev": True})
    assert big["annual_saving_eur"] > small["annual_saving_eur"]
    assert small["mock"] is True


def test_unknown_tool_returns_error():
    assert "error" in run_tool("gibtsnicht", {})


def test_update_baukasten_validates_values():
    from app.tools import run_tool

    ok = run_tool("update_baukasten", {"speicher": "have", "wallbox": "bidi-want"})
    assert ok == {"ok": True, "applied": {"speicher": "have", "wallbox": "bidi-want"}}
    partial = run_tool("update_baukasten", {"pv": "have", "auto": "tesla"})
    assert partial["applied"] == {"pv": "have"} and partial["ignored"]
    bad = run_tool("update_baukasten", {"pv": "maybe", "foo": "x"})
    assert "error" in bad


def test_estimate_savings_stage_factor_v2h_below_v2g():
    args = {"pv_kwp": 10, "annual_kwh": 4000, "has_ev": True}
    v2g = run_tool("estimate_savings", {**args, "stage": "v2g"})
    v2h = run_tool("estimate_savings", {**args, "stage": "v2h"})
    assert v2h["annual_saving_eur"] < v2g["annual_saving_eur"]
    assert v2h["stage"] == "v2h" and v2h["mock"] is True
    assert run_tool("estimate_savings", args)["stage"] == "v2g"  # Standard


def test_estimate_savings_rejects_unknown_stage():
    assert "error" in run_tool("estimate_savings", {"pv_kwp": 5, "annual_kwh": 4000, "stage": "v3x"})


def test_get_tariffs_lists_both_stages():
    res = run_tool("get_tariffs", {})
    stages = {s["id"]: s["feed_in_factor"] for s in res["stages"]}
    assert stages == {"v2h": 0.7, "v2g": 1.0}


def test_prompt_covers_stages_price_hint_and_open_leasing():
    from app.agent import build_system_prompt

    p = build_system_prompt()
    assert "V2H" in p and "V2G" in p and "metrify" in p
    assert "Installateur" in p and "Leasing" in p
