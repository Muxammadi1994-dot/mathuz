from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def post(check, response):
    r = client.post("/check", json={"check": check, "response": response})
    assert r.status_code == 200
    return r.json()


def test_health():
    assert client.get("/health").json() == {"status": "ok"}


def test_numeric_fraction_and_decimal():
    c = {"kind": "numeric", "value": 0.75, "tolerance": 1e-6}
    assert post(c, "3/4")["correct"]
    assert post(c, "0.75")["correct"]
    assert post(c, "0,75")["correct"]
    assert not post(c, "0.7")["correct"]


def test_numeric_tolerance():
    c = {"kind": "numeric", "value": 1 / 3, "tolerance": 0.001}
    assert post(c, "0.3333")["correct"]
    assert post(c, ".333")["correct"]


def test_numeric_invalid():
    r = post({"kind": "numeric", "value": 2}, "two apples")
    assert r["invalid"] and not r["correct"]


def test_choice():
    assert post({"kind": "choice", "value": "C"}, "c")["correct"]
    assert not post({"kind": "choice", "value": "C"}, "A")["correct"]


def test_expression_equivalence():
    c = {"kind": "expression", "value": "x^2 + 8x + 15", "variables": ["x"]}
    assert post(c, "(x+3)(x+5)")["correct"]
    assert post(c, "x**2+8*x+15")["correct"]
    assert not post(c, "x^2+8x+16")["correct"]


def test_expression_latex_input():
    c = {"kind": "expression", "value": "x - 9", "variables": ["x"]}
    assert post(c, "\\frac{2x-18}{2}")["correct"]


def test_rejects_dunder_injection():
    r = post({"kind": "expression", "value": "x", "variables": ["x"]}, "__import__('os').system('ls')")
    assert r["invalid"]


def test_verify_endpoint():
    r = client.post("/verify", json={"verify": "solve(Eq(3*x + 5, 20), x)[0]", "expected": "5"})
    assert r.json()["match"] is True
    r = client.post("/verify", json={"verify": "Rational(2, 5)", "expected": "2/5"})
    assert r.json()["match"] is True
    r = client.post("/verify", json={"verify": "Rational(2, 5)", "expected": "3/5"})
    assert r.json()["match"] is False
