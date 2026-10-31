"""Deterministic math checking with SymPy.

All parsing goes through a restricted SymPy namespace; inputs are length- and
character-limited. The service is internal (called only by the web server).
"""

from __future__ import annotations

import re
from typing import Any

import sympy as sp
from sympy.parsing.sympy_parser import (
    convert_xor,
    implicit_multiplication_application,
    parse_expr,
    standard_transformations,
)

MAX_LEN = 300
_TRANSFORMS = standard_transformations + (implicit_multiplication_application, convert_xor)
_ALLOWED = re.compile(r"^[0-9a-zA-Z_+\-*/^().,\s=\[\]<>!]*$")

# Restricted namespace: SymPy functions we actually need, plus common symbols.
_NAMES: dict[str, Any] = {
    name: getattr(sp, name)
    for name in [
        "Rational",
        "Integer",
        "Float",
        "Eq",
        "solve",
        "sqrt",
        "sin",
        "cos",
        "tan",
        "pi",
        "E",
        "Abs",
        "floor",
        "ceiling",
        "log",
        "exp",
        "simplify",
        "expand",
        "factor",
        "Symbol",
        "minimum",
        "maximum",
        "Max",
        "Min",
        "oo",
        "S",
        "nsimplify",
    ]
}
_NAMES.update({"max": max, "min": min, "abs": abs})
for _s in "abcdefghjkmnpqrstuvwxyz":
    _NAMES[_s] = sp.Symbol(_s)


def _median(values: list[Any]) -> Any:
    vals = sorted(values)
    n = len(vals)
    mid = n // 2
    return vals[mid] if n % 2 else sp.Rational(vals[mid - 1] + vals[mid], 2)


_NAMES["median"] = _median


class ParseError(ValueError):
    pass


def normalize(raw: str) -> str:
    """Converts a few LaTeX / unicode forms (from MathLive or typing) into SymPy syntax."""
    s = raw.strip()
    s = s.replace("\\left", "").replace("\\right", "")
    s = re.sub(r"\\cdot|\\times|·|×", "*", s)
    for _ in range(3):
        s = re.sub(r"\\frac\{([^{}]+)\}\{([^{}]+)\}", r"((\1)/(\2))", s)
        s = re.sub(r"\\sqrt\{([^{}]+)\}", r"sqrt(\1)", s)
    s = s.replace("\\pi", "pi").replace("{", "(").replace("}", ")")
    s = s.replace("−", "-").replace("²", "^2").replace("³", "^3").replace("\\", "")
    return s


def _check_input(s: str) -> None:
    if len(s) > MAX_LEN:
        raise ParseError("input too long")
    if "__" in s or not _ALLOWED.match(s):
        raise ParseError("invalid characters")


def parse_student(raw: str, variables: list[str] | None = None) -> sp.Expr:
    """Parses a student's answer (number, fraction or expression)."""
    s = normalize(raw).replace(",", ".") if re.fullmatch(r"\s*-?\d+,\d+\s*", raw) else normalize(raw)
    _check_input(s)
    if not s:
        raise ParseError("empty")
    local = {name: sp.Symbol(name) for name in (variables or [])}
    try:
        return parse_expr(s, local_dict=local, global_dict=dict(_NAMES), transformations=_TRANSFORMS)
    except Exception as exc:  # noqa: BLE001 - any parse failure is a user error
        raise ParseError(str(exc)) from exc


def compute(expression: str) -> Any:
    """Evaluates a trusted-but-restricted SymPy expression (used for content verification)."""
    _check_input(expression.replace("lambda", "").replace(":", "").replace("[", "").replace("]", ""))
    x, y = sp.symbols("x y")
    names = dict(_NAMES)
    names.update({"x": x, "y": y, "__builtins__": {}})
    return eval(expression, names, {})  # noqa: S307 - restricted namespace, internal content only


def parse_value(s: str) -> Any:
    """Parses an expected answer such as "5", "-2.5" or "3/4"."""
    s = s.strip()
    if "/" in s:
        num, den = s.split("/", 1)
        return sp.Rational(int(num), int(den))
    return compute(s)


def to_number(v: Any) -> float:
    return float(sp.N(sp.nsimplify(v) if not isinstance(v, (int, float)) else v))


def numbers_equal(a: float, b: float, tol: float) -> bool:
    return abs(a - b) <= tol


def check_answer(check: dict[str, Any], response: str) -> dict[str, Any]:
    kind = check.get("kind")
    if kind == "choice":
        return {"correct": response.strip().upper() == str(check["value"]).upper()}
    if kind == "numeric":
        try:
            v = to_number(parse_student(response))
        except (ParseError, TypeError, ValueError):
            return {"correct": False, "invalid": True}
        tol = float(check.get("tolerance", 1e-6))
        return {"correct": numbers_equal(v, float(check["value"]), tol), "value": v}
    if kind == "expression":
        variables = list(check.get("variables") or [])
        try:
            student = parse_student(response, variables)
            expected = parse_student(str(check["value"]), variables)
        except ParseError:
            return {"correct": False, "invalid": True}
        try:
            diff = sp.simplify(sp.expand(student - expected))
            return {"correct": bool(diff == 0), "normalized": str(sp.expand(student))}
        except Exception:  # noqa: BLE001
            return {"correct": False, "invalid": True}
    return {"correct": False, "invalid": True}
