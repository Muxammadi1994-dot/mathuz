"""TTS engine adapters. Heavy ML libraries are imported lazily so the service starts with only what is installed.

| engine | languages        | voice cloning           | hardware      | licence (weights)        |
|--------|------------------|-------------------------|---------------|--------------------------|
| gapiring | uz             | fine-tune on recordings | CPU, realtime | MIT code; CC BY 4.0 model|
| piper  | ru, en (+ own uz)| fine-tune on recordings | CPU, realtime | MIT code; per-voice      |
| xtts   | ru, en, tr, …    | zero-shot (6–30 s)      | GPU (≥6 GB)   | Coqui CPML: non-commercial|
| mms    | uz (Latin), ru, en| no                     | CPU/GPU       | CC-BY-NC 4.0             |
| dummy  | any              | no                      | none          | tests only               |

Gapiring must be credited wherever its speech is used: "Gapiring by Gapi (https://gapi.uz), an adaptation of Kyutai
Pocket TTS, CC BY 4.0" (the web app shows it in the footer and on the privacy page).
"""

from __future__ import annotations

import io
import math
import os
import struct
import threading
import wave
from dataclasses import dataclass
from pathlib import Path
from typing import Protocol


@dataclass
class Audio:
    wav: bytes
    sample_rate: int


class Engine(Protocol):
    name: str

    def available(self) -> bool: ...

    def synthesize(self, text: str, language: str, voice: str | None) -> Audio: ...


def pcm16_to_wav(samples: list[float] | bytes, sample_rate: int) -> bytes:
    """Encodes mono float samples (-1..1) or raw int16 PCM bytes as a WAV file."""
    if not isinstance(samples, bytes | bytearray):
        samples = b"".join(struct.pack("<h", max(-32767, min(32767, int(s * 32767)))) for s in samples)
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sample_rate)
        w.writeframes(bytes(samples))
    return buf.getvalue()


def wav_to_mp3(wav: bytes) -> bytes:
    """Mono speech as MP3: about ten times smaller than WAV, which matters on a phone connection."""
    import soundfile as sf

    data, rate = sf.read(io.BytesIO(wav), dtype="float32")
    out = io.BytesIO()
    sf.write(out, data, rate, format="MP3", subtype="MPEG_LAYER_III")
    return out.getvalue()


class DummyEngine:
    """Deterministic tone whose length depends on the text — for tests and wiring checks."""

    name = "dummy"

    def available(self) -> bool:
        return True

    def synthesize(self, text: str, language: str, voice: str | None) -> Audio:
        sr = 16000
        n = int(sr * min(10.0, 0.05 * max(1, len(text))))
        freq = 220 + (sum(map(ord, language)) % 200)
        return Audio(pcm16_to_wav([0.2 * math.sin(2 * math.pi * freq * i / sr) for i in range(n)], sr), sr)


class PiperEngine:
    """Piper (rhasspy/piper): fast neural TTS on CPU. Voice models are .onnx files (download or train your own)."""

    name = "piper"

    def __init__(self, models: dict[str, str]):
        self.models = models  # language -> path to .onnx
        self._voices: dict[str, object] = {}

    def available(self) -> bool:
        try:
            import piper  # noqa: F401
        except ImportError:
            return False
        return any(Path(p).exists() for p in self.models.values())

    def synthesize(self, text: str, language: str, voice: str | None) -> Audio:
        from piper import PiperVoice  # type: ignore[import-not-found]

        path = voice if voice and voice.endswith(".onnx") else self.models[language]
        v = self._voices.get(path) or PiperVoice.load(path)
        self._voices[path] = v
        buf = io.BytesIO()
        with wave.open(buf, "wb") as w:
            v.synthesize_wav(text, w)  # piper-tts >= 1.3
        return Audio(buf.getvalue(), v.config.sample_rate)  # type: ignore[attr-defined]


