import pytest


@pytest.fixture(autouse=True)
def chat_aktiv(monkeypatch):
    """Die meisten Tests prüfen den Chat-Endpunkt selbst; der Standard (aus) wird in test_grenzen.py geprüft."""
    monkeypatch.setenv("HS_CHAT_AKTIV", "true")
