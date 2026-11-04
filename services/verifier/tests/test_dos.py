"""Inputs that used to hang SymPy must be rejected (or cut off) quickly."""

import time

import pytest
from fastapi.testclient import TestClient

from app import main
from app.mathcore import ParseError, compute, parse_student

client = TestClient(main.app)

EVIL_STUDENT = [
    "9^9^9^9",
    "9**9**9**9",
    "2^(3^(4^5))",
    "(9^9)^(9^9)",
    "10^100000",
    "2^1001",
    "((9^999)^999)^999",
    "x^(x^x)",
    "123456789012345678901234567890123",
    "1" * 299,
]


@pytest.mark.parametrize("response", EVIL_STUDENT)
def test_parse_student_rejects_explosive_input(response):
    with pytest.raises(ParseError):
        parse_student(response, ["x"])


@pytest.mark.parametrize("response", EVIL_STUDENT[:6])
@pytest.mark.parametrize("kind", ["numeric", "expression"])
def test_check_endpoint_returns_quickly(response, kind):
    check = {"kind": kind, "value": 2 if kind == "numeric" else "x^2", "variables": ["x"]}
    t0 = time.monotonic()
    r = client.post("/check", json={"check": check, "response": response})
    assert time.monotonic() - t0 < 3
    assert r.status_code == 200
    assert r.json() == {"correct": False, "invalid": True}


@pytest.mark.parametrize(
    "expr",
    [
        "9**9**9**9",
        "2**(10**6)",
        "(10**3000)**10",
        "[x]*10**8",
        "[0]*(10**8)",
        "(1).__class__",
        "x.__class__",
        "x.func.mro",
        "(lambda: 0).gi_frame",
        "[y for y in (1,)][0].real",
        "1 << 100000000",
        "(lambda f: f(f))(lambda f: f(f))",
    ],
)
def test_compute_rejects_dangerous_expressions(expr):
    t0 = time.monotonic()
    with pytest.raises((ParseError, RecursionError)):
        compute(expr)
    assert time.monotonic() - t0 < 1


def test_verify_endpoint_rejects_power_tower_quickly():
    t0 = time.monotonic()
    r = client.post("/verify", json={"verify": "9**9**9**9", "expected": "1"})
    assert r.status_code == 422
    assert time.monotonic() - t0 < 3


def test_slow_expression_is_cut_off_by_timeout(monkeypatch):
    """Passes the static guard but is expensive: the worker is killed after the timeout."""
    slow = "factor(expand((x + y + 1)**200 - 1))"
    t0 = time.monotonic()
    r = client.post("/verify", json={"verify": slow, "expected": "1"})
    elapsed = time.monotonic() - t0
    assert r.status_code == 422
    assert "exceeded" in r.json()["detail"]
    assert elapsed < main.TIMEOUT_S + 2
    # the pool recovers and keeps serving
    r = client.post("/verify", json={"verify": "Rational(2, 5)", "expected": "2/5"})
    assert r.json()["match"] is True


def test_normal_answers_still_work_after_rejections():
    c = {"kind": "expression", "value": "x^2 + 8x + 15", "variables": ["x"]}
    assert client.post("/check", json={"check": c, "response": "(x+3)(x+5)"}).json()["correct"]
    c = {"kind": "numeric", "value": 1024}
    assert client.post("/check", json={"check": c, "response": "2^10"}).json()["correct"]