class GapiringEngine:
    """Gapiring v2 (gapi.uz): natural Uzbek voices f1 (female) and m1 (male) on a CPU, no PyTorch.

    GAPIRING_MODEL edge (117 MB, ~300 MB RAM, fast) | large (346 MB, ~750 MB RAM, cleaner sound)
    GAPIRING_PATH  folder with the model files (baked into Dockerfile.cpu); empty = download from Hugging Face once
    GAPIRING_VOICE / GAPIRING_ROLE / GAPIRING_MANNER  how the teacher speaks; GAPIRING_THREADS  CPU threads
    The text should already have its formulas in words (apps/web math-speech.ts): the model cannot read x² or √.
    """

    name = "gapiring"

    def __init__(self) -> None:
        self._tts = None
        # one utterance at a time: parallel requests would multiply memory and CPU on a small server
        self._lock = threading.Lock()

    def available(self) -> bool:
        try:
            import gapiring  # noqa: F401
        except ImportError:
            return False
        return True

    def _model(self):
        if self._tts is None:
            from gapiring import Gapiring  # type: ignore[import-not-found]

            self._tts = Gapiring(
                os.environ.get("GAPIRING_MODEL") or "edge",
                path=os.environ.get("GAPIRING_PATH") or None,
                threads=int(os.environ.get("GAPIRING_THREADS") or 2),
            )
        return self._tts

    def synthesize(self, text: str, language: str, voice: str | None) -> Audio:
        if language != "uz":
            raise ValueError(f"gapiring does not support {language}")
        with self._lock:
            tts = self._model()
            # LOCAL_TTS_VOICE may name another engine's voice (an XTTS recording): the default is used then
            name = voice if voice in tts.voices else os.environ.get("GAPIRING_VOICE") or "f1"
            samples = tts.speak(
                text,
                voice=name,
                role=os.environ.get("GAPIRING_ROLE") or "narrator",
                manner=os.environ.get("GAPIRING_MANNER") or "article",
            )
        if not len(samples):
            raise ValueError("nothing to say in this text")
        pcm = (samples.clip(-1, 1) * 32767).astype("<i2").tobytes()
        return Audio(pcm16_to_wav(pcm, tts.sample_rate), tts.sample_rate)


class XttsEngine:
    """Coqui XTTS-v2: multilingual zero-shot voice cloning from a short reference recording (GPU recommended)."""

    name = "xtts"
    LANGS = {"en", "ru", "tr", "es", "fr", "de", "it", "pt", "pl", "ar", "zh-cn", "ja", "ko", "hu", "nl", "cs", "hi"}

    def __init__(self, voices_dir: Path):
        self.voices_dir = voices_dir
        self._tts = None

    def available(self) -> bool:
        try:
            import TTS  # noqa: F401  (package "coqui-tts")
        except ImportError:
            return False
        return True

    def _model(self):
        if self._tts is None:
            import torch
            from TTS.api import TTS  # type: ignore[import-not-found]

            os.environ.setdefault("COQUI_TOS_AGREED", os.environ.get("XTTS_AGREE_LICENSE", ""))
            self._tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to("cuda" if torch.cuda.is_available() else "cpu")
        return self._tts

    def synthesize(self, text: str, language: str, voice: str | None) -> Audio:
        if language not in self.LANGS:
            raise ValueError(f"xtts does not support {language}")
        ref = self.voices_dir / f"{voice or 'default'}.wav"
        if not ref.exists():
            raise FileNotFoundError(f"reference voice {ref.name} not found — upload one via POST /voices")
        wav = self._model().tts(text=text, speaker_wav=str(ref), language=language)
        return Audio(pcm16_to_wav(list(wav), 24000), 24000)


class MmsEngine:
    """Meta MMS-TTS (VITS) — one of the few open models with Uzbek (Latin script). No cloning."""

    name = "mms"
    MODELS = {"uz": "facebook/mms-tts-uzb-script_latin", "ru": "facebook/mms-tts-rus", "en": "facebook/mms-tts-eng"}

    def __init__(self):
        self._cache: dict[str, tuple[object, object]] = {}

    def available(self) -> bool:
        try:
            import torch  # noqa: F401
            import transformers  # noqa: F401
        except ImportError:
            return False
        return True

    def synthesize(self, text: str, language: str, voice: str | None) -> Audio:
        import torch
        from transformers import AutoTokenizer, VitsModel  # type: ignore[import-not-found]

        name = self.MODELS[language]
        if name not in self._cache:
            device = "cuda" if torch.cuda.is_available() else "cpu"
            self._cache[name] = (VitsModel.from_pretrained(name).to(device), AutoTokenizer.from_pretrained(name))
        model, tok = self._cache[name]
        inputs = tok(text, return_tensors="pt").to(model.device)  # type: ignore[attr-defined]
        with torch.no_grad():
            out = model(**inputs).waveform[0].cpu().numpy()  # type: ignore[operator]
        sr = model.config.sampling_rate  # type: ignore[attr-defined]
        return Audio(pcm16_to_wav(out.tolist(), sr), sr)
