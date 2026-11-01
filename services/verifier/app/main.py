"""OnlineMath answer verifier — FastAPI + SymPy."""

from __future__ import annotations

from typing import Any, Literal

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from .mathcore import ParseError, check_answer, compute, parse_value, to_number

app = FastAPI(title="OnlineMath verifier", version="1.0.0")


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
    return check_answer(data, req.response)


@app.post("/verify")
def verify(req: VerifyRequest) -> dict[str, Any]:
    try:
        computed = to_number(compute(req.verify))
        expected = to_number(parse_value(req.expected))
    except (ParseError, SyntaxError, TypeError, ValueError, ZeroDivisionError, NameError) as exc:
        raise HTTPException(status_code=422, detail=f"cannot evaluate: {exc}") from exc
    return {"match": abs(computed - expected) <= max(req.tolerance, 1e-9), "computed": computed, "expected": expected}
