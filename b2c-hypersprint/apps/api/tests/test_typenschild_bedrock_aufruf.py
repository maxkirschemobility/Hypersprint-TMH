from app.typenschild import BedrockLeser


class FakeClient:
    def __init__(self):
        self.kwargs = None

    def converse(self, **kwargs):
        self.kwargs = kwargs
        return {"output": {"message": {"content": [{"text": '{"hersteller": "SMA", "modell": "Sunny Boy 5.0", "kategorie": "wechselrichter", "sicherheit": "hoch"}'}]}}}


def test_bedrock_aufruf_ohne_temperature():
    """Der Typenschild-Aufruf schickt wie die übrigen Bedrock-Aufrufe keine temperature mit."""
    client = FakeClient()
    ergebnis = BedrockLeser("modell", "eu-central-1", client=client).lese("jpeg", b"x")
    assert ergebnis["hersteller"] == "SMA"
    assert "temperature" not in client.kwargs["inferenceConfig"]
    assert client.kwargs["messages"][0]["content"][0]["image"]["format"] == "jpeg"
