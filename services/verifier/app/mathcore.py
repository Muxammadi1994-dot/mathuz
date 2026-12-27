"""Deterministic math checking with SymPy.

All parsing goes through a restricted SymPy namespace; inputs are length- and
character-limited, and the Python code that is finally evaluated is first checked
by an AST whitelist (_Guard) that also rejects inputs that would make SymPy run for
a very long time (power towers, huge exponents/numbers, oversized expressions).
The service is internal (called only by the web server); main.py additionally runs
every evaluation in a worker process with a hard timeout.
"""

from __future__ import annotations

import ast
import math
import re
from fractions import Fraction
from typing import Any

import sympy as sp
from sympy.parsing.sympy_parser import (
    convert_xor,
    eval_expr,
    implicit_multiplication_application,
    standard_transformations,
    stringify_expr,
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


# --- Static complexity guard -------------------------------------------------------------------

MAX_NUMBER_DIGITS = 30  # longest numeric literal
MAX_EXPONENT = 1000  # student answers: |exponent| of a power
MAX_EXPONENT_CONTENT = 5000  # template `verify` expressions (e.g. "(lambda v: v - 7*floor(v/7))(Integer(5)**1669)")
MAX_RESULT_DIGITS = 10_000  # estimated size of a constant power
MAX_NODES = 600

_BIN_OPS = (ast.Add, ast.Sub, ast.Mult, ast.Div, ast.FloorDiv, ast.Mod, ast.Pow)
_UNARY_OPS = (ast.USub, ast.UAdd, ast.Not)
_CMP_OPS = (ast.Eq, ast.NotEq, ast.Lt, ast.LtE, ast.Gt, ast.GtE, ast.In, ast.NotIn)
_BASE_NODES = (
    ast.Expression,
    ast.BinOp,
    ast.UnaryOp,
    ast.BoolOp,
    ast.And,
    ast.Or,
    ast.Compare,
    ast.Call,
    ast.keyword,
    ast.Name,
    ast.Load,
    ast.Constant,
    ast.Tuple,
    ast.List,
    ast.Subscript,
    ast.Slice,
    *_BIN_OPS,
    *_UNARY_OPS,
    *_CMP_OPS,
)
# Content verify expressions also use small lambdas, list comprehensions and a few SymPy methods.
_CONTENT_NODES = (ast.Lambda, ast.arguments, ast.arg, ast.IfExp, ast.ListComp, ast.comprehension, ast.Store, ast.Starred)
_SAFE_ATTRS = frozenset(
    "subs diff integrate count coeff coeffs all_coeffs p q n func is_real is_integer is_rational is_positive "
    "is_negative is_zero is_number expand factor simplify evalf free_symbols lcm gcd count_roots as_poly degree "
    "lhs rhs args numerator denominator as_numer_denom".split()
)
_NUMERIC_CALLS = frozenset({"Integer", "Rational", "S", "Float"})


def _log10(v: Fraction) -> float:
    """log10(|v|) that works for numbers far beyond float range."""
    return math.log10(abs(v.numerator)) - math.log10(v.denominator)


def _is_pow(node: ast.AST) -> bool:
    return isinstance(node, ast.BinOp) and isinstance(node.op, ast.Pow)


class _Guard:
    """Validates a Python expression AST before it is evaluated against the SymPy namespace."""

    def __init__(self, max_exponent: int, content: bool) -> None:
        self.max_exponent = max_exponent
        self.allowed = _BASE_NODES + (_CONTENT_NODES if content else ())
        self.attributes = content

    def check(self, code: str) -> None:
        try:
            tree = ast.parse(code, mode="eval")
        except (SyntaxError, ValueError, RecursionError) as exc:
            raise ParseError("syntax error") from exc
        nodes = list(ast.walk(tree))
        if len(nodes) > MAX_NODES:
            raise ParseError("expression too large")
        for node in nodes:
            if isinstance(node, ast.Attribute):
                if not self.attributes or node.attr not in _SAFE_ATTRS:
                    raise ParseError("attribute not allowed")
                continue
            if not isinstance(node, self.allowed):
                raise ParseError(f"{type(node).__name__} not allowed")
            if isinstance(node, ast.Constant):
                self._check_constant(node.value)
            elif isinstance(node, ast.BinOp):
                if isinstance(node.op, ast.Mult):
                    self._check_repeat(node)
                if _is_pow(node):
                    self._check_pow(node)

    @staticmethod
    def _check_constant(value: Any) -> None:
        if isinstance(value, bool) or value is None:
            return
        if isinstance(value, int):
            if value and math.log10(abs(value)) >= MAX_NUMBER_DIGITS:
                raise ParseError("number too long")
            return
        if isinstance(value, float):
            return
        if isinstance(value, str):
            digits = re.sub(r"[eE][-+]?\d+$", "", value)
            if len(re.sub(r"\D", "", digits)) > MAX_NUMBER_DIGITS or "__" in value:
                raise ParseError("number too long")
            exp = re.search(r"[eE]([-+]?\d+)$", value)
            if exp and abs(int(exp.group(1))) > MAX_RESULT_DIGITS:
                raise ParseError("number too large")
            return
        raise ParseError("constant not allowed")

    def _check_repeat(self, node: ast.BinOp) -> None:
        """`[0]*6` is fine, `[x]*10**8` (or "a"*10**9) is a memory bomb."""
        for seq, other in ((node.left, node.right), (node.right, node.left)):
            if isinstance(seq, ast.List | ast.Tuple | ast.ListComp) or (isinstance(seq, ast.Constant) and isinstance(seq.value, str)):
                n = self._fold(other)
                if n is None or abs(n) > MAX_EXPONENT:
                    raise ParseError("sequence repetition not allowed")

    def _check_pow(self, node: ast.BinOp) -> None:
        if any(_is_pow(n) for n in ast.walk(node.right)):
            raise ParseError("nested powers not allowed")
        exp = self._fold(node.right)
        if exp is None:
            # Non-constant exponent (symbol, call, ...): its numbers must still be small.
            for n in ast.walk(node.right):
                if isinstance(n, ast.Constant) and isinstance(n.value, int | float) and abs(n.value) > self.max_exponent:
                    raise ParseError("exponent too large")
            return
        if abs(exp) > self.max_exponent:
            raise ParseError("exponent too large")
        base = self._fold(node.left)
        if base is not None and abs(base) > 1 and abs(exp) * _log10(base) > MAX_RESULT_DIGITS:
            raise ParseError("power too large")

    def _fold(self, node: ast.AST) -> Fraction | None:
        """Exact value of a purely numeric sub-expression, or None when it is not one (bounded work)."""
        if isinstance(node, ast.Constant):
            if isinstance(node.value, bool) or not isinstance(node.value, int | float | str):
                return None
            try:
                return Fraction(node.value)
            except (ValueError, OverflowError):
                return None
        if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub | ast.UAdd):
            v = self._fold(node.operand)
            return None if v is None else (-v if isinstance(node.op, ast.USub) else v)
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id in _NUMERIC_CALLS and not node.keywords:
            vals = [self._fold(a) for a in node.args]
            if not vals or any(v is None for v in vals):
                return None
            if len(vals) == 1:
                return vals[0]
            if len(vals) == 2 and node.func.id == "Rational" and vals[1] != 0:
                return vals[0] / vals[1]
            return None
        if isinstance(node, ast.BinOp):
            a, b = self._fold(node.left), self._fold(node.right)
            if a is None or b is None:
                return None
            try:
                if isinstance(node.op, ast.Add):
                    return a + b
                if isinstance(node.op, ast.Sub):
                    return a - b
                if isinstance(node.op, ast.Mult):
                    return a * b
                if isinstance(node.op, ast.Div):
                    return a / b
                if isinstance(node.op, ast.FloorDiv):
                    return Fraction(a // b)
                if isinstance(node.op, ast.Mod):
                    return a % b
                if isinstance(node.op, ast.Pow):
                    if b.denominator != 1 or abs(b) > self.max_exponent:
                        return None
                    if abs(a) > 1 and abs(b) * _log10(a) > MAX_RESULT_DIGITS:
                        return None
                    return a**b
            except (ZeroDivisionError, OverflowError, ValueError):
                return None
        return None


_STUDENT_GUARD = _Guard(MAX_EXPONENT, content=False)
_CONTENT_GUARD = _Guard(MAX_EXPONENT_CONTENT, content=True)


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
    local = {name: sp.Symbol(name) for name in (variables or []) if name.isidentifier() and "__" not in name}
    names = dict(_NAMES)
    names["__builtins__"] = {}
    try:
        code = stringify_expr(s, local, names, _TRANSFORMS)
    except Exception as exc:  # noqa: BLE001 - any parse failure is a user error
        raise ParseError(str(exc)) from exc
    _STUDENT_GUARD.check(code)
    try:
        return eval_expr(code, local, names)
    except Exception as exc:  # noqa: BLE001
        raise ParseError(str(exc)) from exc


def compute(expression: str) -> Any:
    """Evaluates a trusted-but-restricted SymPy expression (used for content verification)."""
    _check_input(expression.replace("lambda", "").replace(":", "").replace("[", "").replace("]", ""))
    _CONTENT_GUARD.check(expression)
    x, y = sp.symbols("x y")
    names = dict(_NAMES)
    names.update({"x": x, "y": y, "__builtins__": {}})
    # Only whitelisted syntax (no dunders, imports, arbitrary attributes or builtins) reaches eval.
    return eval(compile(expression, "<verify>", "eval"), names, {})  # noqa: S307


def parse_value(s: str) -> Any:
    """Parses an expected answer such as "5", "-2.5", "3/4" or "sqrt(3)/8"."""
    s = s.strip()
    if m := re.fullmatch(r"([+-]?\d+)\s*/\s*(\d+)", s):
        return sp.Rational(int(m[1]), int(m[2]))
    return compute(s)


def to_number(v: Any) -> float:
    return float(sp.N(sp.nsimplify(v) if not isinstance(v, int | float) else v))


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


def verify_expression(expression: str, expected: str, tolerance: float) -> dict[str, Any]:
    """Body of POST /verify: re-computes `expression` and compares it with `expected`."""
    try:
        computed = to_number(compute(expression))
        expected_value = to_number(parse_value(expected))
    except (ParseError, SyntaxError, TypeError, ValueError, ZeroDivisionError, NameError, AttributeError, IndexError) as exc:
        raise ParseError(f"cannot evaluate: {exc}") from exc
    return {"match": abs(computed - expected_value) <= max(tolerance, 1e-9), "computed": computed, "expected": expected_value}
