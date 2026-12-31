"""Exercise the data-quality lesson's actual Python examples."""
import pathlib
import re


source = pathlib.Path("content/data-engineering/data-quality.tsx").read_text()


def example(label):
    match = re.search(
        r'<CodeBox label="' + re.escape(label) + r'">\{`(.*?)`\}</CodeBox>',
        source,
        re.DOTALL,
    )
    if not match:
        raise AssertionError(f"Missing example: {label}")
    namespace = {}
    exec(compile(match.group(1), label, "exec"), namespace)
    return namespace


def rejects(action):
    try:
        action()
    except ValueError:
        return
    raise AssertionError("Invalid input was accepted")


anomaly = example("detect_metric_anomaly() — flagging values far from the historical mean")[
    "detect_metric_anomaly"
]
assert anomaly("rows", 10, [10] * 7)["status"] == "OK"
assert anomaly("rows", 11, [10] * 7)["status"] == "ANOMALY"
assert anomaly("rows", 10, [10] * 6)["status"] == "insufficient_history"
for value, history, threshold in [
    (float("nan"), [1] * 7, 3),
    (1, [float("inf")] * 7, 3),
    (1, [1] * 7, float("nan")),
    (1, [1] * 7, 0),
]:
    rejects(lambda: anomaly("rows", value, history, threshold))

breaking = example("is_breaking_change() — policy-aware contract compatibility review")[
    "is_breaking_change"
]


def schema(**field):
    return {"schema": {"fields": [{"name": "status", "type": "text", **field}]}}


unrestricted = schema()
one = schema(allowed_values=["a"])
two = schema(allowed_values=["a", "b"])
assert breaking(unrestricted, one)
assert breaking(one, unrestricted)
assert not breaking(one, unrestricted, "extensible")
assert breaking(one, two)
assert not breaking(one, two, "extensible")
assert breaking(two, one, "extensible")

decision = example("Python — derive one decision from check outcomes")
outcome, publish = decision["CheckOutcome"], decision["publication_decision"]
required = {"freshness"}
assert publish([outcome("freshness", "error", "pass")], required) == "published"
assert publish([outcome("freshness", "error", "fail")], required) == "held"
assert publish([outcome("freshness", "error", "fail")], required, "approval") == "partial"
assert publish([outcome("freshness", "warn", "runtime_error")], required, "approval") == "held"
for outcomes, expected in [
    ([], required),
    ([outcome("freshness", "error", "pass")] * 2, required),
    ([outcome("freshness", "error", "unknown")], required),
    ([outcome("freshness", "error", "warn")], required),
    ([outcome("freshness", "unknown", "pass")], required),
    ([outcome("freshness", "error", "pass")], set()),
]:
    rejects(lambda: publish(outcomes, expected))

print("Data quality examples: anomaly, compatibility and publication edge cases passed")
