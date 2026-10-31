import io
import os
import wave

os.environ["TTS_ALLOW_DUMMY"] = "1"
os.environ["TTS_ROUTES"] = "uz=dummy,ru=dummy,en=dummy"
os.environ["TTS_DATA_DIR"] = "/tmp/mathuz-tts-test"

from fastapi.testclient import TestClient  # noqa: E402

from app.main import app, pick_engine  # noqa: E402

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
