"""Chat und Briefing nutzen nur freigegebenes Wissen des passenden Kanals."""
import json
from pathlib import Path

import pytest

from app.agent import build_energy_manager_prompt, build_system_prompt, run_agent
from app.briefing import make_briefing
from app.llm import StubLLM

START = json.loads((Path(__file__).parent.parent / "app" / "wissen_start.json").read_text(encoding="utf-8"))["eintraege"]
BY_ID = {e["id"]: e for e in START}
PASSPORT_OHNE_SM = {"check": {"smartMeter": "nein", "pv": "ja"}}
PASSPORT_MIT_SM = {"check": {"smartMeter": "ja", "pv": "ja"}}
ABSCHNITT = "Freigegebenes Wissen (verbindlich, nur daraus Fakten nennen)"


class RecordingLLM:
    name = "rec"

    def __init__(self):
        self.system = None

    def stream(self, system, messages, tools):
        self.system = system
        yield "text", "ok"
        yield "stop", "end_turn"


@pytest.mark.parametrize("build", [
    lambda w: build_system_prompt("Seite", None, w),
    lambda w: build_energy_manager_prompt(PASSPORT_OHNE_SM, w),
])
def test_prompt_has_only_released_assistant_entries(build):
    prompt = build(START)
    assert ABSCHNITT in prompt
    assert BY_ID["smart-meter"]["antwort_kunde"] in prompt
    assert BY_ID["abfahrt"]["frage"] in prompt
    assert BY_ID["fahrzeuge"]["antwort_kunde"] not in prompt  # Entwurf
    assert "*" not in prompt and "#" not in prompt


def test_prompt_skips_other_channels():
    nur_faq = [{**BY_ID["preis"], "kanaele": ["faq", "einwand"]}]
    assert ABSCHNITT not in build_system_prompt(None, None, nur_faq)


def test_prompt_unchanged_without_wissen():
    assert build_system_prompt("x") == build_system_prompt("x", None, None) == build_system_prompt("x", None, [])
    assert ABSCHNITT not in build_energy_manager_prompt(PASSPORT_OHNE_SM)


@pytest.mark.parametrize("passport", [None, PASSPORT_OHNE_SM])
def test_run_agent_passes_wissen(passport):
    llm = RecordingLLM()
    list(run_agent(llm, [{"role": "user", "content": "Hi"}], passport=passport, wissen=START))
    assert BY_ID["akku"]["antwort_kunde"] in llm.system


def test_stub_briefing_adds_smart_meter_hint_when_missing():
    text = make_briefing(StubLLM(), PASSPORT_OHNE_SM, START)["text"]
    hinweise = [z for z in text.splitlines() if "Wissensbasis" in z]
    assert len(hinweise) == 2
    assert BY_ID["smart-meter"]["hinweis_installateur"] in hinweise[0]
    assert all(z.startswith("- ") for z in text.splitlines())
    assert BY_ID["preis"]["hinweis_installateur"] not in text  # kein Briefing-Kanal


def test_stub_briefing_skips_smart_meter_hint_when_present():
    text = make_briefing(StubLLM(), PASSPORT_MIT_SM, START)["text"]
    assert BY_ID["smart-meter"]["hinweis_installateur"] not in text
    assert BY_ID["akku"]["hinweis_installateur"] in text
    assert BY_ID["abfahrt"]["hinweis_installateur"] in text


def test_briefing_ignores_drafts():
    entwurf = [{**BY_ID["akku"], "status": "entwurf"}]
    assert "Wissensbasis" not in make_briefing(StubLLM(), PASSPORT_MIT_SM, entwurf)["text"]


def test_briefing_unchanged_without_wissen():
    assert make_briefing(StubLLM(), PASSPORT_OHNE_SM) == make_briefing(StubLLM(), PASSPORT_OHNE_SM, [])
    assert "Wissensbasis" not in make_briefing(StubLLM(), PASSPORT_OHNE_SM)["text"]
