"""LLM-Backends. Gemeinsame Schnittstelle: stream(system, messages, tools) -> Events
  ("text", str) | ("tool_use", {"toolUseId","name","input"}) | ("stop", reason)"""
from collections.abc import Iterator
from typing import Protocol


class LLM(Protocol):
    name: str

    def stream(self, system: str, messages: list[dict], tools: list[dict]) -> Iterator[tuple[str, object]]: ...


BRIEFING_PREFIX = "Schreib für den Installateur ein Briefing"


def _last_user_text(messages: list[dict]) -> str:
    for m in reversed(messages):
        for block in m["content"]:
            if "text" in block and m["role"] == "user":
                return block["text"]
    return ""


class StubLLM:
    """Deterministischer Fake: ruft bei Stichwörtern Tools auf und fasst danach zusammen."""
    name = "stub"

    def stream(self, system, messages, tools):
        last = messages[-1]
        if last["role"] == "user" and any("toolResult" in b for b in last["content"]):
            yield "text", "Das sind die Beispiel-Daten (Mock). Sag mir gern, was für dich passt."
            yield "stop", "end_turn"
            return
        text = _last_user_text(messages).lower()
        if system.startswith(BRIEFING_PREFIX):
            yield "text", "- PV und Speicher vorhanden\n- Smart Meter fehlt\n- Installationsort vor Ort prüfen"
            yield "stop", "end_turn"
        elif "eyond Energy Manager" in system and "smart meter" in text:
            yield "text", "Einen Smart Meter baut unser Partner Metrify für dich ein."
            yield "stop", "end_turn"
        elif "speicher" in text:
            yield "text", "Alles klar, ich trage den Speicher ein. "
            yield "tool_use", {"toolUseId": "stub-2", "name": "update_baukasten", "input": {"pv": "have", "speicher": "have"}}
            yield "stop", "tool_use"
        elif "tarif" in text:
            yield "text", "Ich schaue kurz nach den Tarifen. "
            yield "tool_use", {"toolUseId": "stub-1", "name": "get_tariffs", "input": {}}
            yield "stop", "tool_use"
        else:
            yield "text", "Hallo! Ich bin dein Energieberater (Stub). Frag mich nach Tarifen oder deiner Anlage."
            yield "stop", "end_turn"


class BedrockLLM:
    name = "bedrock"

    def __init__(self, model_id: str, region: str):
        import boto3  # lazy: Tests/Stub brauchen kein AWS

        self._client = boto3.client("bedrock-runtime", region_name=region)
        self._model_id = model_id

    def stream(self, system, messages, tools):
        extra = {"toolConfig": {"tools": tools}} if tools else {}  # Bedrock lehnt eine leere Tool-Liste ab
        resp = self._client.converse_stream(
            modelId=self._model_id, system=[{"text": system}], messages=messages, **extra,
        )
        tool: dict | None = None
        raw_input = ""
        for ev in resp["stream"]:
            if "contentBlockStart" in ev:
                start = ev["contentBlockStart"]["start"].get("toolUse")
                if start:
                    tool, raw_input = {"toolUseId": start["toolUseId"], "name": start["name"]}, ""
            elif "contentBlockDelta" in ev:
                delta = ev["contentBlockDelta"]["delta"]
                if "text" in delta:
                    yield "text", delta["text"]
                elif "toolUse" in delta:
                    raw_input += delta["toolUse"]["input"]
            elif "contentBlockStop" in ev and tool:
                import json

                tool["input"] = json.loads(raw_input or "{}")
                yield "tool_use", tool
                tool = None
            elif "messageStop" in ev:
                yield "stop", ev["messageStop"]["stopReason"]


def make_llm(backend: str, model_id: str, region: str) -> LLM:
    if backend == "bedrock":
        return BedrockLLM(model_id, region)
    return StubLLM()
