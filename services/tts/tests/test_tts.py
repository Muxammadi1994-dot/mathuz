import io
import os
import sys
import types
import wave

os.environ["TTS_ALLOW_DUMMY"] = "1"
os.environ["TTS_ROUTES"] = "uz=dummy,ru=dummy,en=dummy"
os.environ["TTS_DATA_DIR"] = "/tmp/mathuz-tts-test"

import numpy as np  # noqa: E402
import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

from app.engines import GapiringEngine  # noqa: E402
from app.main import ENGINES, app, pick_engine  # noqa: E402

client = TestClient(app)


def test_health_lists_engines_and_routes():
    h = client.get("/health").json()
    assert h["status"] == "ok"
    assert h["engines"]["dummy"] is True
    assert "dummy" in h["routes"]["uz"]


def test_synthesize_returns_valid_wav():
    r = client.post("/synthesize", json={"text": "iks kvadrat", "language": "uz"})
    assert r.status_code == 200
    assert r.headers["content-type"] == "audio/wav"
    assert r.headers["x-engine"] == "dummy"
    with wave.open(io.BytesIO(r.content)) as w:
        assert w.getnchannels() == 1
        assert w.getnframes() > 0


def test_longer_text_gives_longer_audio():
    short = client.post("/synthesize", json={"text": "a", "language": "en"}).content
    long = client.post("/synthesize", json={"text": "a much longer sentence here", "language": "en"}).content
    assert len(long) > len(short)


def test_validation():
    assert client.post("/synthesize", json={"text": "x", "language": "de"}).status_code == 422
    assert client.post("/synthesize", json={"text": "", "language": "uz"}).status_code == 422
    assert client.post("/synthesize", json={"text": "x", "language": "uz", "voice": "../etc"}).status_code == 422


def test_voice_upload_requires_wav():
    bad = client.post("/voices", data={"name": "teacher"}, files={"file": ("a.wav", b"notawav", "audio/wav")})
    assert bad.status_code == 400
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(16000)
        w.writeframes(b"\0\0" * 16000)
    ok = client.post("/voices", data={"name": "teacher"}, files={"file": ("a.wav", buf.getvalue(), "audio/wav")})
    assert ok.status_code == 200
    assert "teacher" in client.get("/health").json()["voices"]


def test_token_protection(monkeypatch):
    monkeypatch.setenv("TTS_TOKEN", "s3cret")
    assert client.post("/synthesize", json={"text": "x", "language": "uz"}).status_code == 401
    ok = client.post("/synthesize", json={"text": "x", "language": "uz"}, headers={"authorization": "Bearer s3cret"})
    assert ok.status_code == 200


def test_engine_fallback_order(monkeypatch):
    monkeypatch.setenv("TTS_ROUTES", "uz=xtts|mms")
    # heavy engines are not installed in CI → falls through to dummy
    assert pick_engine("uz").name == "dummy"


def test_mp3_is_much_smaller_than_wav():
    body = {"text": "Bugun kvadrat tenglamalarni o'rganamiz.", "language": "uz"}
    wav = client.post("/synthesize", json=body)
    mp3 = client.post("/synthesize", json={**body, "format": "mp3"})
    assert mp3.status_code == 200
    assert mp3.headers["content-type"] == "audio/mpeg"
    assert len(mp3.content) * 3 < len(wav.content)


class FakeGapiring:
    """Stands in for the real package (its model is a 117 MB download)."""

    sample_rate = 24000
    voices = ("f1", "m1")
    calls: list[dict] = []

    def __init__(self, model, **kw):
        self.model = model

    def speak(self, text, **kw):
        self.calls.append({"text": text, "model": self.model, **kw})
        return np.full(2400, 0.5, np.float32) if text.strip(" .") else np.zeros(0, np.float32)


@pytest.fixture
def gapiring(monkeypatch):
    monkeypatch.setitem(sys.modules, "gapiring", types.SimpleNamespace(Gapiring=FakeGapiring))
    monkeypatch.setenv("TTS_ROUTES", "uz=gapiring")
    monkeypatch.setitem(ENGINES, "gapiring", GapiringEngine())
    FakeGapiring.calls = []
    return FakeGapiring


def test_gapiring_speaks_uzbek_with_the_chosen_voice(gapiring):
    r = client.post("/synthesize", json={"text": "iks kvadrat", "language": "uz", "voice": "m1"})
    assert r.status_code == 200
    assert r.headers["x-engine"] == "gapiring"
    assert r.headers["x-sample-rate"] == "24000"
    assert gapiring.calls == [{"text": "iks kvadrat", "model": "edge", "voice": "m1", "role": "narrator", "manner": "article"}]
    with wave.open(io.BytesIO(r.content)) as w:
        assert w.getnframes() == 2400


def test_gapiring_uses_its_own_voice_when_the_name_belongs_to_another_engine(gapiring):
    client.post("/synthesize", json={"text": "salom", "language": "uz", "voice": "teacher"})
    assert gapiring.calls[0]["voice"] == "f1"


def test_gapiring_rejects_other_languages_and_empty_speech(gapiring, monkeypatch):
    assert client.post("/synthesize", json={"text": " . ", "language": "uz"}).status_code == 422
    monkeypatch.setenv("TTS_ROUTES", "uz=gapiring,ru=gapiring")
    assert client.post("/synthesize", json={"text": "привет", "language": "ru"}).status_code == 422
