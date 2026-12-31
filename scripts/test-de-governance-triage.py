"""Check the lesson's illustrative PII triage on local synthetic examples."""
import pathlib
import re


source = pathlib.Path("content/data-engineering/data-governance.tsx").read_text()
match = re.search(
    r'<CodeBox label="Regex-based triage — a match is a signal, not a verdict">'
    r'\{`(.*?)`\}</CodeBox>',
    source,
    re.DOTALL,
)
if not match:
    raise AssertionError("PII triage example not found")
namespace = {}
exec(compile(match.group(1).replace("\\\\", "\\"), "pii-triage", "exec"), namespace)
detect = namespace["detect_pii_in_column"]
assert detect(["learner@example.com"], "contact").pii_type == "email"
assert detect(["learner@example.c|"], "contact").pii_type == "no_pattern_match_needs_review"
assert detect([], "contact").pii_type == "no_pattern_match_needs_review"
print("Governance triage: valid, malformed and empty synthetic samples passed")
