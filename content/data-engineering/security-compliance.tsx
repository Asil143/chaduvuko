// app/learn/data-engineering/security-compliance/page.tsx

import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Security and Compliance for Data Engineers | Chaduvuko',
  description:
    'Apply least-privilege security and privacy-aware data engineering. Understand GDPR and CCPA scope, request handling, breach duties, pseudonymisation and deletion verification.',
}

/* ─── Local components ───────────────────────────────────────────────────── */

function CodeBlock({ code, lang = 'python' }: { code: string; lang?: string }) {
  return (
    <pre style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '20px 24px',
      overflowX: 'auto',
      fontSize: 13.5,
      lineHeight: 1.75,
      fontFamily: 'var(--font-mono)',
      color: 'var(--text)',
      margin: '20px 0',
    }}>
      <code>{code}</code>
    </pre>
  )
}

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: 'var(--muted)',
      fontFamily: 'var(--font-mono)',
      marginBottom: 10,
    }}>
      {children}
    </div>
  )
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontSize: 'clamp(20px, 2.5vw, 28px)',
      fontWeight: 900,
      letterSpacing: '-1px',
      fontFamily: 'Syne, sans-serif',
      color: 'var(--text)',
      margin: '52px 0 16px',
    }}>
      {children}
    </h2>
  )
}

function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3 style={{
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text)',
      margin: '32px 0 10px',
      letterSpacing: '-0.3px',
    }}>
      {children}
    </h3>
  )
}

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontSize: 15,
      color: 'var(--muted)',
      lineHeight: 1.85,
      margin: '0 0 18px',
    }}>
      {children}
    </p>
  )
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: 'auto', margin: '20px 0' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h} style={{
                textAlign: 'left',
                padding: '10px 14px',
                borderBottom: '1px solid var(--border)',
                color: 'var(--text)',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                letterSpacing: '.06em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} style={{
                  padding: '10px 14px',
                  borderBottom: '1px solid var(--border)',
                  color: 'var(--muted)',
                  lineHeight: 1.6,
                  verticalAlign: 'top',
                }}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Card({ title, children, accent }: { title: string; children: React.ReactNode; accent?: string }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: `1px solid ${accent ? accent + '33' : 'var(--border)'}`,
      borderLeft: `3px solid ${accent ?? 'var(--accent)'}`,
      borderRadius: 10,
      padding: '20px 24px',
      margin: '18px 0',
    }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: accent ?? 'var(--accent)', marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  )
}

