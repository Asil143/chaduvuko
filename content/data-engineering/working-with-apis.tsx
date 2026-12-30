import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Working with APIs — REST, Auth, Pagination, Rate Limits — Data Engineering | Chaduvuko',
  description:
    'How APIs work under the hood, every authentication pattern a data engineer encounters, all three pagination styles, rate limit handling, webhooks vs polling, and building reliable API ingestion pipelines.',
}

const SectionTag = ({ text }: { text: string }) => (
  <div style={{
    fontSize: 10, fontWeight: 700, letterSpacing: '.14em',
    textTransform: 'uppercase', color: 'var(--muted)',
    fontFamily: 'var(--font-mono)', marginBottom: 10,
  }}>{text}</div>
)

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{
    fontSize: 'clamp(20px, 2.5vw, 28px)', fontWeight: 900,
    letterSpacing: '-1px', color: 'var(--text)', marginBottom: 18,
    fontFamily: 'var(--font-display)', lineHeight: 1.2,
  }}>{children}</h2>
)

const SubTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{
    fontSize: 'clamp(16px, 1.8vw, 20px)', fontWeight: 700,
    letterSpacing: '-0.3px', color: 'var(--text)', marginBottom: 12,
    fontFamily: 'var(--font-display)',
  }}>{children}</h3>
)

const SubSubTitle = ({ children }: { children: React.ReactNode }) => (
  <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>{children}</h4>
)

const Para = ({ children }: { children: React.ReactNode }) => (
  <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.9, marginBottom: 20 }}>{children}</p>
)

const CodeBox = ({ children, label }: { children: string; label?: string }) => (
  <div style={{ marginBottom: 16 }}>
    {label && (
      <div style={{
        fontSize: 11, fontWeight: 700, color: 'var(--muted)',
        letterSpacing: '.1em', textTransform: 'uppercase',
        marginBottom: 6, fontFamily: 'var(--font-mono)',
      }}>{label}</div>
    )}
    <pre style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '18px 22px', overflowX: 'auto',
      fontSize: 13, lineHeight: 1.9, color: 'var(--text)',
      fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap',
    }}>
      <code>{children}</code>
    </pre>
  </div>
)

// A visually distinct block for a realistic API response / terminal output —
// separated from the request itself so "thing you send" and "thing you get
// back" are never commingled inside one code-commented wall of text.
const Output = ({ children, label }: { children: string; label?: string }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{
      fontSize: 10, fontWeight: 700, color: 'var(--muted)',
      letterSpacing: '.1em', textTransform: 'uppercase',
      marginBottom: 6, fontFamily: 'var(--font-mono)',
      display: 'flex', alignItems: 'center', gap: 6,
    }}>
      <span style={{ opacity: 0.6 }}>▸</span> {label ?? 'response'}
    </div>
    <pre style={{
      background: 'transparent', border: '1px dashed var(--border)',
      borderRadius: 10, padding: '14px 22px', overflowX: 'auto',
      fontSize: 13, lineHeight: 1.8, color: 'var(--muted)',
      fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap',
    }}>
      <code>{children}</code>
    </pre>
  </div>
)

const Divider = () => (
  <div style={{ borderTop: '1px solid var(--border)', margin: '52px 0' }} />
)

const HighlightBox = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 12, padding: '24px 28px', marginBottom: 24,
  }}>
    {children}
  </div>
)

const TryThis = ({ children }: { children: React.ReactNode }) => (
  <div style={{
    background: 'rgba(123,97,255,0.06)', border: '1px solid rgba(123,97,255,0.25)',
    borderRadius: 10, padding: '16px 20px', marginBottom: 24,
    display: 'flex', gap: 12, alignItems: 'flex-start',
  }}>
    <span style={{ fontSize: 16, flexShrink: 0, lineHeight: 1.5 }}>⌨️</span>
    <div>
      <div style={{
        fontSize: 10, fontWeight: 700, color: 'var(--accent2)',
        letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 6,
        fontFamily: 'var(--font-mono)',
      }}>Try this yourself</div>
      <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.75 }}>{children}</div>
    </div>
  </div>
)

interface TableRow { [key: string]: string }
interface CompareTableProps {
  headers: { label: string; color?: string }[]
  rows: TableRow[]
  keys: string[]
}

