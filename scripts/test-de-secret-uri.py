"""Exercise the lesson's connection URI with a local synthetic secret."""
import json
import os
import pathlib
import re
import sys
import types
from urllib.parse import parse_qs, unquote, urlsplit


source = pathlib.Path("content/data-engineering/security-compliance.tsx").read_text()
match = re.search(
    r'<CodeBlock lang="python" code=\{`(# Fetching secrets from AWS Secrets Manager.*?)`\} />',
    source,
    re.DOTALL,
)
if not match:
    raise AssertionError("Secrets Manager example not found")
secret = {
    "username": "u@sample",
    "password": "p:/?#@% word",
    "host": "db.example.test",
    "port": 5432,
    "dbname": "test/db",
}
client = types.SimpleNamespace(
    get_secret_value=lambda **_: {"SecretString": json.dumps(secret)}
)
sys.modules["boto3"] = types.SimpleNamespace(client=lambda *args, **kwargs: client)
os.environ["DB_CA_CERT"] = "/test/ca bundle.pem"
namespace = {}
exec(compile(match.group(1), "secret-uri-example", "exec"), namespace)
parts = urlsplit(namespace["connection_string"])
assert unquote(parts.username) == secret["username"]
assert unquote(parts.password) == secret["password"]
assert unquote(parts.path[1:]) == secret["dbname"]
assert parts.hostname == secret["host"]
assert parse_qs(parts.query) == {
    "sslmode": ["verify-full"],
    "sslrootcert": ["/test/ca bundle.pem"],
}
print("Secret URI: reserved characters and server verification settings passed")
