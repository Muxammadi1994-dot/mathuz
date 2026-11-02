"""Independently re-computes every generated question's answer with SymPy.

This is the "verifier" step of the content pipeline (SPEC 4): the TypeScript templates
compute an answer, and SymPy must arrive at the same value from the `verify` expression.
"""

import json
from pathlib import Path

import pytest

from app.mathcore import compute, parse_value, to_number

DATA = Path(__file__).resolve().parents[3] / "packages" / "content" / "data" / "curriculum.json"
_CUR = json.loads(DATA.read_text()) if DATA.exists() else {}
QUESTIONS = _CUR.get("questions", []) + _CUR.get("programContent", {}).get("questions", [])
VERIFIABLE = [q for q in QUESTIONS if q.get("verify")]


def expected_value(q):
    if q["type"] == "multiple_choice":
        return to_number(parse_value(q["verifyTarget"]))
    return float(q["answerCheck"]["value"])


def test_most_questions_are_verifiable():
    assert len(QUESTIONS) >= 300
    assert len(VERIFIABLE) / len(QUESTIONS) > 0.7


@pytest.mark.parametrize("q", VERIFIABLE, ids=[q["id"] for q in VERIFIABLE])
def test_sympy_agrees_with_generated_answer(q):
    computed = to_number(compute(q["verify"]))
    assert abs(computed - expected_value(q)) <= 1e-6 * max(1, abs(computed)), q["verify"]