function ErrorBlock({ error, cause, fix }: { error: string; cause: string; fix: string }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid rgba(255,71,87,0.25)',
      borderLeft: '3px solid #ff4757',
      borderRadius: 10,
      padding: '18px 22px',
      margin: '18px 0',
    }}>
      <div style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        color: '#ff4757',
        marginBottom: 10,
        wordBreak: 'break-word',
      }}>
        {error}
      </div>
      <div style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 6 }}>
        <strong style={{ color: 'var(--text)' }}>Why it happens:</strong> {cause}
      </div>
      <div style={{ fontSize: 13.5, color: 'var(--muted)' }}>
        <strong style={{ color: 'var(--green)' }}>Fix:</strong> {fix}
      </div>
    </div>
  )
}

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function SecurityCompliancePage() {
  return (
    <LearnLayout
      title="Security and Compliance for Data Engineers"
      description="Apply least-privilege controls and privacy-aware pipeline design; verify data rights workflows without treating technical controls as legal advice."
      section="Data Engineering — Lesson 44"
      readTime="75 min"
    >

      {/* ── Last Verified ──────────────────────────────────────────────── */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        background: 'rgba(0,230,118,0.07)',
        border: '1px solid rgba(0,230,118,0.18)',
        borderRadius: 8,
        padding: '6px 12px',
        fontSize: 12,
        color: 'var(--green)',
        fontFamily: 'var(--font-mono)',
        marginBottom: 36,
      }}>
        <span style={{ fontSize: 9, opacity: 0.9 }}>✦</span>
        Engineering guidance — checked December 27, 2026; confirm current rules and applicability
      </div>

      {/* ── Why This Matters ───────────────────────────────────────────── */}
      <Para>
        A pipeline can be technically correct and still expose personal data through
        excessive permissions, uncontrolled copies, or an untested rights workflow.
        Security and privacy controls belong in the design, deployment, and recovery
        paths—not only in a policy document or an audit checklist.
      </Para>
      <Para>
        This lesson connects encryption, personal-data handling, access control, GDPR,
        and the California Consumer Privacy Act (CCPA, as amended by the CPRA) to
        concrete engineering work. The examples are not a legal determination that a
        particular law applies to an organization or request.
      </Para>

      <Callout type="tip">
        You don't need a law degree. You need to understand the rules well enough to ask
        the right questions and build systems that don't create problems for your company.
        Legal advice comes from lawyers. Pipeline design comes from you.
      </Callout>

      {/* ── 1. The threat model ────────────────────────────────────────── */}
      <H2>1. What You Are Actually Protecting Against</H2>

      <Para>
        Security is not abstract. As a data engineer you have three concrete threats to
        think about:
      </Para>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14, margin: '20px 0 30px' }}>
        {[
          {
            icon: '👤',
            title: 'Insider access',
            body: 'An overprivileged or compromised account can read or export data it does not need. Limit each identity, monitor sensitive access, and test the denied path.',
          },
          {
            icon: '🌐',
            title: 'External breach',
            body: 'An attacker who gains access to a broker or storage account may expose the retained data available to that identity. Limit retention and permissions as well as protecting data at rest.',
          },
          {
            icon: '📋',
            title: 'Regulatory audit',
            body: 'A reviewer asks whether a rights request met its verified scope and deadline. Show destination outcomes and replay/restore controls.',
          },
        ].map((item) => (
          <div key={item.title} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: '18px 20px',
          }}>
            <div style={{ fontSize: 24, marginBottom: 10 }}>{item.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>{item.title}</div>
            <div style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.7 }}>{item.body}</div>
          </div>
        ))}
      </div>

      {/* ── 2. Encryption ──────────────────────────────────────────────── */}
      <H2>2. Encryption — At Rest and In Transit</H2>

      <Para>
        Encryption is the first line of defence. There are two distinct problems: data
        being intercepted while it moves (in transit), and data being read from disk if
        storage is compromised (at rest). They require different solutions.
      </Para>

      <H3>Encryption in transit</H3>
      <Para>
        Any time data moves across a network — from your pipeline to a database, from Kafka
        producer to broker, from your API client to S3 — it must be encrypted using TLS
        (Transport Layer Security). Without TLS, anyone on the network path can read your
        data in plain text.
      </Para>

      <Table
        headers={['Component', 'How to enforce TLS']}
        rows={[
          ['PostgreSQL / libpq', 'Use sslmode=verify-full with a trusted CA and the expected hostname; require alone does not generally verify the hostname.'],
          ['Kafka', 'Configure listeners with SSL protocol. Set security.protocol=SSL on producers and consumers.'],
          ['HTTP APIs', 'Always use https://. Reject http:// connections at load balancer level.'],
          ['Azure Blob / ADLS', 'Enforce HTTPS-only traffic on storage account. Enabled by default — do not disable it.'],
          ['S3 (AWS)', 'Bucket policy with aws:SecureTransport = false → Deny. This blocks HTTP access.'],
          ['Cloud SQL / RDS', 'Enforce encrypted connections using the specific service and engine settings; configure clients to verify the server certificate and hostname.'],
        ]}
      />

      <Callout type="warning">
        TLS only protects data while it is moving. Once data lands in your database or
        object storage, transit encryption does nothing. You need separate encryption at
        rest for that.
      </Callout>

      <H3>Encryption at rest</H3>
      <Para>
        Encryption at rest means data stored on disk is encrypted. If someone steals the
        physical disk or gets unauthorized access to raw storage, they see ciphertext, not
        your customer records.
      </Para>
      <Para>
        Many managed services enable storage encryption by default, but behavior depends on
        the service and configuration. Verify the deployed service's setting and key
        controls. An authorized storage API or database identity may still receive
        plaintext, so encryption is not a substitute for access controls.
      </Para>

      <Table
        headers={['Key type', 'What it means', 'When to use it']}
        rows={[
          ['Provider-managed keys', 'The cloud provider manages the storage-encryption keys.', 'A common baseline. Confirm the service, account, and configuration actually enable it.'],
          ['Customer-managed keys', 'Your organization controls key policies, rotation settings, and selected lifecycle actions in KMS / Key Vault.', 'Use when a documented threat model, contract, or control requirement justifies the additional operations and recovery work. A key choice alone does not establish compliance.'],
          ['Client-side encryption', 'The client encrypts before sending; plaintext and keys can still be exposed to systems that process them.', 'Consider when the threat model justifies its key management, query and recovery costs.'],
        ]}
      />

      <H3>Column-level encryption for sensitive fields</H3>
      <Para>
        Full-disk encryption protects you if storage is stolen. It does not protect you
        from a legitimate database user running <code>SELECT email, phone FROM users</code>.
        For high-impact fields, consider field-level encryption, tokenisation, a
        restricted vault, or a combination of controls based on the threat model and
        query needs. Field-level encryption stores ciphertext in the database; only
        systems with the required key can decrypt it, which also changes search,
        joins, rotation, and recovery behavior.
      </Para>

      <CodeBlock lang="python" code={`# Column-level encryption with Python (Fernet symmetric encryption)
# Use this pattern when storing sensitive fields in your data warehouse

from cryptography.fernet import Fernet
import os

# Key should come from your secrets manager (AWS Secrets Manager, Azure Key Vault)
# NEVER hardcode keys in source code
ENCRYPTION_KEY = os.environ['COLUMN_ENCRYPTION_KEY']
fernet = Fernet(ENCRYPTION_KEY.encode())

def encrypt_field(value: str) -> str:
    """Encrypt a sensitive field before writing to the database."""
    if value is None:
        return None
    return fernet.encrypt(value.encode()).decode()

def decrypt_field(encrypted_value: str) -> str:
    """Decrypt a field when it needs to be read."""
    if encrypted_value is None:
        return None
    return fernet.decrypt(encrypted_value.encode()).decode()`} />

      <CodeBlock lang="python" code={`# In your pipeline:
row = {
    'user_id': 'U1234',
    'name': 'Jordan Lee',             # Personal data: apply the approved access policy
    'email': encrypt_field('jordan@example.com'),   # Sensitive — encrypt
    'phone': encrypt_field('+1 512-555-0142'),       # Sensitive — encrypt
    'ssn_last4': encrypt_field('5678'),             # Sensitive — encrypt
    'city': 'Austin',                 # May identify a person when combined with other data
}

# Key rotation: generate new key, decrypt with old, re-encrypt with new
# This is an operational concern — document your key rotation schedule`} />

      <Callout type="info">
        In a lakehouse, catalog or engine policies can restrict or mask column access,
        but masking is not the same as encrypting each field. Verify the actual
        storage, query-engine and key-management controls for your deployment.
      </Callout>

      {/* ── 3. PII handling ────────────────────────────────────────────── */}
      <H2>3. PII — Identifying and Handling Personal Data</H2>

      <Para>
        PII stands for Personally Identifiable Information — any data that can directly
        identify a person or, in combination with other data, identify a person. As a data
        engineer, your job is to know what PII your pipelines touch, where it goes, and
        how it is protected at every step.
      </Para>

      <H3>What counts as PII</H3>

      <Table
        headers={['Type', 'Examples', 'Risk level']}
        rows={[
          ['Direct identifiers', 'Full name, SSN number, driver\'s license number, passport, phone, email', 'High — identifies person directly'],
          ['Quasi-identifiers', 'Zip Code + birthdate + gender (can re-identify when combined)', 'Medium — risky in combination'],
          ['Sensitive or specially protected categories', 'Examples differ by law: GDPR Article 9 includes health, genetic, and certain biometric data and listed sensitive categories; CCPA defines sensitive personal information separately.', 'Use the applicable law’s definitions. Do not assume that GDPR Article 9 and CCPA sensitive-personal-information categories are identical.'],
          ['Derived data', 'Credit score, location history, behaviour profile built from raw data', 'High — still personal data even if derived'],
          ['Pseudonymous data', 'A token or identifier that needs separately protected additional information to attribute it to a person.', 'Treat it as personal data when the applicable law and context do so. A stable token or hash can remain linkable.'],
          ['Deidentified or anonymous data', 'Data assessed against the applicable law’s identifiability test and any statutory safeguards.', 'Do not infer anonymity from hashing, masking, removing names, or aggregation alone. Record the assessment and safeguards.'],
        ]}
      />

      <Callout type="info">
        A plain hash of an email or phone number is often guessable and can remain a
        stable join key. Under GDPR, pseudonymisation is a safeguard applied to personal
        data, not a synonym for anonymisation. California law has its own definitions
        and safeguards for pseudonymised and deidentified information. Keep any
        re-identification data separate and access-controlled; ask the privacy owner
        to assess the actual dataset and use.
      </Callout>

      <H3>The four things you must do with PII in pipelines</H3>

      <Card title="1 — Minimise" accent="#7b61ff">
        <Para>
          Only collect and store PII that you actually need. If your analytics pipeline
          only needs city-level location data, don't ingest lat/lon coordinates. If you
          need to count active users, use a hashed user_id, not the email address.
        </Para>
      </Card>

      <Card title="2 — Classify and tag" accent="#0078d4">
        <Para>
          Tag known personal-data fields in the catalogue and maintain coverage and
          freshness evidence. A tag inventory helps discovery but can miss unregistered
          copies, fields or consumers; reconcile it against other sources.
        </Para>
        <CodeBlock lang="sql" code={`-- Example: tagging in dbt schema.yml
models:
  - name: orders
    columns:
      - name: customer_email
        meta:
          pii: true
          pii_type: direct_identifier
          gdpr_relevant: true
          ccpa_relevant: true
      - name: customer_phone
        meta:
          pii: true
          pii_type: direct_identifier`} />
      </Card>

      <Card title="3 — Prefer synthetic data; protect approved test data" accent="#ff9900">
        <Para>
          Prefer generated fixtures. If an approved test requires production-derived data,
          minimize it and apply controls before the copy leaves the protected environment.
          A stable pseudonym may preserve joins, but it is still linkable and is not a
          substitute for authorization, access limits, or a privacy review.
        </Para>
        <CodeBlock lang="python" code={`# Data masking for dev/test environments
import hashlib
import hmac
import re

def pseudonymize(value: str, test_only_key: bytes) -> str:
    """Create a stable, linkable test token; this is not anonymisation."""
    if not value:
        return value
    if not test_only_key:
        raise ValueError("A separately managed test-only key is required")
    return hmac.new(test_only_key, value.encode(), hashlib.sha256).hexdigest()

def mask_email(email: str, test_only_key: bytes) -> str:
    """Preserve join behavior with a separately protected test-only key."""
    token = pseudonymize(email, test_only_key)[:16]
    return f"user_{token}@example.test"

def mask_phone(phone: str) -> str:
    """Keep format, replace digits with X except last 4."""
    digits = re.sub(r'\D', '', phone)
    return 'XXXXXX' + digits[-4:] if len(digits) >= 4 else 'XXXXXXXXXX'

def mask_ssn(ssn: str) -> str:
    """Standard SSN masking — show only last 4."""
    digits = re.sub(r'\D', '', ssn)
    return 'XXX-XX-' + digits[-4:] if len(digits) >= 4 else 'XXX-XX-XXXX'

# Prefer synthetic records. Keep test_only_key outside the dataset and production secrets.
# Stable pseudonyms remain linkable; never label them anonymous.`} />
      </Card>

      <Card title="4 — Control access" accent="#00e676">
        <Para>
          Analysts should not have raw access to the PII columns in your production tables.
          Use column masking policies (Databricks, Snowflake, BigQuery support this natively)
          so analysts see the masked value by default, and only privileged roles see the
          real value.
        </Para>
        <CodeBlock lang="sql" code={`-- Snowflake: column masking policy
CREATE OR REPLACE MASKING POLICY email_mask AS (val STRING)
RETURNS STRING ->
  CASE
    WHEN IS_ROLE_IN_SESSION('PII_UNMASKED_READER') THEN val
    ELSE CONCAT(LEFT(val, 2), '****@****.com')
  END;

-- Apply to the column
ALTER TABLE customers
  MODIFY COLUMN email
  SET MASKING POLICY email_mask;

-- Analyst sees: jo****@****.com
-- Separately approved PII_UNMASKED_READER sees the original value.
-- Partial masks remain potentially identifying; test inherited roles and other paths.`} />
      </Card>

      {/* ── 4. Access control ──────────────────────────────────────────── */}
      <H2>4. Access Control — RBAC and Least Privilege</H2>

      <Para>
        Access control is the answer to the insider threat. The principle is simple:
        every user and every system gets the minimum permissions they need to do their
        job — nothing more. This is called <strong>least privilege</strong>.
      </Para>

      <H3>Role-Based Access Control (RBAC)</H3>
      <Para>
        Instead of granting permissions to individual users, you define roles (Data
        Engineer, Analyst, Pipeline Service Account, Admin) and assign permissions to
        roles. Users are assigned to roles. When someone changes jobs, you change their
        role — not 47 individual permissions.
      </Para>

      <Table
        headers={['Role', 'Typical permissions']}
        rows={[
          ['Data Engineer', 'Use task-scoped deployment and debugging access. No routine blanket access to production PII, secrets, or every data layer.'],
          ['Analyst', 'Read approved reporting views; sensitive columns are masked or excluded unless a separate approved need exists.'],
          ['Pipeline Service Account', 'Read named sources and write named destinations only. No interactive login or unrelated policy/key administration.'],
          ['Privacy Request Approver', 'Review identity, applicable scope, exceptions, and destination plan; approval does not grant broad data access.'],
          ['Deletion Executor', 'Run an approved, narrowly scoped operation and report destination outcomes; no unrestricted platform administration.'],
          ['Platform Administrator', 'Time-bound, just-in-time access for defined tasks; separate routine administration from data access and audit review.'],
        ]}
      />

      <H3>Attribute-Based Access Control (ABAC)</H3>
      <Para>
        RBAC works well when roles are stable. ABAC is more fine-grained — access is
        granted based on attributes of the user, the data, and the context. For example:
        "an analyst can read customer data only if the customer's region matches the
        analyst's assigned region." BigQuery, Databricks Unity Catalog, and Apache Ranger
        all support ABAC-style row-level and column-level security.
      </Para>

      <CodeBlock lang="sql" code={`-- Row-level security in PostgreSQL
-- Illustrative role-bound policy. The application must authenticate the user
-- as this database role; do not trust a caller-controlled region setting.

CREATE ROLE analyst_northeast NOLOGIN;
GRANT USAGE ON SCHEMA analytics TO analyst_northeast;
GRANT SELECT ON analytics.customers TO analyst_northeast;

CREATE POLICY northeast_only ON analytics.customers
  TO analyst_northeast
  USING (region = 'northeast');

ALTER TABLE analytics.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics.customers FORCE ROW LEVEL SECURITY;

-- Keep application roles away from table ownership, superuser, and BYPASSRLS.
-- This assumes no broader permissive policy also grants rows; review every policy.
-- For many regions, use a protected entitlement mechanism and test its trust boundary.`} />

      <H3>Lab: prove each identity has only its required permissions</H3>
      <Para>
        Run this example only in a disposable PostgreSQL database with synthetic rows.
        The group roles express capabilities; the test logins are separate identities.
        In production, use your normal identity provider and connection controls instead
        of copying these local role names or authentication settings. Configure local
        test authentication outside the SQL; never embed a password in the lesson.
      </Para>
      <CodeBlock lang="sql" code={`-- Provision with a database administrator in a disposable database
CREATE SCHEMA raw;
CREATE SCHEMA analytics;

CREATE TABLE raw.customer_events (
  event_id text PRIMARY KEY,
  customer_key text NOT NULL,
  payload jsonb NOT NULL
);

CREATE TABLE analytics.customer_summary (
  customer_key text PRIMARY KEY,
  order_count bigint NOT NULL
);

CREATE ROLE pipeline_writer NOLOGIN;
CREATE ROLE analyst_reader NOLOGIN;
CREATE ROLE writer_test LOGIN;
CREATE ROLE analyst_test LOGIN;

GRANT pipeline_writer TO writer_test;
GRANT analyst_reader TO analyst_test;

REVOKE ALL ON SCHEMA raw, analytics FROM PUBLIC;
GRANT USAGE ON SCHEMA raw TO pipeline_writer;
GRANT USAGE ON SCHEMA analytics TO analyst_reader;
REVOKE ALL ON raw.customer_events, analytics.customer_summary FROM PUBLIC;
GRANT INSERT ON raw.customer_events TO pipeline_writer;
GRANT SELECT ON analytics.customer_summary TO analyst_reader;

INSERT INTO raw.customer_events VALUES ('event-1', 'synthetic-1', '{"kind":"test"}');
INSERT INTO analytics.customer_summary VALUES ('synthetic-1', 1);`} />
      <CodeBlock lang="sql" code={`-- Connect as analyst_test: the first query should succeed; the second must be denied.
SELECT * FROM analytics.customer_summary;
SELECT * FROM raw.customer_events;

-- Connect as writer_test: INSERT should succeed; SELECT must be denied.
INSERT INTO raw.customer_events VALUES ('event-2', 'synthetic-2', '{"kind":"test"}');
SELECT * FROM raw.customer_events;`} />
      <Para>
        Observe the actual database error for each denied query; do not infer access from
        a role name or a policy screenshot. Also test the effective permissions of service
        identities, inherited roles, object owners, and any administrative or break-glass
        path. Revoke broad inherited grants and set default privileges for future objects
        where appropriate.
      </Para>

      {/* ── 5. GDPR ────────────────────────────────────────────────────── */}
      <H2>5. GDPR — What Data Engineers Need to Know</H2>

      <Para>
        GDPR (General Data Protection Regulation) is an EU regulation in force since 2018.
        Article 3 covers processing in the context of an establishment in the Union,
        regardless of where the processing takes place, and certain processing by a
        non-EU controller or processor when it relates to offering goods or services to
        people who are in the Union or monitoring their behavior there. Citizenship or a
        database field saying “EU resident” is not, by itself, the territorial-scope test.
        The controller and privacy/legal owners determine applicability; engineers
        implement the approved handling and retain evidence that controls work.
      </Para>
      <Para>
        You don't need to read all 99 articles. As a data engineer, these are the 5 GDPR
        requirements that directly affect how you build pipelines.
      </Para>

      <div style={{ display: 'grid', gap: 14, margin: '20px 0' }}>
        {[
          {
            article: 'Right to Erasure (Art. 17)',
            what: 'Article 17 provides a right to erasure in specified circumstances and includes exceptions.',
            de_action: 'Inventory relevant systems and recipients, then implement the controller’s approved decision. Article 12 generally requires a response without undue delay and within one month; a permitted extension can add up to two months with notice. Do not turn that response period into a blanket instruction to rewrite every backup immediately.',
          },
          {
            article: 'Right to Access (Art. 15)',
            what: 'A data subject can request confirmation, access to their personal data, and the information listed in Article 15, subject to the law’s conditions.',
            de_action: 'Make it possible for the controller’s approved workflow to find and export relevant data in a clear form. A raw dump of every table is not automatically the required response; verify identity, scope, recipient systems, and applicable limits with the privacy owner.',
          },
          {
            article: 'Data Minimisation (Art. 5)',
            what: 'Only collect data that is necessary for the stated purpose.',
            de_action: 'Before ingesting a new field, confirm it has a documented business purpose. Remove unused columns from your pipelines. Don\'t land "everything" in the raw layer and decide later.',
          },
          {
            article: 'Purpose Limitation (Art. 5)',
            what: 'Purpose limitation and a lawful basis govern processing; consent is one possible basis, not a universal prerequisite.',
            de_action: 'Record the approved purpose and restrictions. Route a proposed new use, including model training, through the responsible privacy review before enabling the pipeline.',
          },
          {
            article: 'Data Breach Notification (Art. 33)',
            what: 'A controller notifies the competent supervisory authority without undue delay and, where feasible, within 72 hours of becoming aware, unless the breach is unlikely to risk people’s rights and freedoms. A processor notifies its controller without undue delay.',
            de_action: 'Escalate suspected incidents through the response plan and preserve evidence. The controller/privacy team decides notification; engineers should not treat 72 hours as a universal deadline for every incident or make the legal determination themselves.',
          },
        ].map((item) => (
          <div key={item.article} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: '18px 22px',
          }}>
            <div style={{
              fontSize: 13,
              fontWeight: 700,
              color: '#4285f4',
              fontFamily: 'var(--font-mono)',
              marginBottom: 6,
            }}>
              {item.article}
            </div>
            <div style={{ fontSize: 14, color: 'var(--text)', marginBottom: 6 }}>{item.what}</div>
            <div style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.7 }}>
              <strong style={{ color: 'var(--muted)' }}>Your pipeline responsibility:</strong> {item.de_action}
            </div>
          </div>
        ))}
      </div>

      <H3>Crypto-erasure — one possible design with strict preconditions</H3>
      <Para>
        Deleting a record from a data warehouse is easy. Deleting it from an immutable
        data lake with retained versions needs a lifecycle plan. Crypto-erasure may help when
        all relevant data is encrypted under controlled keys and no usable keys, plaintext
        copies or recovery paths remain. Deleting one key does not prove that every copy is
        erased. Validate the design and legal outcome through the responsible privacy process.
      </Para>
      <Para>
        In a production design, evaluate envelope encryption and the boundary at which data
        keys are scoped before considering per-person keys. A KMS key per end user can create
        quota, cost, mapping, and operations problems. Keep key identifiers and mappings
        separate from direct identifiers, and prove that every encrypted copy uses the
        intended key hierarchy.
      </Para>

      <CodeBlock lang="python" code={`# Conceptual AWS KMS lifecycle call, not a complete erasure implementation.
# Provision keys through reviewed infrastructure; do not put personal identifiers in
# KMS descriptions/tags or create one customer-managed key per person by default.

import boto3
kms = boto3.client('kms', region_name='us-east-1')

def schedule_key_deletion(key_id: str, pending_window_days: int = 30) -> dict:
    """
    Schedule a key lifecycle action; this does not verify data erasure.
    AWS KMS accepts a 7–30 day pending window. In PendingDeletion the key
    cannot perform cryptographic operations; deletion happens after the window
    and can be cancelled before it ends.
    """
    if not 7 <= pending_window_days <= 30:
        raise ValueError("AWS KMS pending window must be 7–30 days")
    return kms.schedule_key_deletion(
        KeyId=key_id,
        PendingWindowInDays=pending_window_days
    )

# Record the returned KeyState/DeletionDate against an opaque approved-request reference.
# Independently verify all keys, plaintext copies, caches, replicas and restore paths.`} />

      {/* ── 6. CCPA ──────────────────────────────────────────────── */}
      <H2>6. California Consumer Privacy Act (CCPA/CPRA)</H2>

      <Para>
        The California Consumer Privacy Act (CCPA), as amended by the California Privacy
        Rights Act (CPRA), gives covered California consumers specified privacy rights
        and imposes duties on businesses that meet the statutory definition. Applicability
        depends on current definitions, thresholds, exemptions, roles, and processing
        context—not simply on having a customer with a California address. Other state
        privacy laws have their own scope and requirements; do not treat the CCPA as a
        substitute for checking the law that applies to a particular system.
      </Para>

      <Callout type="info">
        CCPA applicability depends on statutory definitions, exemptions, business roles, and
        qualifying thresholds; monetary thresholds are adjusted. Check the <a href="https://cppa.ca.gov/regulations/">current CPPA statutes, rules and thresholds</a>
        rather than copying a historical dollar figure into an engineering policy.
      </Callout>

      <H3>Key concepts in CCPA for data engineers</H3>

      <Table
        headers={['CCPA Term', 'Plain meaning', 'Your pipeline implication']}
        rows={[
          ['Consumer', 'The California resident whose data is being processed (your user)', 'You must be able to identify all data for a given user_id across your systems'],
          ['Business', 'A defined legal role subject to statutory criteria and exemptions—not simply any company that stores a Californian’s data.', 'Confirm the organization’s role and applicability. Service-provider and contractor duties also depend on the law and written terms.'],
          ['Right to opt-out of sale/share', 'Consumers can opt out of having their data sold or shared for cross-context advertising', 'Pipelines must respect opt-out signals (e.g. Global Privacy Control) and stop sharing that user\'s data downstream'],
          ['Purpose and use limits', 'Notice, purpose, and use restrictions apply under the CCPA and its regulations.', 'Record approved uses and propagate opt-outs and other applicable restrictions to covered downstream sharing.'],
          ['Right to delete', 'A consumer may request deletion, subject to statutory exceptions and applicable procedures.', 'Route the verified request through the approved workflow. Identify covered destinations and recipients; do not assume every backup must be rewritten in place or that setting a key to NULL anonymises a record.'],
          ['Sensitive personal information', 'The CCPA defines this category and gives consumers a right to limit certain uses or disclosures, subject to exceptions.', 'Classify against the California definition and implement applicable limits; do not infer that every sensitive field has the same handling rule.'],
          ['Right to correct', 'A consumer may request correction of inaccurate personal information, subject to the law’s conditions.', 'Support approved corrections across relevant systems and preserve source-of-truth and audit semantics.'],
        ]}
      />

      <H3>GDPR vs CCPA — similarities and differences</H3>

      <Table
        headers={['Area', 'GDPR', 'CCPA/CPRA']}
        rows={[
          ['Scope', 'Article 3 establishment and specified offering/monitoring criteria', 'California consumers and covered businesses, subject to definitions, thresholds and exemptions'],
          ['Lawful basis / use rules', 'A lawful basis is required; consent is only one possible basis.', 'Notice, purpose limits, opt-out and other duties depend on the right, role, and processing context.'],
          ['Rights-response timing', 'Generally one month; an Article 12 extension of up to two additional months may apply with notice.', 'Generally 45 calendar days for covered requests; one extension of up to 45 more days may apply with notice. Check current rules and exceptions.'],
          ['Right to access', 'Yes — detailed Subject Access Request', 'Yes — right to know what categories and specific pieces of data are collected'],
          ['Data breach notification', 'A controller generally notifies the supervisory authority within 72 hours of awareness unless the breach is unlikely to risk people’s rights and freedoms; processors notify controllers without undue delay.', 'CCPA rights and California’s separate breach-notification statute are distinct. California Civil Code §1798.82 currently generally requires covered individual notices within 30 calendar days, with statutory delay exceptions. Other duties may also apply.'],
          ['Penalties', 'Depend on the infringed provision and statutory criteria', 'Consult current adjusted amounts and enforcement rules'],
          ['Governance requirements', 'A DPO is required only in specified cases; check Article 37 criteria.', 'Some covered businesses have risk-assessment duties from January 1, 2026; cybersecurity-audit certifications are phased from 2028–2030, and ADMT rules begin in 2027. Check the current CPPA regulations for applicability and transition dates.'],
          ['Cross-border transfer', 'Adequacy decisions or standard clauses may be relevant.', 'The CCPA does not create a GDPR-style adequacy regime; other privacy, security, contract, and sectoral requirements may still constrain a transfer.'],
        ]}
      />

      <Callout type="tip">
        Shared capabilities such as inventory, access controls and deletion propagation help
        implement several privacy regimes. They do not establish automatic compliance across
        jurisdictions: applicability, rights, exceptions, notices and contractual duties differ.
      </Callout>

      {/* ── 7. Compliance by design ────────────────────────────────────── */}
      <H2>7. Compliance by Design — A Practical Checklist</H2>

      <Para>
        Controls added after producers and consumers depend on a pipeline may require
        coordinated changes across storage, exports, access roles, and recovery paths.
        Use this checklist while designing any pipeline that touches personal data.
      </Para>

      <div style={{ display: 'grid', gap: 12, margin: '20px 0' }}>
        {[
          {
            phase: 'Before you build',
            checks: [
              'What personal data does this pipeline touch? List every field.',
              'What approved purpose and lawful basis apply? Do not assume consent is always required or that legitimate interest always applies.',
              'Which controller, processor, service-provider, or contractor roles and jurisdictions are in scope?',
              'Is there a simpler version of this data that achieves the same goal (minimisation)?',
              'Where will data be stored? Which region? Who has access?',
              'What retention and deletion rules have the responsible owner approved, including exceptions and restore paths?',
            ],
          },
          {
            phase: 'When you build',
            checks: [
              'TLS enforced on all connections — no plaintext data in transit.',
              'Encryption at rest enabled; choose key management from documented control, threat, and recovery requirements.',
              'PII columns tagged in the data catalogue.',
              'Use synthetic data in dev/test where possible; protect approved derived data because masking may remain linkable.',
              'Test warehouse masking policies and effective roles rather than assuming a default presentation.',
              'Access is role-based — no direct grants to individual users.',
              'Audit evidence records sensitive actions without copying unnecessary personal payloads.',
              'Rights-request workflows are tested for verification, approved scope, destinations, retries, and evidence.',
            ],
          },
          {
            phase: 'When you go live',
            checks: [
              'Retention controls are monitored; deletion and backup-restoration behavior are tested.',
              'Breach response runbook exists — know who to call and what to do.',
              'Data location documented — regulator can ask "where is this data stored?"',
              'Approved access/correction/deletion workflows are documented, tested, and routed to the responsible privacy owner.',
            ],
          },
        ].map((group) => (
          <div key={group.phase} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 10,
            padding: '20px 24px',
          }}>
            <div style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '.1em',
              textTransform: 'uppercase',
              color: 'var(--green)',
              fontFamily: 'var(--font-mono)',
              marginBottom: 14,
            }}>
              {group.phase}
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {group.checks.map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--green)', marginTop: 2, flexShrink: 0, fontSize: 13 }}>□</span>
                  <span style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.6 }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── 8. Audit logging ───────────────────────────────────────────── */}
      <H2>8. Audit Logging</H2>

      <Para>
        Audit logs can answer "which identity did what, to which resource, and when."
        They provide evidence for incident response and control testing, but a log entry
        alone does not prove that a request was legally applicable or fully completed.
        Capture enough context to investigate while avoiding unnecessary copies of
        personal data in the log itself.
      </Para>

      <CodeBlock lang="python" code={`# Minimal audit log event — write this to an immutable audit log table
# or a WORM (Write Once Read Many) log bucket

from datetime import datetime, timezone
import json

def log_audit_event(
    action: str,            # READ_PII, DELETE_RECORD, EXPORT_DATA, SCHEMA_CHANGE
    actor: str,             # authenticated principal or service-account identifier
    resource: str,          # table name, pipeline name, file path
    request_ref: str = None,  # opaque request reference; do not log raw personal data
    metadata: dict = None,  # any additional context
):
    event = {
        'timestamp': datetime.now(timezone.utc).isoformat(),
        'action': action,
        'actor': actor,
        'resource': resource,
        'request_ref': request_ref,
        'metadata': metadata or {},
    }
    # Write to immutable audit log — append only, no updates, no deletes
    # Options: Cloud Storage with object lock, dedicated audit table, CloudTrail, Azure Monitor
    print(json.dumps(event))  # Replace with your log sink

# Examples
log_audit_event('READ_PII', 'analyst_role', 'customers', metadata={'purpose': 'approved_support_workflow'})
log_audit_event('DELETE_REQUEST_COMPLETED', 'privacy_executor', 'customers', request_ref='req_opaque_7f31', metadata={'destinations_verified': 4})
log_audit_event('ACCESS_EXPORT', 'privacy_executor', 'orders', request_ref='req_opaque_7f32', metadata={'status': 'controller_review'})`} />

      <Callout type="warning">
        Separate the audit writer from routine pipeline identities, restrict changes to
        the evidence store, and monitor administrative access. No storage mode makes an
        audit trail infallible; document who can alter, retain, export, or delete it.
      </Callout>

      {/* ── 9. Secrets management ──────────────────────────────────────── */}
      <H2>9. Secrets Management — Never Hardcode Credentials</H2>

      <Para>
        This is one of the most common mistakes made by junior data engineers: database
        passwords, API keys, and storage account keys hardcoded in Python scripts or
        committed to Git. A secret in your Git history is a secret that was leaked — even
        if you delete the commit later, it may already be in a fork or a scan.
      </Para>

      <Table
        headers={['What not to do', 'What to do instead']}
        rows={[
          ['password = "Freshm@rt123!"', 'password = os.environ["DB_PASSWORD"]'],
          ['connection_string = "Server=...;Password=abc;"', 'Fetch from Azure Key Vault / AWS Secrets Manager at runtime'],
          ['API key hardcoded in Airflow DAG file', 'Airflow Variables or Connections (encrypted in Airflow metadata DB)'],
          ['Storage account key in ADF linked service definition', 'Use Managed Identity — no key at all. ADF authenticates via Azure AD.'],
          ['Credentials in Docker environment file committed to Git', '.env in .gitignore — inject via CI/CD secrets or Kubernetes secrets'],
        ]}
      />

      <CodeBlock lang="python" code={`# Fetching secrets from AWS Secrets Manager at runtime
import boto3
import json
import os
from urllib.parse import quote, urlencode

def get_secret(secret_name: str, region: str = 'us-east-1') -> dict:
    """Fetch a secret by name. Returns dict of key-value pairs."""
    client = boto3.client('secretsmanager', region_name=region)
    response = client.get_secret_value(SecretId=secret_name)
    return json.loads(response['SecretString'])

# In your pipeline
db_secret = get_secret('freshcart/prod/postgres')
connection_string = (
    f"postgresql://{quote(db_secret['username'], safe='')}:"
    f"{quote(db_secret['password'], safe='')}@{db_secret['host']}:"
    f"{db_secret['port']}/{quote(db_secret['dbname'], safe='')}?"
    + urlencode({'sslmode': 'verify-full', 'sslrootcert': os.environ['DB_CA_CERT']})
)
# Treat the resulting URI as a secret; do not print or log it. This example
# assumes a trusted DNS hostname; use a driver's connection parameters when
# host syntax or additional options require it.

# Azure equivalent: use DefaultAzureCredential + Key Vault
# from azure.keyvault.secrets import SecretClient
# from azure.identity import DefaultAzureCredential
# client = SecretClient(vault_url="https://kv-freshcart.vault.azure.net/", credential=DefaultAzureCredential())
# secret = client.get_secret("postgres-password").value`} />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section data-toc-kind="myth">
        <SectionTag>// Misconceptions</SectionTag>
        <H2>Five Misconceptions About Security and Compliance</H2>

        {[
          {
            wrong: '"Encryption at rest, which cloud providers enable by default, means our data is protected"',
            right: 'Section 2 is explicit that default encryption at rest only protects you if the physical storage is stolen — it does nothing against a legitimate database user running SELECT email, phone FROM users. That gap is exactly why column-level encryption exists for genuinely sensitive fields.',
          },
          {
            wrong: '"GDPR only applies to companies based in Europe"',
            right: 'GDPR Article 3 has specific establishment and offering/monitoring tests. A non-EU organization is not covered merely because a database contains a person described as an EU resident; assess the processing context and the person’s location for the relevant activity with the privacy owner.',
          },
          {
            wrong: '"Deleting a user\'s rows from the database satisfies a GDPR or CCPA deletion request"',
            right: 'A row-level DELETE is only one possible implementation step. The responsible owner determines the applicable right, scope, exceptions, recipients, and response; engineers inventory relevant destinations and test propagation, retained copies, and restore controls. The law does not translate into a universal instruction to rewrite every backup immediately.',
          },
          {
            wrong: '"If GDPR and CCPA seem similar, building for one automatically covers the other"',
            right: 'The regimes have different scope tests, roles, rights, exceptions, and response rules. Shared capabilities help implement controls, but the same architecture does not establish compliance with another law. Check the official rules and the organization’s approved interpretation.',
          },
          {
            wrong: '"Audit logging is a nice-to-have that can be added once the pipeline is stable"',
            right: 'Useful audit evidence should exist before an incident, but logs alone do not prove a request was applicable or completely fulfilled. Under GDPR, the 72-hour authority-notification rule applies to a controller when its conditions are met; processors notify controllers without undue delay. Incident responders—not pipeline code—make the notification decision.',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, padding: '20px 24px', marginBottom: 16,
          }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#ff4757', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      {/* ── 10. What this looks like at work ───────────────────────────── */}
      <section data-toc-kind="story">
        <H2>10. What This Looks Like at Work</H2>

        <Card title="Illustrative fintech scenario" accent="#00e676">
          <Para>
            Your first task might be: "We have a new CCPA compliance requirement — audit the
            raw layer and flag every column that contains personal data." You open the data
            catalogue, run a query across column names and sample values, and produce a
            spreadsheet with every PII field, its table, and its current protection status.
            That's a real day-one task, and it requires knowing what PII is.
          </Para>
        </Card>

        <Card title="Illustrative healthcare scenario" accent="#0078d4">
          <Para>
            Classify health information according to the applicable law and organization.
            HIPAA's scope depends on regulated entities and protected information, not merely
            a health-related field. Implement the approved risk assessment through access,
            audit, encryption and recovery controls. Customer-managed keys or a particular
            row-security model may be design choices rather than universal statutory mandates.
          </Para>
        </Card>

        <Card title="In an interview" accent="#7b61ff">
          <Para>
            "How would you handle a GDPR deletion request in your current architecture?"
            is a possible senior DE interview question. A strong answer covers: locating all
            records for the user_id across all layers, the deletion mechanism (hard delete
            vs crypto-erasure for the lake), updating aggregates if the user contributed to
            pre-computed tables, and logging the deletion with a timestamp and actor.
          </Para>
        </Card>
      </section>

      {/* ── Interview Prep ───────────────────────────────────────────── */}
      <section data-toc-kind="prep">
        <SectionTag>// Interview Prep</SectionTag>
        <H2>5 Interview Questions — With Complete Answers</H2>

        {[
          {
            q: 'Q1. Walk through how you would handle a GDPR right-to-erasure request in a pipeline that spans raw, silver, and gold layers plus backups.',
            a: `I would route the verified request to the controller/privacy owner first. That team determines whether the right applies, the covered data and recipients, any exception or retention obligation, and the response deadline. Article 17 is not an unconditional instruction to erase every copy in the same way.

As the engineer, I would use the data inventory and lineage to enumerate relevant source, raw, curated, derived, export, and recipient systems. I would execute the approved action through an idempotent workflow, record a per-destination status, verify affected records and dependent outputs, and retain a minimal evidence reference rather than another copy of the personal payload.

For versioned storage and backups, I would document how access is restricted, how a restore reapplies required decisions before data is released, and which retention or exception rules apply. Crypto-erasure is one possible design, not the default legal answer; it needs a complete key/plaintext inventory and a tested recovery path. An audit event supports evidence but does not by itself prove legal completion.`,
          },
          {
            q: 'Q2. Why is TLS (encryption in transit) not sufficient on its own to protect sensitive data?',
            a: `TLS protects data only while it's moving across a network — from a producer to a Kafka broker, from an API client to S3, from an application to a database. Section 2's Callout is direct about this: once data lands in storage, transit encryption does nothing for it anymore.

Two separate problems need two separate solutions. Encryption at rest protects data if the physical storage medium is compromised — someone gets unauthorized access to the disk or the storage account. But even encryption at rest doesn't stop a legitimate, authenticated database user from running a plain SELECT on sensitive columns — that's what column-level encryption is for, encrypting specific fields so only systems holding the decryption key can read the real value.

Use authenticated TLS and storage encryption alongside least-privilege access. Where the threat model justifies it, field-level encryption or tokenisation can add a separate boundary; its keys, processing services, query needs, rotation and recovery must be designed and tested. A masking policy is not the same control as field encryption.`,
          },
          {
            q: 'Q3. What is the difference between RBAC and ABAC, and when would you reach for each?',
            a: `RBAC (Role-Based Access Control) assigns permissions to roles — Data Engineer, Analyst, Pipeline Service Account — and users inherit permissions by being assigned to a role, per Section 4. It's simple to reason about and works well when access patterns are stable: an analyst either can or can't see a given table, full stop.

ABAC (Attribute-Based Access Control) is more fine-grained — access decisions incorporate attributes of the user, the data, and the context. Section 4's example is a regional restriction: an analyst can read customer data only when the customer's region matches the analyst's assigned region. RBAC alone can't express that condition without creating a separate role per region, which doesn't scale.

I'd default to RBAC for most of a data platform's access model since it's easier to audit and reason about, and reach for ABAC specifically where row-level or column-level conditions depend on data attributes rather than just the user's job function — regional data residency requirements are the most common real case I'd expect to hit.`,
          },
          {
            q: 'Q4. A regulator asks you to prove a specific user\'s data was deleted within the required window. What evidence do you actually need?',
            a: `First, I would confirm with the controller/privacy owner which law, request, scope, deadline, and exceptions apply. I would not assume that every regulator request uses the same clock or that an internal key-scheduling event is proof of erasure.

For the approved workflow, I would produce a minimal evidence bundle: an opaque request reference, approval and scope version, destination/task inventory, timestamps and outcomes for each action, failed/retried tasks, verification results, and any approved exception or retention reason. Evidence should show how restore/replay controls prevent an erased record from silently returning, without copying the deleted payload into the audit log.

For a crypto-erasure design, I would distinguish the request time, key-disable/scheduling time, and confirmed key-deletion state, then check all key copies, plaintexts, replicas, exports, caches, and recovery paths. The responsible privacy/legal owner interprets whether the evidence satisfies the applicable obligation.`,
          },
          {
            q: 'Q5. When might crypto-erasure be considered for a data lake, and what must be verified before relying on it?',
            a: `Crypto-erasure is a possible technical control when the relevant data was encrypted before storage under keys whose lifecycle is actually controlled by the organization. It is not a standard legal answer for GDPR requests, and selecting it does not decide whether Article 17 applies or whether an exception permits retention.

I would map every ciphertext copy to its key hierarchy, including wrapped data keys, replicas, exports, caches, backups, and disaster-recovery copies. I would verify that no usable key or plaintext copy remains and test how restore and replay procedures apply the approved request before data becomes available again.

For AWS KMS specifically, scheduling deletion moves a key to PendingDeletion and makes it unavailable for cryptographic operations during the waiting period; the key is not deleted until that period ends, and deletion can be cancelled before then. Record the state transition accurately, restrict who can schedule or cancel it, and have the privacy owner review whether the complete design supports the organization’s decision.`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 12, padding: '24px 28px', marginBottom: 20,
          }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', marginBottom: 14, lineHeight: 1.4 }}>
              {item.q}
            </div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.85, whiteSpace: 'pre-line' }}>
              {item.a}
            </div>
          </div>
        ))}
      </section>

      {/* ── Common Mistakes ───────────────────────────────────────────── */}
      <section data-toc-kind="plain">
        <SectionTag>// Common Mistakes</SectionTag>
        <H2>Mistakes Beginners Make Constantly</H2>

        {[
          {
            q: 'Assuming default cloud encryption at rest means sensitive fields don\'t need column-level encryption',
            a: 'Storage encryption alone does not stop an authorized but overprivileged SELECT. Apply least privilege and choose field encryption, tokenization, masking or other controls from the threat model, while testing key access and alternative query paths.',
          },
          {
            q: 'Treating "the data was deleted from the warehouse table" as equivalent to a completed GDPR erasure request',
            a: 'Section 5 and Interview Prep Q1 distinguish a table operation from the controller\'s full decision. Inventory the destinations and recipients in scope, verify approved actions and derived outputs, and test restore/replay controls. Do not assume every backup must be rewritten immediately or that a SQL NULL is anonymous.',
          },
          {
            q: 'Hardcoding a credential "just for now" during development with a plan to move it to a secrets manager later',
            a: 'Section 9 is explicit that a secret committed to Git is a secret that was leaked, even after the commit is deleted — it may already be in a fork or an automated scan. There is no safe "temporary" hardcoded credential; use environment variables or a secrets manager from the first commit.',
          },
          {
            q: 'Building a pipeline that touches personal data first, and only thinking about compliance requirements once it\'s in production',
            a: 'Retrofitting controls can require changes across producers, derived tables, exports, access roles, backups, and downstream contracts. Use the "Before you build" checklist to identify owners, approved purposes, access boundaries, and deletion/restore behavior while those system boundaries are still being designed.',
          },
          {
            q: 'Assuming GDPR-level compliance automatically satisfies CCPA, or vice versa, without checking the specific differences',
            a: 'Section 6 compares scope, roles, rights, exceptions, and response periods. Shared infrastructure can support multiple regimes, but the privacy owner must confirm each applicable law and its current requirements.',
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

      {/* ── Errors you'll hit ──────────────────────────────────────────── */}
      <section data-toc-kind="plain">
        <H2>Errors You'll Hit</H2>

        <ErrorBlock
          error="SSL connection has been closed unexpectedly / SSL SYSCALL error"
          cause="The database requires an SSL connection (sslmode=require) but the client tried to connect without SSL, or the certificate validation failed."
          fix="For libpq clients, use sslmode=verify-full with the correct sslrootcert and expected hostname to authenticate the server as well as encrypt traffic. sslmode=require alone does not generally establish hostname verification. Investigate unexpected disconnects separately."
        />

        <ErrorBlock
          error="botocore.exceptions.ClientError: An error occurred (AccessDeniedException) when calling the GetSecretValue operation"
          cause="Your pipeline's IAM role does not have secretsmanager:GetSecretValue permission for this secret. Or the resource policy on the secret excludes your role."
          fix="Attach a policy granting secretsmanager:GetSecretValue on the specific secret ARN to your pipeline's execution role. Check both the role policy and the secret's resource-based policy."
        />

        <ErrorBlock
          error="cryptography.fernet.InvalidToken"
          cause="Trying to decrypt data with a different key than the one used to encrypt it. Commonly happens after key rotation if old encrypted data is not re-encrypted before switching keys."
          fix="During key rotation, decrypt all existing data with the old key and re-encrypt with the new key before retiring the old key. Keep old key active until migration is complete."
        />

        <ErrorBlock
          error="OperationalError: SSL error: certificate verify failed"
          cause="The SSL certificate presented by the server does not match the CA certificate your client is using to verify it. Common when moving between environments (dev uses self-signed, prod uses a proper CA)."
          fix="Provide the correct CA certificate bundle. In cloud databases (RDS, Cloud SQL), download the CA cert from the cloud provider's documentation page and reference it in the connection config."
        />

        <ErrorBlock
          error="Policy evaluation denied access — explicit deny in a bucket policy (S3)"
          cause="A bucket policy contains a Deny statement for aws:SecureTransport = false (HTTP requests). Your pipeline or tool is sending an HTTP request to the bucket instead of HTTPS."
          fix="Ensure your S3 client is configured to use HTTPS (the default in modern SDKs). If using a third-party tool, check for an http:// prefix in the bucket endpoint configuration."
        />
      </section>

      {/* ── Key takeaways ──────────────────────────────────────────────── */}

      <DEWorkshop title="Prove access is denied and deleted data stays deleted"
        objective="Test security controls and trace a deletion request across stored, derived and restored copies."
        prerequisites="Dataset ownership, lineage, service identities, encryption and retention policy. Use synthetic records only.">
        <p>Create one synthetic customer record and map every place it can travel: source, landing, tables, logs, exports, caches and backups. Then test permissions using the actual identities. A policy document or an encrypted disk does not prove that an overprivileged query cannot read personal data.</p>
        <WorkshopCode>{`Identity                Allowed                          Must be denied
Ingestion service       Write approved landing prefix    Read unrelated customer datasets
Transformation service  Read inputs; write staging       Change access policies
Analyst                 Read approved masked view        Read raw personal fields
Deletion operator       Execute approved deletion flow   Unrestricted platform administration
Audit reader            Inspect operation evidence       Read full deleted record payloads`}</WorkshopCode>
        <p>Hashing an email or stable identifier usually creates a pseudonymous join key, not an anonymous dataset. Guessed inputs, linkage and retained mappings can identify a person. Classify derived identifiers and embeddings as carefully as obvious names when they retain such linkage.</p>
        <h3>Practice: verify the complete deletion path</h3>
        <p>Run a synthetic deletion, then replay an old input and restore an older backup in an isolated test. Explain what prevents the customer from reappearing in current outputs.</p>
        <WorkshopCode>{`-- Disposable PostgreSQL exercise. Store no names, emails, or deleted payloads here.
CREATE SCHEMA privacy;
REVOKE ALL ON SCHEMA privacy FROM PUBLIC;

CREATE TABLE privacy.request_destination (
  request_ref text NOT NULL,
  destination text NOT NULL,
  approval_ref text NOT NULL,
  PRIMARY KEY (request_ref, destination)
);

CREATE TABLE privacy.deletion_task (
  request_ref text NOT NULL,
  destination text NOT NULL,
  status text NOT NULL CHECK (status IN ('pending', 'completed', 'failed', 'verified')),
  attempt_count integer NOT NULL DEFAULT 0 CHECK (attempt_count >= 0),
  verified_at timestamptz,
  evidence_ref text,
  PRIMARY KEY (request_ref, destination),
  FOREIGN KEY (request_ref, destination)
    REFERENCES privacy.request_destination (request_ref, destination),
  CHECK (status <> 'verified' OR (verified_at IS NOT NULL AND evidence_ref IS NOT NULL))
);

INSERT INTO privacy.request_destination VALUES
  ('demo-req-1', 'warehouse', 'approved-scope-v1'),
  ('demo-req-1', 'object-store', 'approved-scope-v1'),
  ('demo-req-1', 'analytics-export', 'approved-scope-v1');

-- Simulate one verified destination and one failed attempt; leave one task absent.
INSERT INTO privacy.deletion_task
  (request_ref, destination, status, attempt_count, verified_at, evidence_ref)
VALUES
  ('demo-req-1', 'warehouse', 'verified', 1, now(), 'test-evidence-001'),
  ('demo-req-1', 'object-store', 'failed', 1, NULL, 'test-failure-001');

-- This returns failed, pending, unverified, or missing tasks for approved destinations.
SELECT d.destination, COALESCE(t.status, 'missing_task') AS status
FROM privacy.request_destination AS d
LEFT JOIN privacy.deletion_task AS t
  ON t.request_ref = d.request_ref
 AND t.destination = d.destination
WHERE d.request_ref = 'demo-req-1'
  AND (t.status IS DISTINCT FROM 'verified'
       OR t.verified_at IS NULL
       OR t.evidence_ref IS NULL);`}</WorkshopCode>
        <p>The query should return the failed object-store task and the missing analytics-export task. Retry failed work idempotently, add destination-specific verification evidence, and rerun the query; an empty result means the ledger is complete, not that the external system is truthful. Verify each destination independently and test old-input replay and isolated backup restoration.</p>
        <WorkshopAnswer>
          <p>Use a governed request ledger with an opaque request reference and one idempotent task per approved destination. The privacy owner supplies the approved scope; the engineering workflow records pending, completed, failed, and verified states without copying the deleted payload into audit logs.</p>
          <p>Verify current table versions, object versions, exports, recipient systems, and downstream outputs. Restore an older backup in isolation and confirm the required deletion/suppression is reapplied before serving data. Record the test inputs, destination checks, timestamps, and evidence references so a reviewer can reproduce the result.</p>
          <p>Crypto-erasure is one possible design only when the complete key hierarchy, plaintext copies, caches, replicas, exports, and recovery paths are covered. A scheduled key deletion is not a completed deletion event. Legal applicability, response periods, exceptions, and retention decisions come from the responsible privacy process; no single control set establishes compliance in every jurisdiction.</p>
        </WorkshopAnswer>
        <p>Official references: <a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng">GDPR (Articles 3, 4, 12, 17, 19 and 33)</a>, <a href="https://www.oag.ca.gov/privacy/ccpa">California DOJ consumer-rights guidance</a>, <a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=1798.82.&lawCode=CIV">California Civil Code §1798.82</a>, <a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=1798.140.&lawCode=CIV">California Civil Code §1798.140 definitions</a>, <a href="https://cppa.ca.gov/regulations/">current CPPA laws, regulations and thresholds</a>, <a href="https://cppa.ca.gov/announcements/2025/20250923.html">CPPA regulation timelines</a>, <a href="https://www.postgresql.org/docs/current/libpq-ssl.html">PostgreSQL libpq certificate verification</a>, and <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_ScheduleKeyDeletion.html">AWS KMS key-deletion behavior</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Encryption in transit (TLS) and at rest are separate problems — you need both.',
        'PII is any data that can identify a person, directly or in combination. Tag it, minimise it, mask it in dev, and control access to it in prod.',
        'GDPR and CCPA define different scopes, roles, rights, exceptions, and response duties. Shared engineering controls help, but a privacy owner must determine which rule applies.',
        'Pseudonymisation does not automatically make data anonymous. Keep linkage material separate, restrict it, and assess the applicable legal standard and context.',
        'Deletion workflows need approved scope, destination-level evidence, retry handling, and tested restore/replay behavior; do not assume every backup must be rewritten immediately.',
        'Crypto-erasure is a conditional design choice. Verify all keys, plaintext copies, replicas, exports, caches, and recovery paths; scheduling key deletion is not the same as confirming deletion.',
        'Audit logs provide evidence but do not prove a request was applicable or complete. Minimise logged personal data and protect the evidence store.',
        'Never hardcode credentials. Use environment variables in dev, secrets managers in production, and managed identities where the cloud supports them.',
        'Build privacy and least-privilege controls into design, deployment, and recovery; retrofits can cross many systems and teams.',
      ]} />

    
      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 45 builds on these controls with distributed-systems concepts such as consistency, replication, fault tolerance, and recovery boundaries.
        </p>
        <Link href="/learn/data-engineering/distributed-systems" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>Lesson 45 → Distributed Systems for Data Engineers</Link>
      </div>
    </LearnLayout>
  )
}
