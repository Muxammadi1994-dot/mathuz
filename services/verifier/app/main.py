"""OnlineMath answer verifier — FastAPI + SymPy."""

from __future__ import annotations

import atexit
import multiprocessing as mp
import os
import queue
import threading
from collections.abc import Callable
from multiprocessing.connection import Connection
from typing import Any, Literal

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from .mathcore import ParseError, check_answer, verify_expression

app = FastAPI(title="OnlineMath verifier", version="1.0.0")

# Every SymPy evaluation runs in a worker process with a hard wall-clock limit: a request that is still
# running after TIMEOUT_S gets its worker killed (and replaced) instead of burning CPU indefinitely.
TIMEOUT_S = float(os.environ.get("VERIFIER_TIMEOUT_S", "2"))
WORKERS = max(1, int(os.environ.get("VERIFIER_WORKERS", "2")))


class EvalTimeout(Exception):
    pass


def _worker_main(conn: Connection) -> None:
    while True:
        try:
            fn, args = conn.recv()
        except (EOFError, OSError):
            return
        try:
            conn.send(("ok", fn(*args)))
        except ParseError as exc:
            conn.send(("parse_error", str(exc)))
        except Exception as exc:  # noqa: BLE001 - reported to the caller as an invalid input
            conn.send(("error", f"{type(exc).__name__}: {exc}"))


def _context() -> Any:
    methods = mp.get_all_start_methods()
    if "forkserver" in methods:
        ctx = mp.get_context("forkserver")
        ctx.set_forkserver_preload(["app.mathcore"])
        return ctx
    return mp.get_context("spawn")


class _Worker:
    def __init__(self, ctx: Any) -> None:
        self.conn, child = ctx.Pipe()
        self.proc = ctx.Process(target=_worker_main, args=(child,), daemon=True)
        self.proc.start()
        child.close()

    def kill(self) -> None:
        self.proc.kill()
        self.proc.join(1)
        self.conn.close()


class WorkerPool:
    """A few long-lived worker processes; one task at a time each, killed on timeout."""

    def __init__(self, size: int) -> None:
        self.size = size
        self._ctx: Any = None
        self._idle: queue.Queue[_Worker] = queue.Queue()
        self._lock = threading.Lock()
        self._started = 0

    def _get(self) -> _Worker:
        while True:
            with self._lock:
                if self._ctx is None:
                    self._ctx = _context()
                spawn = self._idle.empty() and self._started < self.size
                if spawn:
                    self._started += 1
            if spawn:
                try:
                    return _Worker(self._ctx)
                except BaseException:
                    with self._lock:
                        self._started -= 1
                    raise
            try:
                worker = self._idle.get(timeout=0.05)
            except queue.Empty:
                continue  # a killed worker may have freed a slot
            if worker.proc.is_alive():
                return worker
            self._replace(worker)

    def _replace(self, worker: _Worker) -> None:
        worker.kill()
        with self._lock:
            self._started -= 1

    def run(self, fn: Callable[..., Any], *args: Any, timeout: float = TIMEOUT_S) -> Any:
        worker = self._get()
        try:
            worker.conn.send((fn, args))
            if not worker.conn.poll(timeout):
                raise EvalTimeout(f"evaluation exceeded {timeout:g}s")
            status, value = worker.conn.recv()
        except BaseException:
            self._replace(worker)
            raise
        if not worker.proc.is_alive():
            self._replace(worker)
        else:
            self._idle.put(worker)
        if status == "ok":
            return value
        raise ParseError(value)

    def shutdown(self) -> None:
        while not self._idle.empty():
            self._idle.get_nowait().kill()


pool = WorkerPool(WORKERS)
atexit.register(pool.shutdown)


class AnswerCheck(BaseModel):
    kind: Literal["choice", "numeric", "expression"]
    value: Any
    tolerance: float | None = None
    variables: list[str] = Field(default_factory=list)


class CheckRequest(BaseModel):
    check: AnswerCheck
    response: str = Field(max_length=300)


class VerifyRequest(BaseModel):
    """Independent re-computation of a generated question's answer."""

    verify: str = Field(max_length=300)
    expected: str = Field(max_length=100)
    tolerance: float = 1e-6


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/check")
def check(req: CheckRequest) -> dict[str, Any]:
    data = req.check.model_dump(exclude_none=True)
    if data["kind"] == "choice":
        return check_answer(data, req.response)
    try:
        return pool.run(check_answer, data, req.response)
    except (EvalTimeout, ParseError, EOFError, OSError):
        return {"correct": False, "invalid": True}


@app.post("/verify")
def verify(req: VerifyRequest) -> dict[str, Any]:
    try:
        return pool.run(verify_expression, req.verify, req.expected, req.tolerance)
    except EvalTimeout as exc:
        raise HTTPException(status_code=422, detail=f"cannot evaluate: {exc}") from exc
    except (ParseError, EOFError, OSError) as exc:
        detail = str(exc) if str(exc).startswith("cannot evaluate") else f"cannot evaluate: {exc}"
        raise HTTPException(status_code=422, detail=detail) from exc
