import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Data Contracts and Schema Evolution | Chaduvuko',
  description: 'Specify producer-consumer meaning and delivery guarantees, test format-specific compatibility, validate boundaries, and migrate schemas without breaking readers or replay.',
}

const SectionTag = ({ text }: { text: string }) => <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 10 }}>{text}</div>
const SectionTitle = ({ children }: { children: React.ReactNode }) => <h2 style={{ fontSize: 'clamp(20px,2.5vw,28px)', fontWeight: 900, letterSpacing: '-1px', color: 'var(--text)', marginBottom: 18, fontFamily: 'var(--font-display)', lineHeight: 1.2 }}>{children}</h2>
const Para = ({ children }: { children: React.ReactNode }) => <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.9, marginBottom: 20 }}>{children}</p>
const CodeBox = ({ children, language = 'text' }: { children: string; language?: string }) => <div style={{ marginBottom: 22 }}><div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>{language}</div><pre style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '18px 22px', overflowX: 'auto', fontSize: 13, lineHeight: 1.8, color: 'var(--text)', fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap' }}><code>{children}</code></pre></div>
const Table = ({ rows }: { rows: string[][] }) => <div style={{ overflowX: 'auto', marginBottom: 24 }}><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}><thead><tr>{['Change', 'Consumer impact', 'Safer rollout'].map(x => <th key={x} style={{ textAlign: 'left', padding: 10, color: 'var(--muted)', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>{x}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} style={{ padding: 10, color: 'var(--text)', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{cell}</td>)}</tr>)}</tbody></table></div>

export default function DataContractsModule() {
  return (
    <LearnLayout title="Data Contracts and Schema Evolution" description="Specify producer-consumer meaning and delivery guarantees, test format-specific compatibility, validate boundaries, and migrate schemas without breaking readers or replay." section="Data Engineering — Lesson 41" readTime="75 min">
      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 01 — Make Expectations Explicit" />
        <SectionTitle>A Data Contract Is an Agreement, Not Just a Schema File</SectionTitle>
        <Para>Prerequisites: understand tables, schemas, keys, data quality, event records, and the difference between a producer and a consumer. A data contract makes their expectations explicit: what a record means, its fields and types, valid constraints, event-time semantics, delivery and replay behavior, ownership, privacy classification, and how changes are communicated. A schema captures structure, but it does not by itself state that an amount is in paise, that a timestamp is UTC, or that a record represents a settled payment rather than an attempted one.</Para>
        <Para>A contract is not one universally standardized file format. It may be represented by schemas, catalog metadata, CI policy, service-level objectives, and operating procedures. The contract is useful only when producer and consumer owners can identify the authoritative version, test it at the right boundaries, and agree what happens when observed data or a proposed change violates it.</Para>
        <Para>For a fictional payment pipeline, a producer could publish a payment event while analytics and fraud consumers read it independently. If the producer changes <code>amount</code> from integer paise to decimal rupees without coordination, both payloads can remain syntactically valid while producing totals that differ by a factor of 100. A useful contract captures units, currency, nullability, identifiers, event meaning, delivery guarantees, compatibility policy, and the supported evolution process.</Para>
        <Callout label="Learning objective" type="info">By the end, you should be able to write a small semantic contract, distinguish reader/writer compatibility directions, classify a change by actual consumer impact, plan an expand-migrate-contract rollout, and define evidence for validation, replay, rollback, and retirement.</Callout>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 05A — Table Contracts and dbt" />
        <SectionTitle>Database Contracts Need Adapter-Specific Enforcement</SectionTitle>
        <Para>For a table or dbt model, a contract should declare each returned column, a warehouse-executable type, ordering where it is part of the producer/consumer interface, constraints where the adapter supports and enforces them, and the migration behavior for new, renamed or removed columns. dbt model contracts compare configured column names and types to the model result and can include supported constraints. Constraints such as primary, foreign and unique keys are adapter-dependent: a platform may store metadata but not reject violations. The contract proves only the properties it actually enforces.</Para>
        <CodeBox language="yaml">{`models:
  - name: payments_settled
    config:
      contract:
        enforced: true
    columns:
      - name: payment_id
        data_type: varchar
        constraints:
          - type: not_null
      - name: amount_minor
        data_type: bigint
        constraints:
          - type: not_null
      - name: currency
        data_type: varchar
        constraints:
          - type: not_null
      - name: settled_at
        data_type: timestamp
        constraints:
          - type: not_null`}</CodeBox>
        <Para>Specify precision and scale for decimal types instead of relying on a warehouse or adapter default. In SQL, <code>numeric</code> without an explicit scale can silently behave differently across an adapter or platform. Contract enforcement can also order columns or require the returned result to match the YAML exactly. It does not make an enum closed, a currency scale accurate, or a ledger row complete. Add semantic tests, reconciliation, freshness and lineage separately.</Para>
        <Callout label="Contract enforcement is not a database constraint claim" type="warning">Before promising uniqueness or referential integrity, verify the target adapter's support and enforcement matrix. dbt may define a constraint in metadata while the warehouse does not prevent an invalid row; a generic test or application-side boundary may still be the only executable check.</Callout>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 05B — Contract CI as a Mixed-Version Exercise" />
        <SectionTitle>Test the Proposal, the Writer, and the Reader Together</SectionTitle>
        <Para>A schema check in CI should use representative old, candidate, and newest writer/reader schemas. It should include the retained replay horizon, direct consumers, external JSON or Protobuf behavior, and the actual format serializer. A passing registry registration does not replace application fixtures, because a registry result is a structural policy result while a consumer test proves application behavior.</Para>
        <CodeBox language="python">{`scenarios = [
    ("v1 writer -> v2 reader", "pass"),
    ("v2 writer -> v1 reader", "pass"),
    ("archived v0 writer -> v2 reader", "pass"),
    ("v2 writer -> external JSON v1 reader", "pending"),
]

blocked = [
    name
    for name, result in scenarios
    if result != "pass"
]

print("blocked_deploys=", blocked)
if blocked:
    raise SystemExit("contract CI: execute the external-reader rollout before producer release")`}</CodeBox>
        <Para>The CI gate should fail closed for a required compatibility pair, block only the affected producer/consumer release, preserve the evidence of the reader/writer pair, and publish a clear next action. “Blocked” is useful only if the runbook identifies the side that must deploy first and the rollback path if the rollout stalls. Add the contract version, schema subject or model name, serializer version, consumer version and replay fixture ID to the job result.</Para>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 06 — Interview and Incident Preparation" />
        <SectionTitle>Five Schema Evolution Questions With Complete Answers</SectionTitle>
        <div style={{ display: "grid", gap: 16 }}>
          {[
            {
              q: "What is the difference between backward, forward, full, and transitive compatibility?",
              a: "Backward means a new reader can read old retained data. Forward means an old reader can read new retained or live data. Full means the checked pairing supports both directions. Transitive modes check against the configured history of earlier versions instead of only the latest adjacent version. The exact result depends on the format and registry implementation.",
            },
            {
              q: "When does a field addition break an application?",
              a: "It can break a strict reader, a JSON/Protobuf mapping, a SQL named-column contract, or a report that assumes exact object shape even if the registry calls the addition backward compatible. Unknown fields, null/default semantics, and consumer code determine whether the structural result is usable.",
            },
            {
              q: "How do you roll out a unit or type change?",
              a: "Treat it as semantic and usually breaking. Add a named replacement field, retain the old field, prepare old/new readers, dual-write only if conversion is deterministic, reconcile exact values and keys, backfill with checkpoints, switch consumers, and remove the legacy field only after replay and rollback evidence.",
            },
            {
              q: "How does dbt model-contract enforcement differ from data-quality tests?",
              a: "An enforced dbt contract compares the model result with declared column names, types and supported warehouse constraints. Data-quality tests can check grain, relationships, freshness or business ranges that the contract does not encode. Both need to be selected and wired to the publication decision.",
            },
            {
              q: "What must a schema rollback plan contain?",
              a: "Stop rules, producer and consumer version pairs, the old/new representations, retry and replay checkpoints, conflict resolution, exact reconciliation evidence, data-repair or backfill work, and a retirement window. Rolling back code does not restore a lossy conversion or deleted source field.",
            },
          ].map((item, i) => (
            <div key={i} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "18px 20px" }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: "var(--text)", marginBottom: 8 }}>{item.q}</div>
              <Para>{item.a}</Para>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 07 — Common Mistakes and Errors" />
        <SectionTitle>Mistakes and Fixes That Show Up in Production</SectionTitle>
        {[
          {
            mistake: "Assuming a passing registry compatibility check proves every consumer is safe.",
            fix: "Run representative reader/writer fixtures, external serializer tests, SQL/report consumers and replay history. The registry result does not prove application semantics or a successful deployment.",
          },
          {
            mistake: "Renaming a field and changing its unit in one release.",
            fix: "Separate structural rename from semantic conversion. Add and reconcile the replacement, document currency and scale, and keep the old field until usage and replay evidence supports retirement.",
          },
          {
            mistake: "Using a binary float to convert money or paise.",
            fix: "Use integer minor units or an exact decimal representation. Compare exact totals and retain currency context; do not infer scale from a number alone.",
          },
          {
            mistake: "Closing a JSON object with additionalProperties: false in a composed schema.",
            fix: "Check the selected draft and composition keywords. In Draft 2020-12, understand additionalProperties versus unevaluatedProperties and validate the exact composed schema with the target validator.",
          },
          {
            mistake: "Reusing a deleted Protobuf field number or name where JSON is serialized.",
            fix: "Keep deleted numeric field numbers and, where relevant, names reserved. Test old binary and ProtoJSON readers and retained messages; reusing a reserved identifier risks reinterpreting historical data.",
          },
          {
            mistake: "Rewriting a table backfill and rerunning it without checkpoints or retry evidence.",
            fix: "Partition work by a stable range/key, preserve source and code versions, make each update idempotent, reconcile missing/mismatched values, and resume from the last verified checkpoint.",
          },
        ].map((item, i) => (
          <div key={i} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "18px 20px", marginBottom: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: "var(--text)", marginBottom: 6 }}>✕ {item.mistake}</div>
            <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.8 }}>✓ {item.fix}</div>
          </div>
        ))}
        <CodeBox language="text">{`Avro missing-default error
Cause: the reader requires a field that the old writer omits and no reader default is supplied. A nullable union alone does not provide a default.
Fix: add a semantics-appropriate default, test archived writer fixtures, and publish the new reader before the producer if using backward compatibility.

Protobuf renamed JSON field
Cause: binary field names and numbers have different compatibility behavior; JSON names can be external-facing.
Fix: reserve or rename explicitly, test the ProtoJSON mapping, and update clients that name the field.

JSON Schema composed-object rejection
Cause: additionalProperties: false only sees properties in the same schema object in common drafts.
Fix: use the appropriate unevaluatedProperties or scope-aware design and validate the exact composed schema draft.

Backfill mismatch
Cause: currency, scale, timezone, source version or correction timing is not defined in the migration.
Fix: stop changing output, isolate source ranges, use exact arithmetic, and reconcile missing and mismatched rows before switching.

dbt contract mismatch
Cause: the adapter does not enforce every declared constraint or the query result has an implicit type/coercion.
Fix: verify the installed adapter's contract support and constraints, pin explicit precision/scale, and add executable quality checks for business invariants.`}</CodeBox>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 02 — Contract Surface" />
        <SectionTitle>Include Semantics, Quality, and Ownership</SectionTitle>
        <Para>Useful contract fields include stable identifiers, data types, required/optional status, units and currency, enumerations or ranges where meaningful, event-time meaning and timezone, allowed lateness, delivery cadence, duplicate and ordering behavior, privacy classification, producer and consumer owners, freshness objectives, retention or replay expectations, and change-notification rules. State the population and measurement window for a quality promise; “complete” or “fresh” is not operationally testable without an expected interval and a named clock.</Para>
        <Para>Separate machine-enforced rules from decisions that need a human owner. A field-level schema can check that <code>amount_minor</code> is an integer, while it cannot establish that a producer used the correct currency conversion unless the business definition and a trusted reconciliation source are also known. A contract should link these promises to the validator, monitor, review process, and violation response rather than imply that writing YAML enforces them.</Para>
        <CodeBox language="json">{`{
  "name": "payments.settled",
  "version": 1,
  "owner": "payments-platform",
  "consumers": ["analytics", "fraud"],
  "event_time": {"field": "settled_at", "timezone": "UTC", "meaning": "payment settlement time"},
  "fields": {
    "payment_id": {"type": "string", "required": true, "meaning": "stable business identifier"},
    "amount_minor": {"type": "integer", "required": true, "meaning": "amount in currency minor units"},
    "currency": {"type": "string", "required": true, "allowed_values": ["INR", "USD"]},
    "customer_id": {"type": "string", "required": false, "classification": "restricted", "meaning": "omit when unknown; if present it must be non-empty"},
    "settled_at": {"type": "string", "format": "date-time", "required": true, "meaning": "settlement time in UTC"}
  },
  "delivery": {
    "cadence": "event-driven",
    "duplicates_possible": true,
    "ordering": "not guaranteed across partitions",
    "consumer_must_deduplicate": true,
    "replay_window": "documented by the platform owner"
  },
  "unknown_fields": "preserve raw event; alert owner; quarantine pending review",
  "change_policy": {"compatibility": "backward for this example", "owner_approval_required": true}
}`}</CodeBox>
        <Para>This is an illustrative contract document, not a standard format or a claim that the named consumers use this exact policy. In a real contract, define how the version identifier maps to immutable schema artifacts, whether the replay promise is guaranteed, who can approve a change, and where decisions are recorded. A contract may be represented in a schema registry, repository file, catalog, or platform API. The important part is that code review, validation, ownership, and consumer communication use the same source of expectations instead of maintaining conflicting copies.</Para>
        <Callout label="Promises need measurable definitions" type="warning">“Delivered within five minutes” needs a start event, end event, clock and percentile or population rule. “Exactly once” needs a named boundary and failure model. “Unique payment ID” needs a scope and retention window. Avoid putting broad guarantees in a contract unless the implementation can measure and uphold them.</Callout>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 03 — Compatibility Is Directional" />
        <SectionTitle>Ask Which Readers and Writers Must Continue to Work</SectionTitle>
        <Para>Compatibility is a relationship between a particular writer schema, a particular reader schema, a serialization format, and the data each side actually produces or consumes. In the common Schema Registry terminology used below, backward compatibility asks whether a new reader can read data written with the previous schema; forward compatibility asks whether the previous reader can read data written with the new schema; full compatibility checks both directions. A transitive policy also checks against a configured history of earlier versions instead of only the latest version. These labels describe structural resolution rules, not business correctness.</Para>
        <Para>Deployment order follows the direction you require. If new readers must consume retained old records, deploy and test those readers before depending on new producer output. If old readers must continue consuming new output, test that exact pairing before the producer rollout. For replay, include the oldest writer version that can still appear in retained logs or files. A compatibility setting is not proof that every application version, transform, SQL query, or external consumer behaves correctly.</Para>
        <Table rows={[
          ['Add an optional field', 'May be safe only when old readers tolerate unknown fields and new readers can handle old records where it is absent.', 'Check both reader directions and the format default/null rules; deploy readers before producers when required.'],
          ['Remove or rename a required field', 'Can break deployed readers, named-field lookup, and historical replay.', 'Introduce a replacement, dual-read/write with an explicit precedence rule, migrate consumers, then retire after usage and replay evidence.'],
          ['Change a field type or unit', 'May parse while silently changing meaning, range, rounding, or totals.', 'Treat a semantic change as breaking. Add a separately named field/version and verify exact conversion and parity.'],
          ['Add or remove an enum symbol', 'Strict consumers may reject a new value; readers may not understand a removed or repurposed value.', 'Decide whether values are open or closed, test all consumers, and never reuse an old symbol for a new meaning.'],
          ['Tighten allowed values or nullability', 'Previously accepted records may fail validation; missing-field defaults differ by format.', 'Measure existing data and late/replayed records, notify owners, then stage enforcement with a rollback path.'],
          ['Add a Protobuf field', 'Field number and presence/default semantics affect wire compatibility.', 'Use a new field number, preserve old numbers, and reserve deleted numbers and names.'],
        ]} />
        <Callout label="Compatibility is not only syntax" type="warning">Changing a field from “gross amount” to “net amount” can be a breaking semantic change even if the type remains numeric. Maintain meaning and units as carefully as the structural schema.</Callout>
        <CodeBox language="text">{`FORMAT-SPECIFIC CHECKS — DO NOT APPLY ONE FORMAT'S RULES TO ANOTHER

Avro:
  A reader resolves data written with a writer schema. A newly added reader
  field needs a reader default when old writer data has no such field.
  That default helps resolution; it does not make the field optional when
  a new writer encodes a record.

Protocol Buffers:
  A field number is part of the wire representation. Do not renumber or reuse
  it. When deleting a field, reserve its number (and, where appropriate, name)
  so a later field cannot reinterpret historical bytes.

JSON Schema:
  Validation constraints depend on the selected draft and schema. With
  additionalProperties: false on a flat object schema, an otherwise
  valid new property is rejected until the consumer's schema is updated.
  Composed schemas need draft-aware rules such as unevaluatedProperties.
  A JSON Schema validator checks
  instances; it does not define a universal producer/consumer rollout policy.

Registry policies:
  BACKWARD / FORWARD / FULL are product-defined checks over configured
  reader/writer directions. Transitivity, defaults, JSON Schema policies,
  subject settings and format-specific edge cases vary. Test the actual
  registry, serializer, deserializer and consumer versions you deploy.`}</CodeBox>
        <Para>These are examples of distinct format mechanics, not a complete compatibility matrix. For example, a registry's JSON Schema compatibility result depends on its configured policy and content model; do not infer registry behavior from the JSON Schema specification alone. Read the serializer and registry's exact rules and run the old/new reader-writer matrix in CI.</Para>
        <Para>Avro field aliases can help a new reader recognize an older writer's field name. For example, the old writer below records <code>amount_paise</code>; the new reader names that same, still-INR-paise field <code>amount_minor</code> and lists the old name as an alias. A reader implementation may use aliases during schema resolution: verify that the deployed implementation actually does so. The alias does not change units, preserve an old reader against a renamed new writer, or replace a missing-field default.</Para>
        <CodeBox language="json — old writer schema">{`{"type":"record","name":"Payment","fields":[
  {"name":"amount_paise","type":"long"}
]}`}</CodeBox>
        <CodeBox language="json — new reader schema, same record name and unit">{`{"type":"record","name":"Payment","fields":[
  {"name":"amount_minor","aliases":["amount_paise"],"type":"long"}
]}`}</CodeBox>
        <Para>Test the old-writer/new-reader pair using actual Avro-encoded records, then separately test the reverse direction and any archived schemas. If the meaning changes from paise to rupees, use a distinct migration and exact conversion rather than relying on an alias to translate values.</Para>
        <Para>For an end-to-end rollout, name the deployed reader and writer versions, the retained writer versions, the serialization format, and the compatibility result for every pair. A registry check against a new schema and the immediately previous schema is not enough when an old worker or replay job can still emit or consume a much earlier version.</Para>
        <Table rows={[
          ['Old producer / old consumer', 'Baseline', 'Normal until all new deploys are accepted.'],
          ['Old producer / new consumer', 'Backward reader-writer direction', 'Deploy/test the new consumer before requiring new producer output.'],
          ['New producer / old consumer', 'Forward reader-writer direction', 'Test the deployed old consumer against new output, or upgrade it before producer rollout.'],
          ['New producer / new consumer', 'New baseline pair', 'Validate new fields, defaults, delivery, duplicates and loss of old semantics.'],
          ['Old retained event / new consumer', 'Replay and history', 'Test actual archived writers, not just the latest fixture.'],
          ['New event / old external consumer', 'External/indirect reader', 'Document unknown-field and JSON/Proto behavior; do not rely on registry ownership alone.'],
        ]} />
        <Callout label="Deployment order is a property of compatibility and operations" type="info">A backward-compatible Avro or JSON change may still require reader-first deployment for data already in the topic. A forward-compatible change may require producer-first deployment. FULL only removes a structural uncertainty when the product/rules and deployed versions satisfy both directions; it does not prove semantic meaning.</Callout>
        <CodeBox language="python">{`# Illustrative compatibility evidence record
writer_reader_pairs = [
    ("v1", "v1", "pass", "baseline"),
    ("v1", "v2", "pass", "new reader consumes retained old writer"),
    ("v2", "v1", "pass", "old reader consumes new writer"),
    ("v2", "v2", "pass", "new writer and reader"),
    ("archived-v0", "v2", "pending", "old retained writer must be replay-tested"),
]

blocked = [pair for pair in writer_reader_pairs if pair[2] != "pass"]
print("compatibility_pairs_blocked=", len(blocked))
for pair in blocked:
    print(*pair)`}</CodeBox>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 04 — Safe Evolution Pattern" />
        <SectionTitle>Expand, Migrate, Contract</SectionTitle>
        <Para>A conservative rollout expands the contract first, updates consumers to accept both old and new forms, deploys producers that populate the new representation, backfills history if needed, verifies parity, and only then removes the old field or behavior. During the overlap, define which representation is authoritative, how conflicting dual-written values are detected, and whether readers fail closed or continue using the last trusted value. Plan rollback before the irreversible step; if a consumer has already discarded old semantics, reverting the producer alone may not restore the previous behavior.</Para>
        <ol style={{ paddingLeft: 24, color: 'var(--text)', lineHeight: 1.9, marginBottom: 24 }}>
          <li><strong>Inventory:</strong> list producers, direct and indirect consumers, schema subjects, deployed reader versions, retained data, and replay/backfill horizons. Include dashboards and exports, not only services visible in the registry.</li>
          <li><strong>Expand:</strong> add a new field or schema version without deleting the old one. Make the new field optional where the format and contract require it; document units and conversion behavior.</li>
          <li><strong>Prepare readers:</strong> deploy consumers that can read old and new representations and handle missing values. Test historical fixtures and out-of-order delivery.</li>
          <li><strong>Dual-write and reconcile:</strong> write both representations only when they can be derived deterministically. Compare by stable key and interval; record mismatches and missing values.</li>
          <li><strong>Backfill and switch:</strong> backfill from a trusted source, checkpoint the range, verify row counts and exact totals, then migrate consumers deliberately.</li>
          <li><strong>Contract:</strong> remove the legacy representation only after consumer adoption, retention, replay, and rollback requirements have been reviewed and evidenced.</li>
        </ol>
        <CodeBox language="sql">{`-- Phase 1: expose a nullable replacement; do not drop the old column.
ALTER TABLE analytics.payment_events
          ADD COLUMN amount_rupees NUMERIC;

        -- Phase 2: this illustration assumes legacy_amount_paise is INR paise.
        -- Use an exact decimal conversion; do not route currency through binary float.
UPDATE analytics.payment_events
        SET amount_rupees = legacy_amount_paise::numeric / 100
        WHERE currency = 'INR'
          AND legacy_amount_paise IS NOT NULL
          AND amount_rupees IS NULL;

        -- Phase 3: count missing source, missing target and mismatches before switching.
        SELECT COUNT(*) FILTER (WHERE legacy_amount_paise IS NULL) AS missing_source_amount,
               COUNT(*) FILTER (WHERE amount_rupees IS NULL) AS missing_new_amount,
               COUNT(*) FILTER (
                 WHERE amount_rupees IS NOT NULL
                   AND legacy_amount_paise IS NOT NULL
                   AND amount_rupees <> legacy_amount_paise::numeric / 100
               ) AS mismatched_amount
FROM analytics.payment_events
        WHERE currency = 'INR';`}</CodeBox>
                <Para>This SQL is PostgreSQL-style and converts only rows identified as INR with a non-null source amount. Review missing currency and other currencies separately; a missing source remains unresolved even when a target is populated. It is valid only if the source field is actually INR paise with a known scale. Do not apply a fixed division to mixed currencies or unknown historical units. In production, scope backfills by a stable key/range, make retries safe, record the code and source version, compare nulls and exact values, and define how corrections arriving during the backfill are captured. DDL varies by engine and can lock, rewrite, or alter metadata; check target-engine behavior and a representative workload.</Para>
                <Callout label="Rollback is a data plan too" type="info">Before switching consumers, decide how to stop new writes, restore the prior reader, preserve both fields, and replay changes made during the migration. A schema rollback cannot undo a lossy conversion or recreate a dropped source value. Keep the old representation until reconciliation, replay, and the rollback window are complete.</Callout>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 05 — Validate at Boundaries" />
        <SectionTitle>Reject or Quarantine Contract Violations with Context</SectionTitle>
        <Para>Validate records where ownership crosses a boundary: source ingestion, topic publication, landing tables, and curated model publication. The check should report the failed rule, source, event or partition identifier, and contract version. Decide whether a violation blocks the batch, goes to quarantine, or is tolerated with an alert based on impact. Do not silently coerce invalid values into plausible defaults.</Para>
        <Para>This runnable boundary example uses only the Python 3.11+ standard library, including <code>datetime.fromisoformat</code> for its illustrative timestamp check.</Para>
        <CodeBox language="python">{`from datetime import datetime, timedelta

ALLOWED_FIELDS = {
    "payment_id", "amount_minor", "currency", "customer_id", "settled_at"
}

def validate_payment(row: dict[str, object]) -> list[str]:
    errors = []
    payment_id = row.get("payment_id")
    if not isinstance(payment_id, str) or not payment_id.strip():
        errors.append("payment_id must be a non-empty string")

    customer_id = row.get("customer_id")
    if "customer_id" in row and (
        not isinstance(customer_id, str) or not customer_id.strip()
    ):
        errors.append("customer_id must be omitted or a non-empty string")

    amount = row.get("amount_minor")
    # bool is a subclass of int in Python; exact type enforces this JSON contract.
    if type(amount) is not int:
        errors.append("amount_minor must be an integer, not a boolean or decimal")
    elif amount < 0:
        errors.append("amount_minor cannot be negative")

    currency = row.get("currency")
    if not isinstance(currency, str) or currency not in {"INR", "USD"}:
        errors.append("currency is not in the supported set")

    settled_at = row.get("settled_at")
    if not isinstance(settled_at, str):
        errors.append("settled_at must be an ISO timestamp string")
    else:
        try:
            parsed = datetime.fromisoformat(settled_at.replace("Z", "+00:00"))
        except ValueError:
            errors.append("settled_at is not parseable")
        else:
            if parsed.utcoffset() is None:
                errors.append("settled_at must include a timezone offset")
            elif parsed.utcoffset() != timedelta(0):
                errors.append("settled_at must represent UTC")

    unknown = sorted(set(row) - ALLOWED_FIELDS)
    if unknown:
        errors.append(f"unknown fields require contract review: {unknown}")
    return errors

record = {
    "payment_id": "p-17",
    "amount_minor": 12500,
    "currency": "INR",
    "customer_id": "c-9",
    "settled_at": "2026-10-12T10:00:00Z",
}
invalid_record = {**record, "amount_minor": True}
print("valid" if not validate_payment(record) else "quarantine")
print("boolean_amount:", validate_payment(invalid_record))`}</CodeBox>
        <CodeBox language="expected output">{`valid
        boolean_amount: ['amount_minor must be an integer, not a boolean or decimal']`}</CodeBox>
        <Para>This example checks one record's shape and selected field rules; it does not prove a payment is unique across a dataset or reconcile it to a ledger. The parser demonstrates timezone-aware UTC handling, but production code should validate the exact timestamp grammar and precision promised by the contract. A new field is not automatically malicious or invalid: the sample's strict unknown-field policy routes it for review, while a tolerant consumer may preserve and alert on it. In either policy, retain the original payload under the applicable privacy and retention rules before validation, and never silently drop an unrecognized field.</Para>
        <Para>At scale, run row-level checks together with batch-level rules: duplicate identifiers at the declared grain, relationship completeness, expected source windows, and independent financial totals. Make each outcome observable by contract version, source, partition, and reason. Avoid logging restricted values; use a stable, appropriately protected record reference for investigation.</Para>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 08 — Governance and Lifecycle" />
        <SectionTitle>Contracts Need Owners and a Retirement Process</SectionTitle>
        <Para>Assign a producer owner accountable for publishing accurate meaning and a consumer contact for impact review. Name the person or team who owns the compatibility policy, schema registration, boundary validation, alert response, and exception approval; those roles may differ. Keep a compatibility test in CI for known consumers or representative schemas. Announce breaking changes through a durable channel and include a migration guide, deprecation milestone, sample records, and a way to ask questions. Record which consumers still depend on the old form; a deadline without dependency evidence is a guess.</Para>
        <Para>Track the immutable contract or schema version with each published record or dataset when versions can coexist. For immutable events, do not rewrite history to make old records appear to have the latest shape; use explicit version-aware readers or a normalization layer. For tables, a catalog entry, migration identifier, and source snapshot can provide context. In either case, replay and backfill workflows must be able to interpret older data for as long as the product promises to retain or reprocess it.</Para>
        <Para>Separate three control points: CI checks a proposed schema and known consumer code before release; a runtime validator checks records actually received; observability reports delivery, invalid rates, compatibility exceptions, and consumer adoption. A registry can reject a schema registration under its configured policy, but it does not prove application semantics, runtime data quality, or every external reader. A runtime validator can quarantine a record, but it cannot prevent a producer from deploying unless the release workflow enforces that decision.</Para>
        <Para>Keep contract changes reviewable and auditable: identify the old and new versions, compatibility mode and scope, producer and consumer owners, sample payloads, test results, migration and rollback procedure, effective date, and any approved exception. Review access to schema registries and contract repositories; a contract can reveal operational details or restricted field classifications. Do not put secrets or unnecessary personal data in a schema example.</Para>
        <ul style={{ paddingLeft: 22, color: 'var(--text)', lineHeight: 1.9 }}>
          <li>Breaking change: create a versioned proposal, inventory consumers, run the configured compatibility checks, and agree on a tested overlap window.</li>
          <li>Non-breaking addition: verify how each deployed reader handles absent, null, defaulted, and unknown fields in the actual format.</li>
          <li>Semantic change: treat a change in units, event meaning, timezone, or identifier scope as a contract change even if the physical type is unchanged.</li>
          <li>Exception: record the consumer, risk, compensating control, owner, and expiry; do not silently disable compatibility checks globally.</li>
          <li>Retirement: confirm traffic, retained history, replay, backfill, and rollback no longer require the old form, then remove it through a reviewed change.</li>
        </ul>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 09 — Guided Contract Review" />
        <DEWorkshop title="Migrate payment amounts without changing their meaning" objective="Design a format-aware, observable rollout for a payment-unit change while old readers and historical replay still exist." prerequisites="Know nullable fields, integer minor units, reader/writer direction, exact decimal arithmetic, and the expand-migrate-contract pattern.">
          <Para>A producer currently emits <code>amount</code> as an integer number of INR paise and proposes <code>amount_rupees</code> as a decimal. It also wants to add optional <code>settled_at</code>. Analytics, fraud, and a retained event archive consume the old shape on different schedules. One downstream reader treats unknown fields as errors. Decide what is structural, what is semantic, and what must be true before the old field can be removed.</Para>
          <WorkshopCode language="python" expectedOutput={'conversion_exact=True\nnew_reader_can_read_old=True\nold_reader_can_read_new=False\nretire_legacy=False'}>{`from decimal import Decimal

legacy_paise = 12500
new_rupees = Decimal("125.00")
conversion_exact = Decimal(legacy_paise) / Decimal(100) == new_rupees

new_reader_has_fallback_for_old_events = True
old_reader_accepts_new_field_and_missing_old_field = False
active_old_consumers = ["fraud-v1", "archive-replay"]
replay_horizon_verified = False

print(f"conversion_exact={conversion_exact}")
print(f"new_reader_can_read_old={new_reader_has_fallback_for_old_events}")
print(f"old_reader_can_read_new={old_reader_accepts_new_field_and_missing_old_field}")
print(f"retire_legacy={not active_old_consumers and replay_horizon_verified}")`}</WorkshopCode>
          <WorkshopAnswer><Para>The field rename and unit conversion are structural and semantic changes. Exact decimal conversion must use the documented currency scale; do not calculate currency through binary floating point. The new reader can read old events only if it has an explicit old-field path or format-supported default. The old reader in this case cannot survive removal of the field it requires, and the active archive still needs to replay it, so retirement is not approved.</Para><Para>First inventory every consumer and retained replay source. Add the new field while retaining the old one, deploy readers that tolerate both forms, dual-write with an explicit source of truth, and compare values by payment ID. Backfill old rows from trustworthy paise values and reconcile missing keys, counts, and exact totals. Switch consumers only after their versioned tests pass. Remove the legacy field only after usage and replay evidence show it is safe; if parity fails, stop the migration and keep the old representation available.</Para></WorkshopAnswer>
          <Para>Review exercise: for a JSON Schema consumer with <code>additionalProperties: false</code>, explain why adding <code>settled_at</code> may fail before application code reads it. Then propose a reader-first rollout and a test for an old archived event with no <code>settled_at</code>.</Para>
          <WorkshopAnswer><Para>A closed JSON Schema rejects properties not declared by that schema. Update and deploy a reader schema that accepts the new optional field while still accepting the old payload, then add it to producer output. Validate both old and new fixtures with the exact validator and schema draft used in production. Do not treat the format's instance-validation result as a full registry compatibility or business-semantic check.</Para></WorkshopAnswer>
        </DEWorkshop>
        <Para>Additional practice: write a contract for a shipment event; mark required, optional, and restricted fields; declare whether unknown fields are preserved, warned on, or quarantined; define one producer/consumer matrix test; design a dual-write validation query; and draft a deprecation notice with owners, evidence, replay horizon, and rollback steps.</Para>
      </section>

      <section style={{ marginBottom: 48 }}>
        <SectionTag text="// Part 10 — Key Takeaways" />
        <KeyTakeaways items={[
          'A contract captures meaning, units, quality, timing, delivery/replay behavior, privacy, ownership, and change policy—not just field types.',
          'Backward, forward, and full compatibility describe configured reader/writer directions; format, registry, schema history, and deployed consumer behavior matter.',
          'Avro defaults, Protobuf field numbers, and JSON Schema property rules are different format mechanics. A schema validator or registry result alone does not prove semantic compatibility.',
          'A type-stable change can still break consumers if units, event meaning, timezone, or identifier scope changes.',
          'Expand, migrate, reconcile, and contract only after consumer, retained-history, backfill, and rollback requirements are accounted for.',
          'Validate at boundaries with an explicit block, quarantine, or alert policy while retaining evidence safely and measuring outcomes.',
          'Keep owners, compatibility checks, communication, exceptions, consumer adoption, and retirement evidence with the contract lifecycle.',
        ]} />
        <Para>Next, learn how data teams observe pipeline health and detect quality failures in production.</Para>
        <Link href="/learn/data-engineering/monitoring-observability" style={{ display: 'inline-block', background: '#ff4757', color: '#000', fontSize: 13, fontWeight: 700, borderRadius: 8, padding: '10px 18px', textDecoration: 'none' }}>Lesson 42 → Data Observability — Metrics, Logging and Anomaly Detection</Link>
      </section>

      <section style={{ marginBottom: 48 }}>
        <SectionTag text="// Part 11 — Official References and Version Notes" />
        <SectionTitle>Check the Format and Registry You Actually Deploy</SectionTitle>
        <Para>The compatibility examples below are scoped to the named specifications or product documentation. Registry defaults and policy names are not universal. Verify the schema draft, compatibility mode, transitivity, serializer/deserializer versions, and consumer rollout matrix in the target environment before relying on a check.</Para>
        <ul style={{ paddingLeft: 22, color: 'var(--muted)', fontSize: 13, lineHeight: 1.9 }}>
          <li>Apache Avro: <a href="https://avro.apache.org/docs/current/specification/">official specification</a>, especially schema resolution and reader defaults.</li>
          <li>Protocol Buffers: <a href="https://protobuf.dev/programming-guides/proto3/">proto3 language guide</a>, including field numbers and deleted-field reservation.</li>
          <li>JSON Schema: <a href="https://json-schema.org/draft/2020-12/json-schema-core">2020-12 Core specification</a> and <a href="https://json-schema.org/draft/2020-12/json-schema-validation">Validation specification</a>; keywords describe instance constraints, while compatibility policy is a separate concern.</li>
          <li>Confluent Schema Registry: <a href="https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html">schema evolution and compatibility</a>, including product-specific modes and JSON Schema policies.</li>
          <li>Python: <a href="https://docs.python.org/3/library/datetime.html#datetime.datetime.fromisoformat">ISO timestamp parsing</a> and <a href="https://docs.python.org/3/library/decimal.html">Decimal arithmetic</a> for the illustrative validator and exact currency conversion.</li>
        </ul>
      </section>
    </LearnLayout>
  )
}
