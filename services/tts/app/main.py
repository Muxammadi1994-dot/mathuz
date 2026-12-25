"""OnlineMath local TTS service: cheap, good-quality speech on your own CPU/GPU, with optional voice cloning.

Routing is configured per language with TTS_ROUTES, e.g. "uz=gapiring,ru=xtts,en=xtts" (first available engine wins,
falls back to the next one in TTS_FALLBACK, finally 'dummy' only when TTS_ALLOW_DUMMY=1).
"""

from __future__ import annotations

import hashlib
import os
import re
from pathlib import Path
from typing import Literal

from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.responses import Response
from pydantic import BaseModel, Field

from .engines import DummyEngine, Engine, GapiringEngine, MmsEngine, PiperEngine, XttsEngine, wav_to_mp3

DATA = Path(os.environ.get("TTS_DATA_DIR", "./data"))
VOICES = DATA / "voices"
VOICES.mkdir(parents=True, exist_ok=True)


def _routes() -> dict[str, list[str]]:
    routes: dict[str, list[str]] = {}
    for part in os.environ.get("TTS_ROUTES", "uz=gapiring|mms,ru=xtts,en=xtts").split(","):
        if "=" in part:
            lang, engines = part.split("=", 1)
            routes[lang.strip()] = [e.strip() for e in engines.split("|") if e.strip()]
    fallback = [e.strip() for e in os.environ.get("TTS_FALLBACK", "piper,mms").split(",") if e.strip()]
    for lang in ("uz", "ru", "en"):
        routes.setdefault(lang, [])
        routes[lang] += [e for e in fallback if e not in routes[lang]]
        if os.environ.get("TTS_ALLOW_DUMMY") == "1":
            routes[lang].append("dummy")
    return routes


ENGINES: dict[str, Engine] = {
    "dummy": DummyEngine(),
    "gapiring": GapiringEngine(),
    "piper": PiperEngine({k: os.environ.get(f"PIPER_MODEL_{k.upper()}", "") for k in ("uz", "ru", "en")}),
    "xtts": XttsEngine(VOICES),
    "mms": MmsEngine(),
}

app = FastAPI(title="OnlineMath TTS", version="1.0.0")


def _check_token(req: Request) -> None:
    token = os.environ.get("TTS_TOKEN")
    if token and req.headers.get("authorization") != f"Bearer {token}":
        raise HTTPException(status_code=401, detail="unauthorized")


def pick_engine(language: str) -> Engine:
    for name in _routes().get(language, []):
        engine = ENGINES.get(name)
        if engine and engine.available():
            return engine
    raise HTTPException(status_code=503, detail=f"no TTS engine available for {language}")


class SynthRequest(BaseModel):
    text: str = Field(min_length=1, max_length=3000)
    language: str = Field(pattern="^(uz|ru|en)$")
    voice: str | None = Field(default=None, max_length=64, pattern=r"^[a-zA-Z0-9_-]+$")
    format: Literal["wav", "mp3"] = "wav"


@app.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "engines": {name: e.available() for name, e in ENGINES.items()},
        "routes": _routes(),
        "voices": sorted(p.stem for p in VOICES.glob("*.wav")),
    }


@app.post("/synthesize")
def synthesize(body: SynthRequest, request: Request) -> Response:
    _check_token(request)
    engine = pick_engine(body.language)
    try:
        audio = engine.synthesize(body.text, body.language, body.voice)
    except (ValueError, FileNotFoundError) as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    headers = {"x-engine": engine.name, "x-sample-rate": str(audio.sample_rate)}
    if body.format == "mp3":
        return Response(content=wav_to_mp3(audio.wav), media_type="audio/mpeg", headers=headers)
    return Response(content=audio.wav, media_type="audio/wav", headers=headers)


@app.post("/voices")
async def upload_voice(request: Request, name: str = Form(...), file: UploadFile = File(...)) -> dict:
    """Stores a reference recording (WAV, 6–30 s, clean speech) for voice cloning engines (XTTS)."""
    _check_token(request)
    if not re.fullmatch(r"[a-zA-Z0-9_-]{1,64}", name):
        raise HTTPException(status_code=400, detail="bad name")
    data = await file.read()
    if len(data) > 10_000_000 or data[:4] != b"RIFF":
        raise HTTPException(status_code=400, detail="expected a WAV file up to 10 MB")
    (VOICES / f"{name}.wav").write_bytes(data)
    return {"voice": name, "sha256": hashlib.sha256(data).hexdigest()[:16]}