const CompareTable = ({ headers, rows, keys }: CompareTableProps) => (
  <div style={{ overflowX: 'auto', marginBottom: 28 }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.6 }}>
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th key={h.label} style={{
              padding: '10px 16px', textAlign: 'left',
              fontSize: i === 0 ? 10 : 11, fontWeight: 700,
              letterSpacing: i === 0 ? '.12em' : '.06em',
              textTransform: 'uppercase',
              color: h.color ?? 'var(--muted)',
              fontFamily: 'var(--font-mono)',
              borderBottom: h.color ? `2px solid ${h.color}` : '1px solid var(--border)',
              background: h.color ? `${h.color}08` : 'var(--bg2)',
              minWidth: i === 0 ? 130 : 160,
            }}>{h.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} style={{ background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg2)' }}>
            {keys.map((k, ki) => (
              <td key={k} style={{
                padding: '10px 16px',
                color: ki === 0 ? 'var(--muted)' : 'var(--text)',
                fontSize: ki === 0 ? 11 : 13,
                fontFamily: ki === 0 ? 'var(--font-mono)' : 'inherit',
                fontWeight: ki === 0 ? 700 : 400,
                textTransform: ki === 0 ? 'uppercase' : 'none',
                letterSpacing: ki === 0 ? '.06em' : 'normal',
                borderBottom: '1px solid var(--border)',
                borderLeft: ki > 0 && headers[ki]?.color
                  ? `2px solid ${headers[ki].color}40`
                  : ki > 0 ? '1px solid var(--border)' : 'none',
                verticalAlign: 'top',
              }}>{row[k]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

const inlineCode = { fontFamily: 'var(--font-mono)', fontSize: 13 } as const

export default function WorkingWithAPIsModule() {
  return (
    <LearnLayout
      title="Working with APIs — REST, Auth, Pagination, Rate Limits"
      description="How APIs work, common authentication and pagination patterns, rate limits, and webhooks vs polling — connected through an illustrative payment-ingestion pipeline."
      section="Data Engineering — Lesson 18"
      readTime="75 min"
    >

      {/* ── Part 01 — Why APIs Matter ────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — APIs Are Everywhere in Data Engineering" />
        <SectionTitle>Why Every Data Engineer Must Be Fluent with APIs</SectionTitle>

        <Para>
          A data engineer who cannot work confidently with APIs is blocked from
          half the data sources they will encounter. Payment processors, CRM
          systems, marketing platforms, logistics partners — none of them hand
          you a database connection string. They hand you an API key and a
          documentation URL.
        </Para>

        <Para>
          This lesson is built around one illustrative, ongoing example: FreshCart needs
          a pipeline that pulls transaction data from its payment gateway into
          the warehouse. Every technique below — auth, pagination, rate limits,
          webhooks — is a piece of that one pipeline, built up incrementally, not
          a disconnected reference for eight unrelated topics. Near the end, the
          Real World section applies the exact same process to onboarding a
          second, completely different vendor, so you see the pattern generalise.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            Seven areas this lesson covers
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {[
              { num: '01', name: 'HTTP and REST fundamentals', desc: 'Methods, status codes, headers, request/response anatomy.' },
              { num: '02', name: 'Authentication patterns', desc: 'API keys, Bearer tokens, OAuth 2.0, HMAC, JWT — each in depth.' },
              { num: '03', name: 'Pagination', desc: 'Offset, cursor, and next-URL — trade-offs and real implementations.' },
              { num: '04', name: 'Rate limiting', desc: 'Detecting limits, backoff strategies, proactive throttling.' },
              { num: '05', name: 'Webhooks vs polling', desc: 'When to use each, security verification, reliability patterns.' },
              { num: '06', name: 'Schema challenges', desc: 'Handling breaking changes, versioning, optional fields safely.' },
              { num: '07', name: 'Production pipeline design', desc: 'Idempotency, checkpointing, error classification, DLQs.' },
            ].map((item) => (
              <div key={item.num} style={{
                background: 'var(--bg2)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '12px 14px',
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 700, color: 'var(--accent)',
                  fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                  textTransform: 'uppercase', marginBottom: 4,
                }}>{item.num} — {item.name}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </HighlightBox>
      </section>

      <Divider />

      {/* ── Part 02 — HTTP and REST Fundamentals ─────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — HTTP and REST Fundamentals" />
        <SectionTitle>HTTP and REST — What Actually Happens When You Call an API</SectionTitle>

        <Para>
          The REST API calls in this lesson use HTTP. Understanding their anatomy — method,
          headers, status code, body — lets you diagnose problems instantly and
          write code that handles every response correctly, instead of only the
          happy path.
        </Para>

        <SubSubTitle>What your code actually sends</SubSubTitle>

        <CodeBox label="An illustrative request to the FreshCart payment gateway">{`GET /v1/payments?from=1710633000&to=1710719400&count=100 HTTP/1.1
Host: api.payment-gateway.example.com
Authorization: Bearer sk_live_xxxxxxxxxxxx
Accept: application/json
User-Agent: FreshCart-Pipeline/1.0`}</CodeBox>

        <Para>
          Five pieces make up every request: the <strong>method</strong> (GET —
          read without side effects), the <strong>path</strong> (the resource
          being accessed), the <strong>query string</strong> (filter and
          pagination parameters), and <strong>headers</strong> (metadata about the
          request). Some requests also have a body; this GET example does not.
        </Para>

        <SubSubTitle>What comes back</SubSubTitle>

        <Output label="response">{`HTTP/1.1 200 OK
Content-Type: application/json
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 847
X-RateLimit-Reset: 1710720000

{
  "count": 100,
  "items": [ ... ],
  "cursor": "eyJpZCI6InBheV94eHh4In0="
}`}</Output>

        <Para>
          The status line tells you at a glance whether the request succeeded;
          the rate-limit headers (Part 05) and the <code style={inlineCode}>cursor</code>{' '}
          field (Part 04) are both things this lesson comes back to build real
          logic around — they are not just decorative metadata.
        </Para>

        <SubSubTitle>HTTP methods — what each one means</SubSubTitle>

        <CompareTable
          headers={[
            { label: 'Method' },
            { label: 'Meaning', color: '#00e676' },
            { label: 'Has body?', color: '#7b61ff' },
            { label: 'Idempotent?', color: '#f97316' },
          ]}
          keys={['method', 'meaning', 'body', 'idempotent']}
          rows={[
            { method: 'GET', meaning: 'Retrieve a representation; safe by HTTP semantics', body: 'Normally no', idempotent: 'Yes — responses may differ over time' },
            { method: 'POST', meaning: 'Submit data or request processing', body: 'Common', idempotent: 'Not guaranteed; check the API contract' },
            { method: 'PUT', meaning: 'Replace a resource representation', body: 'Common', idempotent: 'Yes — intended effect of repeats is the same' },
            { method: 'PATCH', meaning: 'Apply partial modifications', body: 'Common', idempotent: 'Depends on the patch and API' },
            { method: 'DELETE', meaning: 'Request resource removal', body: 'Uncommon', idempotent: 'Yes — repeat responses may differ' },
          ]}
        />

        <SubSubTitle>Status codes and what your pipeline should do with each</SubSubTitle>

        <CompareTable
          headers={[
            { label: 'Code' },
            { label: 'Meaning', color: '#00e676' },
            { label: 'Pipeline action', color: '#ff4757' },
          ]}
          keys={['code', 'meaning', 'action']}
          rows={[
            { code: '200 / 201', meaning: 'Success; body depends on the endpoint', action: 'Validate and process the response' },
            { code: '202 Accepted', meaning: 'Request accepted, processing not complete', action: 'Follow the documented status mechanism' },
            { code: '400 Bad Request', meaning: 'Request rejected as invalid', action: 'Investigate the cause; do not blindly retry' },
            { code: '401 Unauthorized', meaning: 'Credentials missing, invalid or expired', action: 'Refresh if supported; otherwise alert' },
            { code: '404 Not Found', meaning: 'Resource not found or not disclosed', action: 'Investigate the endpoint, access and source contract' },
            { code: '429 Too Many Requests', meaning: 'Rate limit exceeded', action: 'Back off and retry (Part 05)' },
            { code: '5xx', meaning: "Server error", action: 'Retry documented transient errors only when safe' },
          ]}
        />

        <Callout type="tip">
          Retry decisions depend on the method, provider contract and error.
          For example, 429 can require a delay and 401 may require a token
          refresh. Some 5xx and network failures are transient, but retries
          must be bounded; do not blindly repeat non-idempotent operations.
        </Callout>

        <SubSubTitle>REST vs GraphQL vs gRPC</SubSubTitle>

        <Para>
          Most vendor APIs a data engineer ingests from are REST. Recognising the
          other two prevents confusion when a documentation page doesn't look
          like standard REST at all.
        </Para>

        <CompareTable
          headers={[
            { label: 'Aspect' },
            { label: 'REST', color: '#00e676' },
            { label: 'GraphQL', color: '#7b61ff' },
            { label: 'gRPC', color: '#f97316' },
          ]}
          keys={['aspect', 'rest', 'graphql', 'grpc']}
          rows={[
            { aspect: 'Request shape', rest: 'HTTP GET/POST per resource', graphql: 'One POST endpoint, query in the body', grpc: 'Binary Protobuf over HTTP/2' },
            { aspect: 'Over-fetching', rest: 'Common — returns all fields', graphql: 'None — you specify exact fields', grpc: 'None — schema defines exact fields' },
            { aspect: 'Common examples', rest: 'Stripe, Salesforce, GitHub REST', graphql: 'Shopify Admin, GitHub GraphQL v4', grpc: 'Google Cloud APIs' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 03 — Authentication ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Authentication Patterns" />
        <SectionTitle>Authentication — Every Pattern a Data Engineer Encounters</SectionTitle>

        <Para>
          Any API that is not fully public requires proof your code is allowed
          to access it. Four patterns cover almost everything you'll meet in
          practice — recognising which one an API uses on sight is most of the
          battle.
        </Para>

        <SubSubTitle>Pattern 1 — API Key</SubSubTitle>

        <Para>
          The simplest pattern: a static string, sent with every request.
        </Para>

        <CodeBox label="Command — the standard way, an Authorization header">{`import os, requests

API_KEY = os.environ['GATEWAY_API_KEY']   # never hardcode

response = requests.get(
    'https://api.payment-gateway.example.com/v1/payments',
    headers={'Authorization': f'Bearer {API_KEY}'},
    timeout=30,
)
response.raise_for_status()`}</CodeBox>

        <Para>
          Some APIs use their own header name instead of the standard{' '}
          <code style={inlineCode}>Authorization</code>, and a rarer, less secure
          option puts the key directly in the URL:
        </Para>

        <CodeBox label="Command — two other forms you'll still encounter">{`# A custom header (check the vendor's docs for the exact name):
requests.get(url, headers={'X-API-Key': API_KEY})

# Query parameter — avoid when you have a choice: keys end up in
# server access logs and browser history, not just request headers:
requests.get(url, params={'api_key': API_KEY})`}</CodeBox>

        <Callout type="warning">
          Six habits worth building permanently around any API key: never
          hardcode it (always read from environment variables), never commit it
          (keep <code style={inlineCode}>.env</code> in{' '}
          <code style={inlineCode}>.gitignore</code>), use different keys per
          environment, rotate periodically, restrict the key's permissions to
          only what the pipeline actually needs (read-only where possible), and
          watch the provider's usage dashboard for anything unexpected.
        </Callout>

        <SubSubTitle>Pattern 2 — OAuth 2.0</SubSubTitle>

        <Para>
          OAuth 2.0 is the standard for delegated authorisation — your pipeline
          gets scoped access under the provider's policy. Tokens can expire or
          be revoked; client credentials and refresh tokens remain sensitive.
          Providers such as Salesforce, Google Analytics and HubSpot
          offer OAuth-based access. <strong>Client Credentials</strong> is a
          server-to-server grant when the provider supports it; other resources
          can require user consent or another provider-specific flow.
        </Para>

        <CodeBox label="Step 1 — request a token">{`import requests, time

def fetch_token(token_url, client_id, client_secret, scope=''):
    response = requests.post(
        token_url,
        data={
            'grant_type': 'client_credentials',
            'client_id': client_id,
            'client_secret': client_secret,
            'scope': scope,
        },
        timeout=30,
    )
    response.raise_for_status()
    return response.json()`}</CodeBox>

        <Output label="response">{`{
  "access_token": "eyJhbGciOiJSUzI1NiIs...",
  "expires_in": 3600,
  "token_type": "Bearer"
}`}</Output>

        <Para>
          <code style={inlineCode}>expires_in</code> is seconds until the token
          goes stale — 3600 here, one hour. Requesting a fresh token on every
          single API call would work, but wastes a full network round trip each
          time. A small manager class caches the token and only refreshes it
          once it's actually close to expiring:
        </Para>

        <CodeBox label="Step 2 — cache the token, refresh only when needed">{`class OAuth2ClientCredentials:
    def __init__(self, token_url, client_id, client_secret, scope=''):
        self.token_url, self.client_id = token_url, client_id
        self.client_secret, self.scope = client_secret, scope
        self._token = None
        self._expires_at = 0

    def get_token(self):
        if self._token and time.time() < self._expires_at - 60:
            return self._token          # cached, with a 60s safety buffer

        data = fetch_token(self.token_url, self.client_id, self.client_secret, self.scope)
        self._token = data['access_token']
        expires_in = data.get('expires_in')
        # If expiry is not provided, do not assume a token lifetime.
        self._expires_at = time.time() + float(expires_in) if expires_in is not None else 0
        return self._token

    def auth_header(self):
        return {'Authorization': f'Bearer {self.get_token()}'}`}</CodeBox>

        <Para>
          The 60-second buffer matters: without it, a token could expire
          mid-request — between the check and the API actually receiving it —
          causing an intermittent 401 that's hard to reproduce.
        </Para>

        <Para>
          The other OAuth variant, <strong>Authorization Code</strong>, is for
          accessing a specific <em>user's</em> data and needs a browser in the
          loop once: the user logs in and approves access, your app receives a
          code, and exchanges it for an access token and, when supported, a{' '}
          <strong>refresh token</strong>. Refresh tokens can expire, be rotated
          or revoked, requiring secure replacement or renewed consent.
        </Para>

        <CodeBox label="Refreshing an access token from a stored refresh token">{`def refresh_access_token(refresh_token, client_id, client_secret):
    response = requests.post(
        'https://auth.salesforce.com/services/oauth2/token',
        data={
            'grant_type': 'refresh_token',
            'refresh_token': refresh_token,
            'client_id': client_id,
            'client_secret': client_secret,
        },
        timeout=30,
    )
    response.raise_for_status()
    return response.json()   # a new access_token (sometimes a new refresh_token too)`}</CodeBox>

        <SubSubTitle>Pattern 3 — HMAC Signature</SubSubTitle>

        <Para>
          Some providers authenticate requests or webhooks using an HMAC based
          on a shared secret. The exact signed bytes, headers, timestamp rules
          and encoding are provider-specific; the examples below are a simple
          teaching protocol, not AWS SigV4 or a particular provider's format.
        </Para>

        <CodeBox label="Signing an outgoing request">{`import hmac, hashlib, time

def sign_request(method, path, body, secret):
    timestamp = str(int(time.time()))
    string_to_sign = f'{timestamp}\\n{method.upper()}\\n{path}\\n{body}'

    signature = hmac.new(
        secret.encode('utf-8'), string_to_sign.encode('utf-8'), hashlib.sha256,
    ).hexdigest()

    return {'X-Timestamp': timestamp, 'X-Signature': signature}`}</CodeBox>

        <Para>
          Verifying an <em>incoming</em> signature (what you do inside a webhook
          handler) uses the same math in reverse:
        </Para>

        <CodeBox label="Verifying an incoming webhook signature">{`def verify_webhook_signature(payload_body: bytes, signature_header: str, secret: str) -> bool:
    expected = hmac.new(secret.encode('utf-8'), payload_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature_header)`}</CodeBox>

        <Callout type="warning">
          Use the provider's maintained verification library and exact protocol,
          including raw bytes and timestamp/replay rules. For this illustrative
          format, <code style={inlineCode}>hmac.compare_digest</code> is the
          appropriate comparison helper. Do not treat this example as a drop-in
          implementation for a real provider.
        </Callout>

        <SubSubTitle>Pattern 4 — JWT (JSON Web Tokens)</SubSubTitle>

        <Para>
          A JWT is a self-contained token — three base64 pieces joined by dots
          (<code style={inlineCode}>header.payload.signature</code>) that encode
          claims such as user ID and expiry. Decoding is not validation: use a
          maintained library to verify the signature, allowed algorithms,
          issuer, audience and expiry according to the provider's contract.
        </Para>

        <CodeBox label="Reading the expiry claim out of a JWT, without verifying its signature">{`import base64, json, time

def decode_jwt_payload(token):
    parts = token.split('.')
    payload_b64 = parts[1] + '=' * (-len(parts[1]) % 4)   # restore base64url padding
    return json.loads(base64.urlsafe_b64decode(payload_b64))

def is_jwt_expired(token, buffer_seconds=60):
    exp = decode_jwt_payload(token).get('exp')
    if type(exp) not in (int, float):
        raise ValueError('unverified token has no numeric exp claim')
    return time.time() > (exp - buffer_seconds)`}</CodeBox>

        <TryThis>
          Use a locally generated, non-sensitive example JWT with{' '}
          <code style={inlineCode}>decode_jwt_payload</code> above and print the
          result. Seeing the claims come out as a plain dict — no library, no
          server call — demonstrates encoding, not trustworthy claims. Never
          upload real access tokens to a third-party decoder.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — Pagination ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Pagination" />
        <SectionTitle>Pagination — Three Styles, and Which One to Actually Use</SectionTitle>

        <Para>
          APIs often paginate large responses. Offset, cursor, and next-URL
          styles have different failure modes; follow the particular provider's
          contract, including ordering, page size and termination conditions.
        </Para>

        <SubSubTitle>Style 1 — Offset/limit</SubSubTitle>

        <CodeBox label="Command — page by position">{`# ?page=3&limit=100  ==  SELECT * FROM payments LIMIT 100 OFFSET 200`}</CodeBox>

        <Para>
          Simple to reason about, and it's the only style that lets you jump
          straight to "page 50 of 100." It has two real problems on a live
          dataset, though. First, <strong>performance</strong>: an{' '}
          <code style={inlineCode}>OFFSET 50000</code> forces the database to
          skip earlier rows in a typical SQL implementation; deep offsets may
          be costly, depending on the backend. Second, and more dangerous,{' '}
          <strong>correctness</strong>: if a new record is inserted while you're
          mid-pagination, positions can shift and records may be skipped or
          duplicated without an error, depending on ordering and the change.
        </Para>

        <CodeBox label="A minimal offset-paginated fetch loop">{`def fetch_all_offset(base_url, headers, limit=100, max_pages=100):
    if limit < 1 or max_pages < 1:
        raise ValueError('limit and max_pages must be positive')
    for page in range(1, max_pages + 1):
        resp = requests.get(base_url, headers=headers, params={'page': page, 'limit': limit}, timeout=30)
        resp.raise_for_status()
        items = resp.json()['items']  # required by this example's API contract
        if not isinstance(items, list):
            raise ValueError('items must be a list')
        if not items:
            return
        yield from items
        if len(items) < limit:
            return
    raise RuntimeError('pagination exceeded max_pages; run is incomplete')`}</CodeBox>

        <Callout type="tip">
          Reach for offset pagination only for small, largely static datasets,
          or when an API simply doesn't offer anything better. For anything
          large or actively changing, cursor pagination (next) is the correct
          default when the provider offers appropriate stable ordering and
          snapshot semantics. A cursor alone does not guarantee completeness.
        </Callout>

        <SubSubTitle>Style 2 — Cursor pagination</SubSubTitle>

        <Para>
          Instead of a position, the API hands back an opaque cursor pointing at
          a continuation position. Treat it as opaque: it need not encode an ID
          or timestamp, and the implementation may not use a database index.
          Keyset-style implementations can avoid offset shifts, but concurrent
          changes, cursor expiry, ordering ties and provider-specific snapshot
          guarantees still matter. Measure performance and reconcile results.
        </Para>

        <CodeBox label="A cursor-paginated fetch loop, with a checkpoint you'll extend in Part 08">{`def fetch_all_cursor(url, headers, params, max_pages=100):
    if max_pages < 1:
        raise ValueError('max_pages must be positive')
    cursor = None  # extraction-only example; caller owns durable checkpoints
    seen_cursors = set()

    for _ in range(max_pages):
        request_params = {**params, **({'cursor': cursor} if cursor else {})}
        resp = requests.get(url, headers=headers, params=request_params, timeout=30)
        resp.raise_for_status()
        data = resp.json()

        items = data['items']
        if not isinstance(items, list):
            raise ValueError('items must be a list')
        next_cursor = data.get('cursor')
        # Never persist a cursor before the caller commits the page's output.

        if next_cursor and next_cursor in seen_cursors:
            raise RuntimeError('pagination cursor did not progress')
        if next_cursor:
            seen_cursors.add(next_cursor)
        yield from items
        if not next_cursor:
            return
        cursor = next_cursor
    raise RuntimeError('pagination exceeded max_pages; run is incomplete')`}</CodeBox>

        <Para>
          This generator fetches records but does not know whether the caller has committed them.
          For resumability, commit each page and its next cursor together, or commit the page
          first and allow idempotent replay if checkpoint persistence fails. Saving a cursor
          while its records remain in a memory buffer can skip data after a crash.
          The page cap bounds requests but is not a completeness guarantee; an
          exceeded cap fails the run. The offset example assumes the provider
          guarantees that a short page is the last page.
        </Para>

        <SubSubTitle>Practice — commit a page and its checkpoint together</SubSubTitle>
        <Para>
          This runnable SQLite fixture persists both rows and the next cursor in
          one local transaction. Interrupt it after a committed page and rerun
          with the same database file to resume. A missing checkpoint starts at
          the first page; a completed flag distinguishes the end from that
          initial state. The fixture models one writer and immutable pages,
          not an actual API or a distributed database.
        </Para>
        <CodeBox label="Local page-level checkpoint with an offline fixture">{`import sqlite3

PAGES = {
    None: ([('p1', 'paid'), ('p2', 'paid')], 'page-2'),
    'page-2': ([('p3', 'pending')], None),
}

def load_pages(conn, max_pages=100):
    if max_pages < 1:
        raise ValueError('max_pages must be positive')
    conn.execute('CREATE TABLE IF NOT EXISTS payments (id TEXT PRIMARY KEY, status TEXT NOT NULL)')
    conn.execute('CREATE TABLE IF NOT EXISTS checkpoint (stream TEXT PRIMARY KEY, cursor TEXT, completed INTEGER NOT NULL)')
    state = conn.execute("SELECT cursor, completed FROM checkpoint WHERE stream = 'fixture'").fetchone()
    if state and state[1]:
        return
    cursor = state[0] if state else None
    seen = {cursor} if cursor is not None else set()
    for _ in range(max_pages):
        rows, next_cursor = PAGES[cursor]  # replace only with a documented, bounded fetch
        if next_cursor is not None and next_cursor in seen:
            raise RuntimeError('pagination cursor did not progress')
        with conn:
            conn.executemany(
                'INSERT INTO payments (id, status) VALUES (?, ?) '
                'ON CONFLICT(id) DO UPDATE SET status = excluded.status', rows)
            conn.execute(
                "INSERT INTO checkpoint (stream, cursor, completed) VALUES ('fixture', ?, ?) "
                'ON CONFLICT(stream) DO UPDATE SET cursor = excluded.cursor, completed = excluded.completed',
                (next_cursor, int(next_cursor is None)))
        if next_cursor is None:
            return
        seen.add(next_cursor)
        cursor = next_cursor
    raise RuntimeError('pagination exceeded max_pages; rerun to resume')

with sqlite3.connect('api-checkpoint-demo.sqlite') as conn:
    load_pages(conn)
    print(conn.execute('SELECT id, status FROM payments ORDER BY id').fetchall())`}</CodeBox>
        <Para>
          If either write fails, the transaction rolls back both the page and
          checkpoint. If the process stops after commit, the next run reads the
          committed cursor. In production, scope checkpoints to a fixed source
          and extraction window, coordinate concurrent workers, handle expired
          cursors, and reconcile changes or late arrivals. An external sink and
          a separate checkpoint store do not share this SQLite transaction;
          use replay-safe writes and a recovery design for that boundary.
        </Para>

        <SubSubTitle>Style 3 — Next-URL / Link header</SubSubTitle>

        <Para>
          Some APIs (GitHub, most Django REST Framework services) hand you the{' '}
          <em>entire next request</em> as a ready-made URL, either in the body
          or in a standardised <code style={inlineCode}>Link</code> header —
          you don't construct the next request at all, you just follow it.
        </Para>

        <CodeBox label="Following whichever form the API uses">{`from urllib.parse import urljoin, urlsplit

def trusted_origin(url):
    parts = urlsplit(url)
    if parts.scheme != 'https' or not parts.hostname or parts.username or parts.password:
        raise ValueError('expected an HTTPS URL without userinfo')
    return (parts.scheme, parts.hostname, parts.port or 443)

def fetch_all_next_url(start_url, headers, max_pages=100):
    if max_pages < 1:
        raise ValueError('max_pages must be positive')
    url = start_url
    origin = trusted_origin(start_url)
    seen = set()
    for _ in range(max_pages):
        if trusted_origin(url) != origin or url in seen:
            raise ValueError('untrusted or repeated next URL')
        seen.add(url)
        resp = requests.get(url, headers=headers, timeout=30, allow_redirects=False)
        if 300 <= resp.status_code < 400:
            raise ValueError('unexpected redirect; inspect provider contract')
        resp.raise_for_status()
        data = resp.json()

        items = data['items']  # this example expects an object containing a list
        if not isinstance(items, list):
            raise ValueError('items must be a list')
        yield from items

        next_url = data.get('next') or resp.links.get('next', {}).get('url')
        url = urljoin(resp.url, next_url) if next_url else None
        if not url:
            return
    raise RuntimeError('pagination exceeded max_pages; run is incomplete')`}</CodeBox>
        <Para>
          Requests exposes parsed Link relations as <code style={inlineCode}>response.links</code>.
          This illustrative endpoint returns an object with <code style={inlineCode}>items</code>;
          real APIs, including GitHub endpoints, can return other shapes. Validate
          continuation URLs before forwarding credentials. This example restricts
          them to the original HTTPS origin and rejects redirects.
        </Para>

        <Table3 />
      </section>

      <Divider />

      {/* ── Part 05 — Rate Limiting ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Rate Limiting" />
        <SectionTitle>Rate Limiting — Staying Under Quota Instead of Just Reacting to 429</SectionTitle>

        <Para>
          Many APIs cap how many requests you can make per second,
          minute, or day. A common approach uses two layers: proactive
          throttling that stays under the limit, and reactive handling for the
          occasional 429 that gets through anyway.
        </Para>

        <SubSubTitle>Reading what the API is already telling you</SubSubTitle>

        <Para>
          Recall the response headers from Part 02 —{' '}
          <code style={inlineCode}>X-RateLimit-Remaining</code> is not just
          informational, it's the input to a real decision:
        </Para>

        <CodeBox label="Slowing down before you actually get rate-limited">{`import logging, time

def check_rate_limit_headers(response):
    limit = response.headers.get('X-RateLimit-Limit')
    remaining = response.headers.get('X-RateLimit-Remaining')
    reset = response.headers.get('X-RateLimit-Reset')

    try:
        if limit is None or remaining is None:
            return  # the provider may not expose these optional headers
        limit, remaining = int(limit), int(remaining)
        reset_at = int(reset) if reset is not None else None
    except ValueError:
        logging.warning('Invalid rate-limit headers; using configured pacing')
        return
    if limit > 0 and remaining < limit * 0.1:
        wait = max(0, reset_at - int(time.time())) if reset_at is not None else 5
        if wait > 300:
            raise RuntimeError('rate-limit reset exceeds job policy')
        print(f'Approaching rate limit — waiting {wait}s for window reset')
        time.sleep(wait + 1)`}</CodeBox>
        <Para>
          This example assumes <code style={inlineCode}>X-RateLimit-Reset</code> is
          Unix seconds. Header names and units vary by provider; confirm its
          documentation before using the calculation. A long wait raises an
          error instead of silently exceeding this example's job policy.
        </Para>

        <SubSubTitle>Handling a 429 that happens anyway</SubSubTitle>

        <CodeBox label="Reading how long to wait from the response itself">{`import logging, math
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

def handle_rate_limit_response(response):
    retry_after = response.headers.get('Retry-After')
    if retry_after:
        try:
            seconds = float(retry_after)
        except ValueError:
            try:
                retry_dt = parsedate_to_datetime(retry_after)
                if retry_dt.tzinfo is None:
                    raise ValueError('Retry-After date has no timezone')
                seconds = (retry_dt - datetime.now(timezone.utc)).total_seconds()
            except (TypeError, ValueError, OverflowError):
                logging.warning('Invalid Retry-After header; using fallback')
                return 5.0
        if math.isfinite(seconds):
            return max(0.0, seconds)
        logging.warning('Non-finite Retry-After header; using fallback')
    return 5.0   # missing or malformed header`}</CodeBox>

        <SubSubTitle>Proactive throttling — a token bucket</SubSubTitle>

        <Para>
          Reacting to 429s is a safety net, not a strategy — a well-behaved
          pipeline should rarely trigger one at all. A <strong>token
          bucket</strong> smooths this out: a bucket holds a fixed number of
          tokens, refills at a steady rate, and every call consumes one token,
          waiting if none are available. This implementation starts full and
          permits an initial burst up to its configured capacity.
        </Para>

        <CodeBox label="A minimal token bucket limiter">{`import math, threading, time

class TokenBucketRateLimiter:
    def __init__(self, calls_per_second, burst_size=None):
        if not math.isfinite(calls_per_second) or calls_per_second <= 0:
            raise ValueError('calls_per_second must be finite and positive')
        self.rate = calls_per_second
        self.capacity = max(1, math.ceil(calls_per_second)) if burst_size is None else burst_size
        if not math.isfinite(self.capacity) or self.capacity < 1:
            raise ValueError('burst_size must be finite and at least 1')
        self.tokens = float(self.capacity)
        self.last_refill = time.monotonic()
        self._lock = threading.Lock()

    def acquire(self):
        while True:
            with self._lock:
                now = time.monotonic()
                self.tokens = min(self.capacity, self.tokens + (now - self.last_refill) * self.rate)
                self.last_refill = now
                if self.tokens >= 1.0:
                    self.tokens -= 1.0
                    return
            time.sleep(1.0 / self.rate / 2)`}</CodeBox>

        <Para>
          Call <code style={inlineCode}>limiter.acquire()</code> immediately
          before every API request. If tokens are available it returns
          instantly; if not, it blocks just long enough for the bucket to
          refill — the pipeline naturally paces itself to the rate you configured,
          instead of firing requests as fast as possible and hoping.
          This limiter is per process; workers sharing a provider quota need a
          coordinated limiter or a conservative shared budget.
        </Para>

        <TryThis>
          Set <code style={inlineCode}>calls_per_second=2</code> and call{' '}
          <code style={inlineCode}>acquire()</code> in a tight loop 10 times
          with a timestamp printed each time. The first two calls can happen
          immediately because the bucket starts full; subsequent calls are
          paced at roughly 0.5s apart, subject to scheduling. Set{' '}
          <code style={inlineCode}>burst_size=1</code> to allow only one
          initially available token.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 06 — Webhooks vs Polling ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Webhooks vs Polling" />
        <SectionTitle>Webhooks vs Polling — And Why Production Systems Use Both</SectionTitle>

        <Para>
          Pull-based ingestion (polling) means your pipeline requests changes on a
          schedule. Push-based ingestion (often delivered by webhook) means the
          provider sends an event to your endpoint. A webhook may be only a
          notification that tells you what to fetch; check the provider's contract
          and retain polling or reconciliation when delivery must be complete.
        </Para>

        <CompareTable
          headers={[{ label: 'Dimension' }, { label: 'Polling', color: '#7b61ff' }, { label: 'Webhooks', color: '#00e676' }]}
          keys={['dim', 'polling', 'webhooks']}
          rows={[
            { dim: 'Latency', polling: 'Minutes to hours, depending on interval', webhooks: 'Near-real-time — seconds' },
            { dim: 'Reliability', polling: 'You control exactly when you pull', webhooks: 'Delivery is not guaranteed by the provider' },
            { dim: 'Effort', polling: 'A scheduled script', webhooks: 'A public HTTPS endpoint you must run' },
            { dim: 'Best for', polling: 'Batch pipelines, no webhook support', webhooks: 'Real-time events like payment confirmations' },
          ]}
        />

        <SubSubTitle>A reliable webhook handler, one requirement at a time</SubSubTitle>

        <Para>A webhook receiver can separate verification, durable acceptance, acknowledgement and processing:</Para>

        <CodeBox label="1 — Verify the signature before trusting anything in the body">{`if not verify_webhook_signature(body, signature, WEBHOOK_SECRET):
    raise HTTPException(status_code=401)`}</CodeBox>

        <Para>
          Your endpoint is a public URL anyone can send a request to. Skipping
          this step means a malicious actor can send a fake{' '}
          <code style={inlineCode}>payment.captured</code> event and have your
          pipeline treat an unpaid order as paid.
        </Para>

        <CodeBox label="2 — Persist or deduplicate the event atomically">{`# Pseudocode: implement this with a durable inbox and a UNIQUE event_id.
# The function returns only after its transaction commits; errors propagate.
inserted = store_event_durably(event_id, body)
if not inserted:
    return {'status': 'already_accepted'}  # an earlier durable insert exists`}</CodeBox>

        <Para>
          Providers retry deliveries, and duplicates can arrive concurrently.
          An in-memory set or a separate check-then-insert is not sufficient:
          enforce uniqueness atomically in durable storage.
        </Para>

        <CodeBox label="3 — Acknowledge after durable acceptance">{`# A worker also polls the durable inbox; this wakeup is only an optimization.
background_tasks.add_task(wake_inbox_worker)
return {'status': 'accepted'}`}</CodeBox>

        <Callout type="warning">
          Acknowledge promptly, but only after durable acceptance: responding
          before saving the event can lose it if the process crashes. Provider
          timeouts and retry policies vary. If persistence fails, return a failure
          so the provider can retry according to its policy. A durable worker must
          retry failed processing and apply effects idempotently.
        </Callout>

        <CodeBox label="4 — process a durable inbox event with an idempotent worker">{`def process_event(event):
    # The worker claims a persisted event and retries failures.
    # Writes below must be idempotent under concurrent delivery and replay.
    if event.get('event') == 'payment.captured':
        write_payment_to_db(event['payload']['payment']['entity'])
    elif event.get('event') == 'order.paid':
        update_order_status(event['payload']['order']['entity'])`}</CodeBox>

        <SubSubTitle>The hybrid pattern — webhooks are not enough alone</SubSubTitle>

        <Para>
          Delivery and retry windows vary by provider; a long outage can exceed
          them. One production pattern pairs webhooks (for low latency) with a
          reconciliation poll (for completeness within its chosen lookback):
        </Para>

        <CodeBox label="An hourly job that catches anything a webhook missed">{`def reconcile_missed_payments(lookback_hours=2):
    from_ts = int(time.time()) - lookback_hours * 3600
    to_ts = int(time.time())

    new_count = 0
    for payment in fetch_all_cursor(f'{API_BASE}/payments', auth_header(), {'from': from_ts, 'to': to_ts}):
        if upsert_payment(payment):   # upsert returns True only for a genuinely new row
            new_count += 1

    print(f'Reconciliation: {new_count} payments recovered')`}</CodeBox>

        <Para>
          Because <code style={inlineCode}>upsert_payment</code> is idempotent
          (Part 07 covers exactly why), running this on a 2-hour lookback every
          hour can be safe when writes are truly idempotent and protect against
          stale updates. A two-hour lookback is illustrative, not a guarantee:
          define a backfill and reconciliation policy for later arrivals.
        </Para>
      </section>

      <Divider />

      {/* ── Part 07 — Schema Challenges ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Schema Challenges" />
        <SectionTitle>Writing a Parser That Survives the API Changing Under You</SectionTitle>

        <Para>
          APIs evolve. Providers add fields, rename them, and occasionally
          change a field's type entirely. A pipeline that works today can break
          silently next month when a vendor ships a new version — unless the
          parser was written defensively from the start.
        </Para>

        <CompareTable
          headers={[{ label: 'Versioning' }, { label: 'Looks like', color: '#00e676' }, { label: 'Impact', color: '#f97316' }]}
          keys={['s', 'l', 'i']}
          rows={[
            { s: 'URL (/v1/, /v2/)', l: '/v1/payments vs /v2/payments', i: 'Old URL keeps working until deprecated — you control migration timing' },
            { s: 'Header', l: 'API-Version: 2026-03-01', i: 'Must send it explicitly; omitting it silently uses a default that can change' },
            { s: 'No versioning', l: 'One URL, "backward compatible" changes', i: 'Riskiest — a provider can add a field safely or change a type unsafely' },
          ]}
        />

        <Para>
          The specific field that trips up almost every real payment
          integration is the amount: some providers return integer cents,
          others return a float in dollars, and some return either depending on
          payment method. Handle it once, in one place:
        </Para>

        <CodeBox label="A contract-specific parser for integer minor units">{`from decimal import Decimal

def parse_amount(raw):
    # This example's source contract is USD integer cents.
    # Other endpoints/currencies need their own explicit unit/scale mapping.
    if type(raw) is not int:
        raise ValueError("amount must be integer minor units for this endpoint")
    return Decimal(raw).scaleb(-2)`}</CodeBox>

        <CodeBox label="Command">{`>>> parse_amount(3800)      # Stripe-style integer cents
Decimal('38.00')
>>> parse_amount(38.00)     # wrong type for this endpoint
ValueError: amount must be integer minor units for this endpoint
>>> parse_amount("38,00")   # do not guess locale or units
ValueError: amount must be integer minor units for this endpoint`}</CodeBox>

        <Para>
          Timestamps have the same problem — Unix seconds, Unix milliseconds,
          and ISO 8601 strings are all common, sometimes from the very same
          API depending on the endpoint:
        </Para>

        <CodeBox label="Normalize timestamps using the source contract">{`from datetime import datetime, timezone

def parse_timestamp(raw, epoch_unit="seconds"):
    if raw is None:
        return None
    if type(raw) in (int, float):
        divisors = {"seconds": 1, "milliseconds": 1000, "microseconds": 1_000_000}
        if epoch_unit not in divisors:
            raise ValueError("unsupported source timestamp unit")
        ts = raw / divisors[epoch_unit]
        return datetime.fromtimestamp(ts, tz=timezone.utc)
    if isinstance(raw, str):
        parsed = datetime.fromisoformat(raw.replace('Z', '+00:00'))
        if parsed.tzinfo is None:
            raise ValueError("source instant is missing its timezone")
        return parsed.astimezone(timezone.utc)
    raise ValueError("unsupported source timestamp representation")`}</CodeBox>

        <Para>
          With both helpers in place, the actual record parser reads as a flat,
          honest mapping — every field handled defensively, nothing assumed:
        </Para>

        <CodeBox label="Combining both into one record parser">{`def parse_payment(raw):
    payment_id = raw.get('id') or raw.get('payment_id')
    currency = raw.get('currency')
    status = raw.get('status')
    if not isinstance(payment_id, str) or not payment_id:
        raise ValueError('payment ID is required')
    if not isinstance(currency, str) or currency.upper() != 'USD':
        raise ValueError('this example expects USD')
    if not isinstance(status, str) or not status:
        raise ValueError('payment status is required')
    created = raw.get('created_at') if raw.get('created_at') is not None else raw.get('created')
    if created is None:
        raise ValueError('creation timestamp is required')
    return {
        'payment_id': payment_id,
        'amount': parse_amount(raw.get('amount')),
        'currency': currency.upper(),
        'status': status.lower(),
        'created_at': parse_timestamp(created),
        '_raw': raw,   # caller must explicitly persist this if required
    }`}</CodeBox>

        <Para>
          That last field, <code style={inlineCode}>_raw</code>, is a habit
          can help investigate schema changes, but returning it does not persist
          it. The simplified SQL below does not store raw payloads. If retaining
          them is justified, configure a separate access-controlled store,
          redaction and retention policy before relying on them for replay.
        </Para>

        <CodeBox label="A lightweight tripwire for a schema change you didn't expect">{`def detect_schema_changes(sample, expected_fields):
    seen_fields = {k for record in sample for k in record}
    new_fields = seen_fields - expected_fields
    if new_fields:
        print(f'WARNING: API is returning new fields not in schema: {new_fields}')`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 08 — Building the Production Pipeline ────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Building the Production Pipeline" />
        <SectionTitle>Assembling an Illustrative Ingestion Pipeline</SectionTitle>

        <Para>
          Every piece so far has been in isolation. Now they combine into an
          illustrative FreshCart payment-ingestion pipeline. It demonstrates
          authentication, pacing, bounded replay and validation, but is not a
          deployed service or a complete provider-specific implementation.
        </Para>

        <SubSubTitle>Step 1 — configuration and logging</SubSubTitle>

        <CodeBox label="payment_ingestion.py — setup">{`import os, json, time, logging, uuid
import psycopg2
from pathlib import Path
from datetime import datetime, timezone, timedelta

API_BASE = 'https://api.payment-gateway.example.com/v1'
DLQ_PATH = Path('/data/dlq/payments.ndjson')
RUN_ID = str(uuid.uuid4())

logging.basicConfig(level=logging.INFO)
log = logging.getLogger('payment_ingestion')`}</CodeBox>

        <Para>
          <code style={inlineCode}>RUN_ID</code> appears in the start message.
          To attach it to every line, configure a logging adapter or filter and
          a formatter with a run ID field; the basic configuration above does
          not do that automatically.
        </Para>

        <SubSubTitle>Step 2 — an authenticated fetch with retry, rate limiting, and backoff</SubSubTitle>

        <CodeBox label="Combining Part 03's auth, Part 05's limiter, and status-code handling from Part 02">{`import random, requests

limiter = TokenBucketRateLimiter(calls_per_second=8)   # illustrative per-process budget

def api_get(path, params, max_retries=5):
    if max_retries < 1:
        raise ValueError('max_retries must be at least one attempt')
    url = f'{API_BASE}{path}'

    for attempt in range(1, max_retries + 1):
        limiter.acquire()
        try:
            resp = requests.get(url, headers=auth_header(), params=params,
                                timeout=30, allow_redirects=False)
        except (requests.Timeout, requests.ConnectionError) as exc:
            if attempt == max_retries:
                raise RuntimeError('API request failed after retries') from exc
            delay = min(60, 2 ** attempt) + random.uniform(0, 1)
        else:
            if resp.status_code == 200:
                check_rate_limit_headers(resp)
                return resp.json()
            if resp.status_code == 429:
                delay = handle_rate_limit_response(resp) + random.uniform(0, 1)
            elif resp.status_code in (500, 502, 503, 504):
                delay = min(60, 2 ** attempt) + random.uniform(0, 1)
            else:
                resp.raise_for_status()
                raise RuntimeError(f'unexpected HTTP status: {resp.status_code}')
        if attempt < max_retries:
            if delay > 300:
                raise RuntimeError('server retry delay exceeds job policy')
            time.sleep(delay)

    raise RuntimeError(f'API call failed after {max_retries} attempts')`}</CodeBox>

        <Para>
          Notice this function is really just Part 02's status-code decision
          table, Part 03's <code style={inlineCode}>auth_header()</code>, and
          Part 05's rate limiting and backoff — expressed as code, nothing new.
        </Para>

        <SubSubTitle>Step 3 — bounded paginated fetch and checkpoint design</SubSubTitle>

        <CodeBox label="A bounded replay baseline; cursor persistence belongs after durable writes">{`def fetch_payments(from_ts, to_ts, max_pages=100):
    if max_pages < 1:
        raise ValueError('max_pages must be positive')
    cursor = None
    seen_cursors = set()

    for _ in range(max_pages):
        params = {'from': from_ts, 'to': to_ts, 'count': 100, **({'cursor': cursor} if cursor else {})}
        data = api_get('/payments', params)

        items = data['items']
        if not isinstance(items, list):
            raise ValueError('items must be a list')
        next_cursor = data.get('cursor')
        if next_cursor:
            if next_cursor in seen_cursors:
                raise RuntimeError("pagination cursor did not progress")
            seen_cursors.add(next_cursor)
        yield from items
        if not next_cursor:
            return
        cursor = next_cursor

    # A failed run restarts this fixed interval. Idempotent writes absorb replay.
    # For large intervals, use page-level transactions with durable checkpoints.
    raise RuntimeError('pagination exceeded max_pages; run is incomplete')`}</CodeBox>

        <SubSubTitle>Step 4 — parse defensively and record failures</SubSubTitle>

        <CodeBox label="Record failure types and mark the run incomplete">{`def parse_payment_safe(raw):
    try:
        record = parse_payment(raw)   # from Part 07
        if record['amount'] is None or record['amount'] < 0:
            raise ValueError(f"invalid amount: {raw.get('amount')}")
        return record
    except (KeyError, TypeError, ValueError, OverflowError) as e:
        with open(DLQ_PATH, 'a', encoding='utf-8') as f:
            f.write(json.dumps({'error_type': type(e).__name__}) + '\\n')
        log.warning('Record rejected: error_type=%s', type(e).__name__)
        return None`}</CodeBox>

        <Para>
          A dead-letter queue can make a bad record an actionable investigation:
          malformed rows are quarantined separately while good rows load. The
          run must still report incomplete data, alert an operator, and provide
          a remediation path. This minimal local file omits raw data and cannot
          replay a record by itself. A real quarantine needs an approved,
          durable, access-controlled reference or payload, retention and replay
          procedures. Ensure the directory is writable; a write failure must
          fail the run.
        </Para>

        <SubSubTitle>Step 5 — idempotent writes</SubSubTitle>

        <CodeBox label="An illustrative upsert keyed on the provider's own ID">{`from psycopg2.extras import execute_values

def upsert_batch(records, conn):
    rows = [(r['payment_id'], r['amount'], r['currency'], r['status'], r['created_at']) for r in records]
    if len({row[0] for row in rows}) != len(rows):
        raise ValueError('duplicate payment IDs in batch; resolve source ordering')
    with conn.cursor() as cur:
        execute_values(cur, """
            INSERT INTO silver.payments AS existing (payment_id, amount, currency, status, created_at)
            VALUES %s
            ON CONFLICT (payment_id) DO UPDATE SET status = EXCLUDED.status, updated_at = NOW()
            WHERE existing.status IS DISTINCT FROM EXCLUDED.status
        """, rows)
    conn.commit()
    return len(rows)`}</CodeBox>

        <Para>
          <code style={inlineCode}>ON CONFLICT (payment_id) DO UPDATE</code> is
          one part of idempotency: it requires an enforced unique key and an intentional
          update policy. This example only updates status and does not persist raw
          payloads or changes to amount or currency. Keep Decimal values exact through the database adapter. For changing
          records, compare source versions so a stale replay cannot overwrite newer state.
          This simplified query assumes one writer and authoritative ordered inputs.
        </Para>

        <SubSubTitle>Step 6 — put it together, with a fixed (not relative) time window</SubSubTitle>

        <CodeBox label="The main entry point">{`def run(run_date):
    log.info('Pipeline started for %s (run_id=%s)', run_date, RUN_ID)
    dt = datetime.strptime(run_date, '%Y-%m-%d').replace(tzinfo=timezone.utc)
    from_ts, to_ts = int(dt.timestamp()), int((dt + timedelta(days=1)).timestamp())

    processed, skipped, batch = 0, 0, []

    from contextlib import closing
    with closing(psycopg2.connect(os.environ['DATABASE_URL'])) as conn:
        for raw in fetch_payments(from_ts, to_ts):
            parsed = parse_payment_safe(raw)
            if parsed is None:
                skipped += 1
                continue
            batch.append(parsed)
            if len(batch) >= 5000:
                processed += upsert_batch(batch, conn)
                batch = []
        if batch:
            processed += upsert_batch(batch, conn)

    if skipped:
        raise RuntimeError(f'Pipeline incomplete: processed={processed} rejected={skipped}')
    log.info('Pipeline complete: processed=%d skipped=%d', processed, skipped)`}</CodeBox>
        <Para>
          The processed count is the number of records submitted to upsert, not
          a count of inserted or changed rows. Measure those separately when
          reconciling; an unchanged replay may perform no update.
        </Para>

        <Callout type="tip">
          <code style={inlineCode}>from_ts</code>/<code style={inlineCode}>to_ts</code>{' '}
          are computed from the <code style={inlineCode}>run_date</code>{' '}
          argument, not from "right now." That single choice is what makes the
          extraction window reproducible — reruns for the same date request
          the same bounds. The source may change or receive late records, so
          the returned data is not necessarily identical. Define window
          boundaries and backfill policy from the provider's contract.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 09 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 09 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Onboarding a Second Vendor — From Documentation to Production</SectionTitle>

        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '24px 28px', marginBottom: 24,
        }}>
          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--accent)',
            background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)',
            display: 'inline-block', marginBottom: 20, letterSpacing: '.1em',
            textTransform: 'uppercase',
          }}>
            Scenario — FreshCart · Onboarding a new logistics API, ShipFast
          </div>

          <Para>
            In this fictional scenario, FreshCart has signed with a delivery partner
            called ShipFast, and
            you're asked to ingest their daily delivery performance data. The
            payment pipeline just built is not reusable code here — it's a
            reusable <em>process</em>, applied to an entirely different API.
          </Para>

          <SubSubTitle>Step 1 — read the docs with a DE lens</SubSubTitle>
          <Para>
            Auth: API key in a header — simple. Rate limit: 500 requests per
            minute — comfortable. Pagination: cursor-based — good, the same
            pattern from Part 04. Webhooks: available, for status changes.
          </Para>

          <SubSubTitle>Step 2 — test with curl before writing any code</SubSubTitle>
          <CodeBox label="Manual exploration, before any pipeline code exists">{`          curl --fail --silent --show-error --max-time 30 -H "X-API-Key: $SHIPFAST_API_KEY" \\
               "https://api.shipfast.example/v2/deliveries?date=2026-03-17&limit=5"
          # Illustrative URL: replace with the documented provider endpoint.`}</CodeBox>
          <Output label="response">{`{
  "data": [ ... ],
  "pagination": { "cursor": "eyJpZCI6MTI...", "has_more": true, "total": 48234 }
}`}</Output>
          <Para>
            This fictional endpoint is not a live service. The command illustrates
            the request shape, but credentials in command-line arguments can be
            visible to other users or process-monitoring tools. Use the approved
            credential mechanism for your environment and never run it with real
            credentials against an unverified endpoint.
          </Para>
          <Para>
            One request, and three of Part 04's exact concepts are already
            confirmed: cursor-based, a <code style={inlineCode}>total</code>{' '}
            field that may help validate counts if its meaning and snapshot
            behavior are documented. Unlike the payment example, records are
            under <code style={inlineCode}>data</code> and the cursor is nested
            under <code style={inlineCode}>pagination</code>; adapt the parser,
            termination rules and tests rather than running it unchanged.
          </Para>

          <SubSubTitle>Step 3 — identify the data quality risks</SubSubTitle>
          <Para>
            The <code style={inlineCode}>amount</code> field is sometimes an
            integer and sometimes a decimal in this scenario. Confirm its unit
            and currency contract before writing a separate parser; Part 07's{' '}
            <code style={inlineCode}>parse_amount</code> accepts USD integer
            minor units only.{' '}
            <code style={inlineCode}>delivered_at</code> is null for
            undelivered orders. <code style={inlineCode}>agent_id</code> refers
            to ShipFast's internal IDs, not FreshCart's — three things the
            parser must handle according to this vendor's own schema.
          </Para>

          <SubSubTitle>Steps 4–6 — build small, backfill, then layer on webhooks</SubSubTitle>
          <Para>
            Run for one day first, and compare the API's <code style={inlineCode}>total</code>{' '}
            against accepted, rejected and written counts. Investigate mismatches:
            filters, mutable totals, duplicates or parsing can all matter. Backfill
            90 days with fixed daily windows; Part 08 replays a failed window.
            Add durable day-level checkpoints if resuming from day 47 is required.
            Finally, register a webhook endpoint for status changes, reusing
            Part 06's four-step handler (verify, dedupe, respond, process) and
            Part 06's reconciliation pattern with a suitable lookback and backfill.
          </Para>

          <Para>
            This illustrative project might take days or longer depending on
            access, volume and review. Reuse the payment pipeline's patterns,
            while adapting field contracts, pagination and operational controls.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Misconceptions ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 10 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Working with APIs</SectionTitle>

        {[
          {
            wrong: '"Cursor pagination is just a fancier, unnecessary version of offset pagination"',
            right: 'On a changing dataset, offset pagination can skip or duplicate records as positions shift. Cursor pagination can reduce this risk, but its correctness depends on stable ordering, cursor behavior and the provider’s consistency guarantees. Reconciliation remains important.',
          },
          {
            wrong: '"If an API call fails, the safe default is to just retry it"',
            right: 'Retry only when the error, method and provider contract permit it. 429, some 5xx responses and network timeouts may be retryable; an expired credential may require a refresh. Bound retries, use backoff and protect non-idempotent operations.',
          },
          {
            wrong: '"Webhooks are more reliable than polling because they\'re real-time"',
            right: 'Real-time and reliable are different properties. Providers may retry temporarily failed deliveries, but an outage beyond their retry window can leave gaps. Pair webhooks with reconciliation and an appropriately sized backfill policy where the provider supports it.',
          },
          {
            wrong: '"Responding 200 to a webhook only after your database write completes is the safer, more correct order"',
            right: 'Slow processing can trigger retries, but responding before durable acceptance risks losing events. Verify, atomically persist or deduplicate the event, acknowledge promptly, then process from durable storage with idempotent effects.',
          },
          {
            wrong: '"Once a pipeline works against an API, it will keep working unless you change your own code"',
            right: 'APIs change on their own timeline — providers add fields, rename them, or change a type. A parser that assumes a fixed, unchanging shape breaks the moment the vendor ships an unrelated update. Defensive parsing (Part 07) is not paranoia, it is planning for something that reliably happens to every long-lived integration eventually.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '20px 24px', marginBottom: 16,
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>
              ✕ &quot;{item.wrong}&quot;
            </div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 11 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 11 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is the difference between cursor pagination and offset pagination? When would you use each?',
            a: `Offset pagination specifies where to start by a number: give me 100 records starting from position 500. The API executes this as LIMIT and OFFSET, which requires the database to read and discard the first 500 rows before returning the 100 you need — fast at small scale, but a deep offset (position 50,000 in a 10-million-row table) forces scanning and discarding 50,000 rows just to reach your page.

The more critical problem is correctness on a live dataset. If new records are inserted while you're paginating, offsets shift underneath you — a record at position 100 moves to 101, and your next request (still asking for "position 101-200" from before the shift) skips it entirely, with no error.

Cursor pagination returns an opaque continuation token. Some providers implement keyset pagination using a stable key, potentially avoiding offset shifts and expensive deep offsets; others use different mechanisms. Inserts, deletions, updates, tied ordering keys and cursor expiry can still affect completeness unless the provider guarantees an appropriate snapshot.

Use offset where the provider requires it or for suitable stable data. Consider cursors for large or changing datasets, but follow the API contract, preserve stable ordering and reconcile results rather than assuming any pagination scheme guarantees completeness.`,
          },
          {
            q: 'Q2. An API you\'re ingesting from starts returning 429 responses. Walk me through your handling strategy.',
            a: `429 means the rate limit is exceeded. My handling has three layers.

First, react correctly to the 429 itself: read the Retry-After header if present, add 10-20% random jitter to avoid synchronized retries across pipeline instances, and sleep that long before retrying the same request. Without a Retry-After header, fall back to exponential backoff — 2s, 4s, 8s, up to a cap — with the same jitter.

Second, and more important, prevent most 429s from happening at all: a proactive rate limiter (a token bucket) paces requests below the API's stated limit, and I check X-RateLimit-Remaining on every successful response, slowing down further if it drops below roughly 10% of the total.

Third, treat frequent 429s as a signal to fix the configuration, not just the retry logic — if they're common, my limiter's target rate is set too high for this API, or my pipeline may be sharing a rate-limit bucket with another process using the same key, which needs coordinating separately.`,
          },
          {
            q: 'Q3. How do you verify the authenticity of incoming webhooks and why does it matter?',
            a: `A webhook endpoint is a public HTTPS URL — anyone on the internet can send it a request. Without verification, an attacker could send a fake payment.captured event and have your pipeline treat an unpaid order as paid.

Some providers sign webhooks using a shared secret. Follow the specific provider's documented signature format, signed bytes, timestamp and replay rules; use its maintained verification library where available. Preserve the raw body when required.

For a compatible custom protocol, use hmac.compare_digest for the signature comparison. Reject invalid signatures without processing the event. Verification alone does not ensure durable processing: persist and deduplicate accepted events before acknowledging them.`,
          },
          {
            q: 'Q4. How would you design an API ingestion pipeline to be idempotent?',
            a: `Idempotent means running the pipeline once or a hundred times against the same input produces the same result — essential, because failures and reruns are a normal operational reality, not an edge case.

Three things support it. First, use a unique business key and a deliberate upsert policy, including source-version ordering so stale replays cannot overwrite newer records. Second, derive fixed time bounds from run_date; the same bounds do not guarantee identical results if the source changes. Third, checkpoint only after durable page writes, ideally in the same transaction, or allow idempotent replay if a separate checkpoint write fails. Reconcile late data and report incomplete runs.`,
          },
          {
            q: 'Q5. What is OAuth 2.0, and when would a pipeline use it instead of a simple API key?',
            a: `OAuth 2.0 authorizes scoped access under the provider's rules; token lifetime and revocation depend on its implementation.

A pipeline reaches for it in two situations. The first is accessing user-specific data on a third-party platform when user consent is required. An Authorization Code flow can issue a refresh token where supported; it may be rotated, revoked or expire, and renewed consent may be necessary.

The second is server-to-server access where the provider supports the Client Credentials grant. Short-lived tokens can limit exposure time, but the client credential itself remains sensitive; scope, storage, rotation and provider policy matter as well.

The practical cost: both API keys and OAuth credentials need secure storage and rotation. An OAuth pipeline must also manage token lifetime and renewal as supported by its provider.`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '24px 28px', marginBottom: 20,
          }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', marginBottom: 14, lineHeight: 1.4 }}>{item.q}</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.85, whiteSpace: 'pre-line' }}>{item.a}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Common Mistakes ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Common Mistakes" />
        <SectionTitle>Mistakes Beginners Make Constantly</SectionTitle>

        {[
          {
            q: 'Using a relative time window ("last 24 hours") for incremental extraction',
            a: 'A retry or rerun at a different time of day fetches a different range than the original run, so the pipeline produces different row counts every time it executes for what was supposed to be "the same" period. Always compute a fixed window from the run_date parameter, never from the current time.',
          },
          {
            q: 'Calling response.json() without checking the status code first',
            a: 'A 429 or 5xx response is often an HTML error page or a CDN maintenance page, not JSON — .json() throws a confusing JSONDecodeError that hides the real problem. Check response.status_code (or call raise_for_status()) before ever attempting to parse the body as JSON.',
          },
          {
            q: 'Treating all failed requests the same way and retrying everything',
            a: 'Classify failures using the provider contract: some 429, 5xx and network errors warrant bounded retries, while an expired token may need refresh. Avoid retrying non-idempotent actions without an appropriate idempotency mechanism.',
          },
          {
            q: 'Processing a webhook synchronously before returning a response',
            a: 'Long processing can lead to redelivery. Verify and durably persist or deduplicate the event, then acknowledge promptly and let an idempotent worker process it. Acknowledging before persistence risks losing events.',
          },
          {
            q: 'Assuming a field will always be present and always be the same type',
            a: 'A field can change or become optional. Validate required fields explicitly, define defaults only for truly optional fields, and parse units and timestamp formats according to each endpoint contract. Quarantine unexpected input rather than guessing.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '24px 28px', marginBottom: 20,
          }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', marginBottom: 14, lineHeight: 1.4 }}>{item.q}</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.85 }}>{item.a}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Error Library ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Error Library" />
        <SectionTitle>Errors You Will Hit — And Exactly Why They Happen</SectionTitle>

        {[
          {
            error: `requests.exceptions.JSONDecodeError: Expecting value: line 1 column 1`,
            cause: 'The API returned a non-JSON body: an HTML error page from a 429/5xx, a maintenance page from a CDN, or a redirect to a login page after the session expired. The network call succeeded, but the body is not JSON.',
            fix: 'Check the expected status and content type before parsing. Catch JSON decoding errors and log safe metadata such as status and request ID; response bodies can contain secrets or personal data, so only retain redacted samples under an approved policy.',
          },
          {
            error: `Pagination returns the same payment_id twice`,
            cause: "Almost always offset pagination on a live dataset — a new record was inserted between page 1 and page 2, shifting every subsequent offset, and the same record is served again. Less commonly, a cursor wasn't saved correctly and a page was re-fetched after a retry.",
            fix: 'Investigate the provider ordering and consistency contract. A suitable cursor may help; enforce a unique business key and an intentional version-aware upsert policy, and reconcile missing records as well as duplicates.',
          },
          {
            error: `requests.exceptions.SSLError: [SSL: CERTIFICATE_VERIFY_FAILED]`,
            cause: "The server is using a self-signed or internal-CA certificate not in Python's trusted certificate store — common with internal APIs behind a corporate proxy.",
            fix: 'Obtain the CA bundle from IT and pass it explicitly: requests.get(url, verify="/path/to/ca-bundle.crt"). Never set verify=False in production — it disables all certificate checking, not just this one issue.',
          },
          {
            error: `The same pipeline run produces different row counts each time — 48,234 then 48,891`,
            cause: 'A relative time window ("last 24 hours") instead of a fixed one, combined with late-arriving data at the source — records timestamped before midnight but processed by the vendor after it.',
            fix: 'Compute a fixed window from the run_date parameter (e.g. exactly midnight to midnight UTC for that date), and run with a 6-12 hour delay after the period ends so most late-arriving data is already settled; use upserts so anything still late updates correctly on the next run.',
          },
          {
            error: `The same payment.captured webhook event creates two rows`,
            cause: "Your handler processed synchronously and took longer than the provider's delivery timeout, so it retried while the first attempt was still running — both completed, both inserted.",
            fix: 'Verify the event, atomically insert it into a durable inbox with a unique event_id, then acknowledge promptly. Process with an idempotent worker; an in-memory set or a non-atomic check is not sufficient.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '20px 24px', marginBottom: 16,
          }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--red)',
              marginBottom: 12, background: 'rgba(255,71,87,0.08)',
              border: '1px solid rgba(255,71,87,0.2)',
              borderRadius: 6, padding: '8px 12px', lineHeight: 1.5,
            }}>{item.error}</div>
            <div style={{ marginBottom: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--muted)', fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase' }}>Cause: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.cause}</span>
            </div>
            <div>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase' }}>Fix: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.fix}</span>
            </div>
          </div>
        ))}
      </section>

      {/* ── Key Takeaways ────────────────────────────────────────────── */}

      <DEWorkshop title="Checkpoint after durable processing"
        objective="Place the pagination checkpoint at the durable write boundary and explain the failure behavior on both sides."
        prerequisites="Python exceptions and file I/O, HTTP status codes, pagination, database transactions and business keys.">
        <p>A cursor means “where extraction continues,” not “which records are safely published.” Saving page 2's cursor while page 1 only exists in a memory buffer can permanently skip page 1 after a crash. Either commit output and checkpoint in one transaction or allow replay with idempotent output.</p>
        <WorkshopCode language="python" expectedOutput={"retry_start=0\ncommitted=[1, 2] checkpoint=2"}>{`pages = {0: ([{"id": 1}, {"id": 2}], 2)}
store = {}
checkpoint = 0
rows, next_cursor = pages[checkpoint]

try:
    staged = {row["id"]: row for row in rows}
    raise RuntimeError("crash before durable commit")
except RuntimeError:
    print(f"retry_start={checkpoint}")

# Simulation: one database transaction commits rows AND checkpoint.
store.update({row["id"]: row for row in rows})
checkpoint = next_cursor
print(f"committed={sorted(store)} checkpoint={checkpoint}")`}</WorkshopCode>
        <p>The example is a state-transition simulation, not a persistent store. In a real implementation keep the rows and cursor in one database transaction, or commit rows first and persist the checkpoint afterward, accepting safe replay if the checkpoint write fails. A file replace is not atomic with a remote database transaction.</p>
        <h3>Practice: design the remaining request policy</h3>
        <p>Decide what to do for 429, an expired token, a request timeout and a repeated next cursor. State how you know an amount is dollars or cents and whether an HTTP success guarantees a valid response body.</p>
        <WorkshopAnswer>
          <p>Honor documented retry guidance for 429 within a bounded deadline. Refresh expired credentials only through the supported flow. Retry transient reads with capped backoff and jitter; retry writes only with documented idempotency or reconciliation. Detect non-progressing cursors. Validate response shape and content type. Amount units and currency scale come from the source contract, never from whether a JSON number is an integer or float.</p>
          <p>Completion evidence: inject a failure before commit and after commit, verify no missing IDs, and reconcile accepted plus quarantined records with extracted records. Record safe metadata about failures without exposing tokens.</p>
        </WorkshopAnswer>
        <p>Related tutorial: <a href="/learn/data-engineering/idempotency-atomicity">safe retry boundaries</a>. Official references: <a href="https://www.rfc-editor.org/rfc/rfc9110.html">HTTP semantics</a>, <a href="https://docs.python-requests.org/en/latest/user/quickstart/">Requests</a>, and <a href="https://docs.stripe.com/webhooks">Stripe webhook delivery</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Interpret HTTP status and retry behavior using the endpoint contract. Honor Retry-After for 429; bound retries and avoid blindly repeating non-idempotent operations.',
        'Protect API keys and OAuth credentials. Client Credentials can support server-to-server access; Authorization Code can support user consent. Follow provider-specific webhook verification rules.',
        'Offset and cursor pagination have different tradeoffs. Cursor guarantees depend on the provider; validate continuation URLs and persist checkpoints only after durable writes.',
        'Rate limiting needs two layers: a proactive token bucket that paces requests below the limit, and reactive handling (Retry-After, exponential backoff, jitter) for the 429s that get through anyway.',
        'Verify webhooks, durably persist and deduplicate them, acknowledge promptly, and process idempotently. Reconcile missed events when supported.',
        'Validate required fields and parse amounts and timestamps using the source contract. Persist raw records only when justified, with appropriate access, redaction and retention.',
        'Fixed time windows make request bounds reproducible, not source data immutable. Use deliberate idempotent writes, safe checkpoints, late-data reconciliation and explicit incomplete-run reporting.',
        'Always test a new API with curl before writing a line of pipeline code — confirm auth works, read the pagination style and rate-limit headers, and inspect a real sample response. Ten minutes here prevents hours of debugging a misunderstood API later.',
      ]} />

      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 19 covers working with files at scale — partitioning strategies, compression trade-offs, the small file problem, and how columnar formats like Parquet store and retrieve data internally.
        </p>
        <Link href="/learn/data-engineering/files-at-scale" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 19 → Working with Files at Scale
        </Link>
      </div>
    </LearnLayout>
  )
}

function Table3() {
  return (
    <CompareTable
      headers={[{ label: 'Style' }, { label: 'Best for', color: '#00e676' }, { label: 'Watch out for', color: '#ff4757' }]}
      keys={['style', 'best', 'watch']}
      rows={[
        { style: 'Offset/limit', best: 'Small, static datasets; jumping to a specific page', watch: 'Slow at deep pages; skips/duplicates on live data' },
        { style: 'Cursor', best: 'Large or actively-changing datasets — the default choice', watch: 'Cannot jump to an arbitrary page; cursors may expire' },
        { style: 'Next-URL / Link header', best: 'APIs that hand you the whole next request already-built', watch: 'Format varies — body field vs Link header, check the docs' },
      ]}
    />
  )
}
