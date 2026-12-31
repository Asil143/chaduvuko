import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Medallion Architecture — Bronze, Silver, Gold — Data Engineering | Chaduvuko',
  description:
    'A detailed guide to Medallion layer contracts, data grain, dbt and Spark choices, schema evolution, late-arriving data, SCD snapshots, privacy, and governed recovery.',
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

const Output = ({ children }: { children: string }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{
      fontSize: 10, fontWeight: 700, color: 'var(--muted)',
      letterSpacing: '.1em', textTransform: 'uppercase',
      marginBottom: 6, fontFamily: 'var(--font-mono)',
      display: 'flex', alignItems: 'center', gap: 6,
    }}>
      <span style={{ opacity: 0.6 }}>▸</span> output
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

export default function MedallionArchitectureModule() {
  return (
    <LearnLayout
      title="Medallion Architecture — Bronze, Silver, Gold"
      description="Layer contracts, data grain, dbt and Spark choices, schema evolution, late-arriving data, SCD snapshots, privacy, and governed recovery."
      section="Data Engineering — Lesson 33"
      readTime="65 min"
    >

      {/* ── Part 01 — What the Medallion Architecture Is ──────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — The Pattern and Why It Matters" />
        <SectionTitle>The Medallion Architecture — Three Layers, One Principle</SectionTitle>

        <Para>
          The Medallion Architecture is a widely used data organisation pattern
          in lakehouse designs, not a requirement for every platform. It
          commonly structures data into Bronze, Silver, and Gold responsibilities,
          with each layer building on the previous
          one through documented transformation steps. Each dataset needs a
          contract: what data it accepts, what it guarantees, and who can use it.
        </Para>

        <Para>
          Databricks popularised this pattern, and its principles can be applied
          with different storage and table technologies. Delta Lake or Iceberg
          does not require a Bronze/Silver/Gold layout. The value is not the
          layer count — it is documenting what each published dataset guarantees
          for its consumers. A boundary may add validation, normalization,
          history, or business meaning; the contract determines which.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 16,
          }}>
            The three layers — common contracts in this example
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              {
                medal: '🥉 Bronze',
                color: '#cd7f32',
                tagline: 'Source-faithful, within policy',
                guarantees: [
                  'Retain the source object or captured records needed by the contract',
                  'Record source identity, version/offset, ingestion time, and run metadata',
                  'Format conversion may standardise data without preserving original bytes',
                  'History is limited by connector capture, deletion handling, and retention',
                  'NOT a guarantee of correctness, completeness, or freshness',
                ],
                who: 'Authorized ingestion, platform, audit, and downstream pipeline roles',
              },
              {
                medal: '🥈 Silver',
                color: '#aaa9ad',
                tagline: 'Validated for a declared use',
                guarantees: [
                  'Declared columns and required-field rules are tested',
                  'Duplicates are handled according to the dataset grain and key',
                  'Domain checks and rejected-record handling are documented',
                  'Privacy controls and effective access are separately verified',
                  'May hold current entities, validated events, or historical versions',
                  'Business rules are explicit; validation is not automatically neutral',
                ],
                who: 'Roles approved for each curated dataset and purpose',
              },
              {
                medal: '🥇 Gold',
                color: '#ffd700',
                tagline: 'Business-ready',
                guarantees: [
                  'Business logic has been applied',
                  'Metrics are pre-computed for performance',
                  'Dimensions are joined for denormalised access',
                  'Data is shaped for a specific consumer (finance, operations)',
                  'Published from governed inputs with a documented metric and lineage contract',
                ],
                who: 'Named business, BI, ML, or application consumers',
              },
            ].map((item) => (
              <div key={item.medal} style={{
                background: 'var(--bg2)',
                border: `1px solid ${item.color}40`,
                borderTop: `3px solid ${item.color}`,
                borderRadius: 10, padding: '16px 18px',
              }}>
                <div style={{
                  fontSize: 15, fontWeight: 800, color: item.color,
                  fontFamily: 'var(--font-display)', marginBottom: 4,
                }}>{item.medal}</div>
                <div style={{
                  fontSize: 11, color: item.color, fontStyle: 'italic',
                  marginBottom: 10, fontFamily: 'var(--font-mono)',
                }}>{item.tagline}</div>
                <div style={{ marginBottom: 10 }}>
                  {item.guarantees.map((g, gi) => (
                    <div key={gi} style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
                      <div style={{ color: item.color, fontSize: 11, marginTop: 2, flexShrink: 0 }}>✓</div>
                      <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.5 }}>{g}</div>
                    </div>
                  ))}
                </div>
                <div style={{
                  fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)',
                  borderTop: '1px solid var(--border)', paddingTop: 8,
                }}>For: {item.who}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Callout type="info">
          The three-tier naming (Bronze/Silver/Gold) is a convention, not a
          requirement. Some teams use Raw/Curated/Aggregated, or Landing/Refined/Served,
          or L0/L1/L2. The names matter less than the principle: state the
          guarantees, grain, owners, access, retention, and transformation at
          each boundary. The layers may have different storage or catalog
          implementations and need not all be independently queryable.
        </Callout>

        <TryThis>
          Pick a table you query regularly and ask which of the three layers it
          actually meets based on its contract, not its name. A table called
          &ldquo;clean_orders&rdquo; that still has duplicate rows or untyped fields
          has not demonstrated its intended Silver guarantees. Investigate its
          source, grain, and checks before assigning it a layer.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Bronze Layer In Depth ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Bronze Layer In Depth" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(205,127,50,0.15)', border: '2px solid #cd7f32',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#cd7f32',
            fontFamily: 'var(--font-mono)',
          }}>BRONZE</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Bronze Layer — Source-Faithful Data with Governed Retention</h2>
        </div>

        <Para>
          In this example, Bronze retains captured source records so downstream
          transformations can be audited or replayed. If a vendor file was
          incorrect, preserving the original object and its version can show
          what was received and when; a corrected delivery should be represented
          according to the source's correction contract. A Bronze Parquet table
          produced by parsing or type inference is not necessarily byte-for-byte
          identical to the source. Reprocessing is possible only while the
          required records, schema, permissions, code, and dependencies remain
          available under retention and privacy policies.
        </Para>

        <SubSubTitle>What this Bronze contract does — and does not do</SubSubTitle>

        <CodeBox label="One Bronze contract — adapt it to source and replay needs">{`BRONZE LAYER CONTRACT (ONE COMMON DESIGN):
  Accepts:  Captured source objects or records identified by a source version,
            offset, file manifest, or other stable ingestion identity
  Produces: This example writes parsed records to Parquet/Delta by ingestion date
  Guarantees: The declared source fields and provenance metadata are retained;
              schema, correction, delete, and replay behavior are explicit

TRANSFORMATIONS PERFORMED IN BRONZE:
  ✓ Optional format conversion: JSON/CSV/XML → Parquet, with parser behavior stated
  ✓ Optional partitioning by ingestion date when query and file-size patterns fit
  ✓ Provenance metadata: ingestion time, source identity, stable run/source version
  ✓ Explicit schema capture; unknown fields can be preserved or quarantined by policy
  ✓ A separate raw-object copy can preserve original bytes when required

TRANSFORMATIONS NOT PERFORMED IN BRONZE:
  ✗ In this example, business validation is deferred to Silver; other designs
    may apply safety checks earlier, provided rejects are recorded and replayable
  ✗ Deduplication, NULL handling, and joins are not automatic layer rules
  ✗ Business rule application is documented where the consumer contract requires it
  ✗ Do not silently drop fields needed for replay, audit, privacy, or future use

APPEND-ORIENTED CAPTURE (A COMMON POLICY, NOT A UNIVERSAL RULE):
  CDC and incremental sources are often appended with operation/version metadata.
  A correction may arrive as a new event or replacement object; preserve its
  relationship to prior data according to the source contract.
  Append mode alone does not guarantee complete history, deduplication,
  idempotent retries, or indefinite retention. Silver must use source ordering,
  tombstones, and tie-breakers appropriate to the entity.`}</CodeBox>

        <Output>{`ILLUSTRATIVE CDC VOLUME — NOT A UNIVERSAL ROW-COUNT RATIO:
Assume a stable source with 10M current entities and 5% of them updated once
per day. That produces 500,000 update events/day, or 182.5M update events
over 365 days, before counting the initial snapshot, inserts, deletes, retries,
compaction, or retention. Bronze can therefore have many more rows than a
current-state Silver table; the ratio depends on actual capture and retention.
Validate whether each connector captures deletes, before-images, and all updates.`}</Output>

        <SubSubTitle>Bronze implementation — a Spark ingestion example</SubSubTitle>

        <Para>
          The function below illustrates one Bronze write for a daily Stripe
          payment file. It parses newline-delimited JSON, adds provenance
          columns, and appends parsed rows to Delta Lake. It is not a byte-level
          archive and is not a complete production ingestion framework: the
          source file manifest, parser schema, credentials, Delta dependency,
          checkpointing, retry policy, and privacy controls must be configured
          for the actual platform. Notice that format conversion is not the
          same as validating business correctness.
        </Para>

        <CodeBox label="Bronze pipeline — illustrative NDJSON parsing and Delta append">{`"""
Illustrative Bronze pipeline: NDJSON landing file -> Delta table.
Requires a compatible Delta Lake package and configured storage credentials.
For byte-for-byte preservation, retain the original landing object separately.
"""
import uuid
from pyspark.sql import SparkSession
from pyspark.sql import functions as F
from datetime import date

spark = SparkSession.builder \\
    .config("spark.sql.extensions", "io.delta.sql.DeltaSparkSessionExtension") \\
    .getOrCreate()

BRONZE_PATH = "s3://freshcart-data-lake-prod/bronze/payments"
LANDING_PATH = "s3://freshcart-data-lake-prod/landing/stripe"

def load_to_bronze(run_date: date) -> dict:
    """Load one newline-delimited Stripe JSON file into Bronze Delta Lake."""
    # This identifies an execution attempt, not a stable source batch.
    # Retries need a source object version/event ID or a persisted batch key
    # and an idempotent write strategy to avoid duplicate logical records.
    run_id = str(uuid.uuid4())
    landing_file = f"{LANDING_PATH}/payments_{run_date.strftime('%Y%m%d')}.json"

    # Spark's default JSON reader expects newline-delimited JSON. It infers
    # types from the input; use an explicit schema for a stable production contract.
    raw = spark.read.option("multiLine", "false").json(landing_file)

    # These are the transformations used by this example's Bronze contract.
    # Use run_date consistently so replay does not partition by a new wall-clock date.
    bronze = (
        raw
        .withColumn("_ingested_at",    F.current_timestamp())
        .withColumn("_source_system",  F.lit("stripe"))
        .withColumn("_pipeline_run_id", F.lit(run_id))
        .withColumn("_bronze_date",    F.to_date(F.lit(run_date.isoformat())))
    )
    # Note: _ prefix on all metadata columns to distinguish from source columns

    # Append does not overwrite prior Delta rows, but the same file/event can
    # still be appended twice after a retry. Deduplicate or protect by stable
    # source identity when at-least-once delivery is possible.
    # mergeSchema is opt-in additive evolution, not approval for every change.
    bronze.write \\
        .format("delta").mode("append") \\
        .partitionBy("_bronze_date") \\
        .option("mergeSchema", "true") \\
        .save(BRONZE_PATH)

    # A separate count action would re-read the input, possibly after it changed,
    # and would not prove the number committed. Use supported write/commit
    # metrics or reconcile the committed output against a stable source manifest.
    return {"path": BRONZE_PATH, "partition": str(run_date), "run_id": run_id}`}</CodeBox>

        <Para>
          The <code>mergeSchema=&quot;true&quot;</code> option requests supported
          schema evolution for this write. It can allow compatible additive
          columns to be merged into the Delta table, depending on the Delta
          version and configuration. It does not make incompatible type changes,
          renames, drops, parser changes, or newly sensitive fields safe to
          accept silently. Review the change, preserve unknown data as required,
          and update downstream contracts deliberately.
        </Para>

        <Callout type="warning">
          <code>run_id</code> is random in this example, so a retry receives a
          different value and can append duplicate records. Keep a stable source
          object version, CDC offset, or event identifier and define how retries
          are detected. A run identifier is useful for observability; by itself
          it is not an idempotency key.
        </Callout>

        <SubSubTitle>Schema evolution — what happens when the source adds a column</SubSubTitle>

        <CodeBox label="A controlled schema-change workflow across the layers">{`# BRONZE SCHEMA EVOLUTION STRATEGY:
# mergeSchema=true requests supported additive schema evolution for this write.
# It does not accept every source change, and policy may reject unknown fields.
# Before relying on the new field:
#   1. Inspect the parsed value, type, null rate, and source/version metadata.
#   2. Confirm privacy classification and retention/access requirements.
#   3. Decide whether Bronze should expose, quarantine, or preserve it separately.
#   4. Update and test Silver/Gold contracts before publishing it to consumers.

# WHAT TO DO WITH SCHEMA CHANGES:
# Source adds new column "refund_amount":
#   Bronze: validate whether this compatible field can be captured as a column
#   Silver: update stg_payments.sql and tests only if the field belongs there
#   Gold:   update named consumer models and metric contracts as required
# Reprocessing is possible only while the necessary source data and dependencies
# are retained. Controlled migration is safer than automatic publication.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — Silver Layer In Depth ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Silver Layer In Depth" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(170,169,173,0.15)', border: '2px solid #aaa9ad',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#aaa9ad',
            fontFamily: 'var(--font-mono)',
          }}>SILVER</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Silver Layer — A Declared Quality Contract</h2>
        </div>

        <Para>
          Silver is where this design publishes data that has passed its
          declared transformation and quality contract. Consumers can rely on
          the checks that are actually implemented and monitored: selected
          columns may be typed, required fields tested, duplicate handling
          defined for the table grain, and domain rules applied. A Silver label
          alone proves none of these things. A current-state table may be the
          curated authority for a particular use, but the source of record and
          the authoritative dataset must be named per domain and consumer.
        </Para>

        <Para>
          In this worked design, one Silver table contains current entity state while
          Bronze retains source events for its approved replay window. Silver may also contain
          validated event history or SCD versions. Here, the current-state table has one row per order_id —
          the latest accepted state of that order, updated when a newer source
          version is processed under the table's ordering and delete rules.
          Silver answers &ldquo;what does the order look like now?&rdquo; Bronze answers
          &ldquo;what happened to this order and when?&rdquo;
        </Para>

        <SubTitle>The Silver transformation checklist</SubTitle>

        {[
          {
            step: '1. Type casting — declared fields to their required types',
            detail: 'Bronze types depend on the parser and schema policy; they are not necessarily strings. Silver declares types and timestamp/time-zone conventions for fields it publishes. A failed cast must be recorded or quarantined with its source identity; filtering invalid rows from a query is not, by itself, a DLQ.',
            sql: `-- Illustrative SQL; TRY_CAST availability and timestamp syntax vary by engine.
WITH typed AS (
    SELECT
        TRY_CAST(payment_id AS BIGINT)        AS payment_id,
        TRY_CAST(order_id AS BIGINT)          AS order_id,
        TRY_CAST(amount AS DECIMAL(10,2))     AS amount,
        LOWER(TRIM(status))                   AS status,
        TRY_CAST(created_at AS TIMESTAMP)     AS created_at,
        source_sequence,
        _ingested_at                          AS bronze_ingested_at,
        _source_event_id
    FROM {{ ref('bronze_payments') }}
),
accepted AS (
    SELECT * FROM typed
    WHERE payment_id IS NOT NULL AND amount IS NOT NULL
),
rejected AS (
    SELECT *, 'unparseable required field' AS rejection_reason
    FROM typed
    WHERE payment_id IS NULL OR amount IS NULL
)
-- Persist accepted to the model and rejected to an auditable quarantine/DLQ.`,
          },
          {
            step: '2. Deduplication — one row per business key',
            detail: 'When this table contract is current state, multiple captured records for one entity must be resolved using the source ordering contract. A timestamp alone can tie, arrive late, or reflect a different clock; use a source sequence/version where available, then a stable tie-breaker. Do not collapse valid event history into a current-state projection.',
            sql: `WITH deduplicated AS (
    SELECT *,
        ROW_NUMBER() OVER (
            PARTITION BY payment_id
            ORDER BY source_sequence DESC, updated_at DESC,
                     _ingested_at DESC, _source_event_id DESC
        ) AS rn
    FROM stg_payments
)
-- This projection is appropriate only for one current row per payment_id.
SELECT * EXCLUDE (rn)
FROM deduplicated
WHERE rn = 1`,
          },
          {
            step: '3. Null handling — enforce NOT NULL on required fields',
            detail: 'Fields declared required by this table contract are tested for NULL. Preserve rejected rows and their source identity in an auditable quarantine path. Optional fields may remain NULL; COALESCE is appropriate only when a documented business default has the same meaning as the missing value.',
            sql: `-- Hard rejection for NULL primary key:
WHERE payment_id IS NOT NULL

-- Soft handling for optional fields:
COALESCE(delivery_fee, 0)     AS delivery_fee,
COALESCE(promo_code, '')      AS promo_code,   -- only if empty string is valid business default
notes                          AS notes          -- leave NULL as NULL — NULL has meaning here`,
          },
          {
            step: '4. Value validation — business range checks',
            detail: 'Validation must reflect the domain and source contract. Negative amounts can be valid for refunds or credits, and a future timestamp may reflect clock skew or a scheduled event. Define accepted status transitions, currency precision, time zone, tolerated clock skew, and whether each failure is rejected, warned, or quarantined.',
            sql: `-- Example policy only: this payment feed defines positive captures.
-- Model refunds/credits separately rather than assuming all amounts are >= 0.
WHERE (status <> 'captured' OR amount > 0)
  AND status IN ('pending','captured','failed','refunded')
  AND created_at >= TIMESTAMP '2020-01-01 00:00:00'
  AND created_at <= CURRENT_TIMESTAMP + INTERVAL '1 day'
-- Persist rows failing these predicates with a reason; do not silently drop.`,
          },
          {
            step: '5. PII masking — protect personal data before analyst access',
            detail: 'Classify each field and apply purpose-specific controls before granting access. A masked value can still be sensitive, and a deterministic unsalted SHA-256 email digest is vulnerable to guessing and is not anonymization. Effective access requires tested permissions, key management, retention controls, and a policy for raw Bronze data.',
            sql: `-- Illustrative dialect-specific masking, not an anonymization recipe.
SHA2(customer_email, 256)     AS customer_email_hashed,
REGEXP_REPLACE(phone, '[0-9]', 'X', 1, -1, 'i')
                              AS phone_masked,   -- +1-XXX-XXX-XXXX
-- A plain hash is guessable for low-entropy inputs such as email addresses.
-- Prefer managed tokenization or keyed pseudonymization where justified.
-- Enforce raw-field access separately; omission here does not revoke access.`,
          },
          {
            step: '6. Referential validation — foreign keys exist',
            detail: 'A payment may arrive before its order, so referential checks need an explicit timing and remediation policy. Orphans can be delayed, quarantined, or published with a status flag; a warning test is not proof that the relationship is eventually repaired.',
            sql: `-- dbt relationship test (schema.yml):
-- - name: order_id
--   tests:
--     - relationships:
--         to: ref('silver_orders')
--         field: order_id
--         severity: warn   -- warn not error: some payments may arrive before orders`,
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid rgba(170,169,173,0.3)',
            borderRadius: 10, padding: '16px 20px', marginBottom: 14,
            borderLeft: '3px solid #aaa9ad',
          }}>
            <div style={{
              fontSize: 13, fontWeight: 800, color: '#aaa9ad',
              fontFamily: 'var(--font-display)', marginBottom: 8,
            }}>{item.step}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 10 }}>
              {item.detail}
            </div>
            <pre style={{
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '10px 14px', fontSize: 12,
              color: 'var(--text)', fontFamily: 'var(--font-mono)',
              margin: 0, whiteSpace: 'pre-wrap', lineHeight: 1.7,
            }}><code>{item.sql}</code></pre>
          </div>
        ))}

        <SubTitle>Silver on Delta Lake — keyed MERGE with replay safeguards</SubTitle>

        <SubSubTitle>The incremental config and source CTE</SubSubTitle>

        <CodeBox label="models/silver/payments.sql — configuration and source checkpoint">{`-- Illustrative dbt-databricks configuration; verify the adapter/runtime version.
-- A merge is a keyed upsert, not an exactly-once guarantee by itself.
{{ config(
    materialized  = 'incremental',
    unique_key    = 'payment_id',
    incremental_strategy = 'merge',   -- adapter emits Delta MERGE
    file_format   = 'delta',
    merge_update_columns = [          -- only update these columns on match
        'status', 'amount', 'refund_amount', 'updated_at',
        'source_sequence', 'silver_updated_at'
    ],
) }}

WITH source AS (
    SELECT * FROM {{ ref('stg_payments') }}
    -- One complete, ordered source stream; bounds are validated integers
    -- supplied by the orchestrator from a durable checkpoint and source capture.
    -- For a full rebuild, set the lower bound before the first retained event.
    WHERE source_sequence > {{ var('committed_sequence') }}
      AND source_sequence <= {{ var('batch_end_sequence') }}
),`}</CodeBox>

        <SubSubTitle>Deduplication, the final SELECT, and the generated MERGE</SubSubTitle>

        <CodeBox label="...continued — collapsing to one row per key and applying validation">{`deduplicated AS (
    SELECT *,
        ROW_NUMBER() OVER (
            PARTITION BY payment_id
            ORDER BY source_sequence DESC, updated_at DESC,
                     _ingested_at DESC, _source_event_id DESC
        ) AS rn
    FROM source
),
final AS (
    SELECT
        payment_id, order_id, amount, currency, status,
        refund_amount, created_at, updated_at,
        source_sequence,
        CURRENT_TIMESTAMP() AS silver_updated_at
    FROM deduplicated
    WHERE rn = 1
      AND payment_id IS NOT NULL
      AND status IN ('pending','captured','failed','refunded')
)
SELECT * FROM final

-- What dbt generates under the hood:
-- MERGE INTO silver.payments AS target USING new_rows AS source
-- ON target.payment_id = source.payment_id
-- WHEN MATCHED THEN UPDATE SET status=..., amount=...
-- WHEN NOT MATCHED THEN INSERT (payment_id, order_id, ...) VALUES (...)
-- merge_update_columns prevents overwriting columns like created_at that
-- should remain immutable under this table contract.
-- Preserve delete/tombstone events explicitly; filtering them out can leave
-- a deleted entity looking current in the target.
-- Deduplicate source keys before MERGE and test uniqueness: duplicate source
-- keys can make a MERGE ambiguous or fail, depending on engine/version.`}</CodeBox>

        <Callout type="info">
          A Delta transaction and dbt <code>unique_key</code> do not create
          exactly-once ingestion on their own. The source checkpoint, replay
          window, deterministic ordering, duplicate-key handling, and delete
          semantics must agree. Adapter behavior also depends on the dbt
          adapter and runtime versions; test the compiled operation on the
          deployed stack.
        </Callout>
        <Para>
          The example assumes one complete ordered stream, a single coordinated
          writer, and an immutable bounded batch. Do not derive the source
          checkpoint from <code>MAX(source_sequence)</code> in the current-state
          target: filtered, rejected, deleted or missing events can leave gaps
          that a later maximum would skip. Validate the numeric bounds before
          rendering SQL, retain every accepted or quarantined disposition, and
          advance the durable checkpoint only after the output and required
          quarantine records are committed and reconciled. A crash before
          checkpoint advancement must safely replay the same batch. Partitioned
          source streams need a checkpoint per partition; out-of-order arrival,
          deletes and late corrections need their own tested strategy.
        </Para>
        <Output>{`ILLUSTRATIVE BATCH RECOVERY (one ordered stream):
  Committed checkpoint: 5. Capture and validate a complete batch (5, 9].
  Sequence 7 fails validation: persist its identity and reason in quarantine;
  merge the accepted records, then reconcile every sequence's disposition.
  Only after those effects are durable does the checkpoint advance to 9.
  If the worker crashes before advancing it, replay (5, 9] with idempotent
  quarantine and merge writes. Do not select only events greater than the
  maximum sequence visible in the current-state target.

The source must define which positions actually exist; a numeric gap alone
does not prove an event was lost. Record the source manifest or offset contract.`}</Output>
      </section>

      <Divider />

      {/* ── Part 04 — Gold Layer In Depth ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Gold Layer In Depth" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div style={{
            background: 'rgba(255,215,0,0.12)', border: '2px solid #ffd700',
            borderRadius: 10, padding: '6px 14px',
            fontSize: 13, fontWeight: 900, color: '#ffd700',
            fontFamily: 'var(--font-mono)',
          }}>GOLD</div>
          <h2 style={{
            fontSize: 'clamp(20px,2.5vw,26px)', fontWeight: 900,
            letterSpacing: '-1px', color: 'var(--text)', margin: 0,
            fontFamily: 'var(--font-display)',
          }}>Gold Layer — Business Logic Applied, Ready to Serve</h2>
        </div>

        <Para>
          Gold is not a copy of Silver with aggregations on top. It is a
          purpose-built layer — each Gold model is designed for a specific
          analytical consumer. The daily revenue model exists because the finance
          team needs it. The customer LTV model exists because the product team
          needs it. Gold is the translation layer between &ldquo;what the data says&rdquo;
          (Silver) and &ldquo;what the business asks&rdquo; (dashboards, reports, APIs).
        </Para>

        <SubTitle>The Gold layer design principles</SubTitle>

        <SubSubTitle>Pattern 1 — pre-aggregated metrics with an explicit definition</SubSubTitle>

        <CodeBox label="An illustrative daily metric — define grain, currency, and exclusions">{`-- Illustrative model; performance depends on engine, data layout, cache,
-- concurrency, and workload. Do not treat these timings as a benchmark.
-- Grain: one row per order_date, store_id, and currency.
-- Assumption: silver_stores has exactly one current row per store_id.
-- This is delivered-order value, not settled cash or accounting revenue.

-- models/gold/daily_store_order_value.sql
SELECT
    DATE(o.created_at AT TIME ZONE 'America/New_York')  AS order_date,
    o.store_id, s.store_name, s.city, o.currency,
    COUNT(DISTINCT o.order_id)                       AS lifecycle_order_count,
    SUM(CASE WHEN o.status = 'delivered'
             THEN o.order_amount ELSE 0 END)          AS delivered_gross_order_value,
    SUM(CASE WHEN o.status = 'delivered'
             THEN o.order_amount - o.discount_amount ELSE 0 END)
                                                       AS net_delivered_order_value_before_refunds,
    AVG(CASE WHEN o.status = 'delivered' THEN o.order_amount END)
                                                       AS avg_delivered_order_value,
    ROUND(100.0 * COUNT(DISTINCT CASE WHEN o.status = 'cancelled'
                                      THEN o.order_id END)
          / NULLIF(COUNT(DISTINCT o.order_id), 0), 2) AS cancellation_rate_pct
FROM {{ ref('silver_orders') }} o
JOIN {{ ref('silver_stores') }} s USING (store_id)
WHERE o.status IN ('delivered', 'cancelled')
GROUP BY 1, 2, 3, 4, 5
ORDER BY 1 DESC, 6 DESC`}</CodeBox>

        <SubSubTitle>Pattern 2 — consumer-oriented fact table with a declared grain</SubSubTitle>

        <CodeBox label="A denormalized order view — only safe when join cardinality is controlled">{`-- A flat model can simplify some BI workflows, but is not best for every
-- consumer or tool. Declared grain: one row per order_id.
-- This query assumes customers, stores, payments, and deliveries each have
-- at most one matching row per order_id/customer_id/store_id. If payments
-- split or deliveries have attempts, first apply a documented selection or
-- aggregate at the relevant grain; otherwise joins multiply order rows.

-- models/gold/fct_orders.sql (the "order 360")
SELECT
    o.order_id, o.order_amount, o.status, o.created_at,
    c.customer_id, c.city AS customer_city, c.tier AS customer_tier,
    s.store_id, s.store_name, s.store_city,
    p.payment_method, p.payment_status, p.captured_at,
    d.delivery_minutes, d.delivery_partner,
    CASE WHEN o.order_amount >= 2000 THEN 'premium'
         WHEN o.order_amount >= 500  THEN 'standard'
         ELSE 'economy' END                           AS order_tier,
    CASE WHEN p.captured_at IS NOT NULL THEN TRUE ELSE FALSE END AS is_paid
FROM {{ ref('silver_orders') }}   o
LEFT JOIN {{ ref('silver_customers') }} c USING (customer_id)
LEFT JOIN {{ ref('silver_stores') }}    s USING (store_id)
LEFT JOIN {{ ref('silver_payments') }}  p USING (order_id)
LEFT JOIN {{ ref('silver_deliveries') }} d USING (order_id)`}</CodeBox>

        <SubSubTitle>Pattern 3 — point-in-time entity state for historical analysis</SubSubTitle>

        <CodeBox label="Selecting the customer version valid on each snapshot date">{`-- models/gold/customer_daily_snapshot.sql
-- This example requires a versioned customer source. Current-state rows
-- crossed with old dates would incorrectly repeat today's state in history.
        -- The date spine defines calendar dates; this selects end-of-day state in
        -- the reporting time zone. Intervals below use [from, to).
WITH dates AS (
            SELECT date_day AS snapshot_date
            FROM {{ ref('dim_date') }}
            WHERE date_day >= CURRENT_DATE - 365
              AND date_day < CURRENT_DATE
),
customer_at_date AS (
SELECT
    d.snapshot_date, c.customer_id, c.tier,
    c.lifetime_order_count, c.lifetime_spend,
    DATE_DIFF('day', DATE(c.last_order_at), d.snapshot_date) AS days_since_last_order,
            CASE WHEN c.last_order_at IS NULL THEN 'never_ordered'
                 WHEN DATE_DIFF('day', DATE(c.last_order_at), d.snapshot_date) <= 30 THEN 'active'
         WHEN DATE_DIFF('day', DATE(c.last_order_at), d.snapshot_date) <= 90 THEN 'at_risk'
         ELSE 'churned' END                           AS lifecycle_status
FROM dates d
JOIN {{ ref('customers_snapshot') }} c
  ON c.dbt_valid_from < d.snapshot_date + INTERVAL '1 day'
 AND (c.dbt_valid_to >= d.snapshot_date + INTERVAL '1 day'
      OR c.dbt_valid_to IS NULL)
)
SELECT * FROM customer_at_date
-- Confirm interval-boundary semantics and DATE_DIFF syntax for your warehouse.
-- Lifetime measures and last_order_at must themselves represent the selected
-- point in time; derive them from event history or snapshot those attributes.
-- A dbt snapshot records states observed on its runs, not unseen intermediate changes.`}</CodeBox>

        <SubTitle>Gold layer governance — who defines business logic</SubTitle>

        <Para>
          One of the most important governance questions in a data platform is:
          who owns the Gold layer? Business logic (how to calculate customer tier,
          what counts as a completed order, how to attribute revenue) should not
          be scattered across BI tool calculated fields, Excel files, and
          individual analyst queries. A governed Gold model can centralise a
          shared definition so consumers that use that same model get a
          consistent answer to the same question.
        </Para>

        <CodeBox label="Gold layer ownership — the data contract pattern">{`# ANTI-PATTERN: Business logic scattered across consumers
# BI Tool A: customer_tier = order_amount > 1000 THEN 'premium'
# BI Tool B: customer_tier = order_amount > 1500 THEN 'premium'
# Analyst C: customer_tier = lifetime_spend > 10000 THEN 'premium'
# → Finance, product, and marketing each have different "premium customer" counts

# CORRECT PATTERN: Business logic in Gold, one definition, in git, tested,
# reviewed, versioned. Every dashboard that queries customer_tier agrees.

# THE DATA CONTRACT: Gold models have explicit consumers listed in their
# documentation. Before changing a Gold model, check all downstream
# consumers. Breaking changes require: announcing the change, adding the
# new column alongside the old (backward-compatible), a migration period,
# and removing the old column only after all consumers have migrated.
# dbt docs generate creates a lineage graph showing all downstream models —
# use it before any Gold model modification.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 05 — Layer Comparison Table ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Complete Layer Comparison" />
        <SectionTitle>Bronze vs Silver vs Gold — Every Dimension</SectionTitle>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: '🥉 Bronze', color: '#cd7f32' },
            { label: '🥈 Silver', color: '#aaa9ad' },
            { label: '🥇 Gold', color: '#ffd700' },
          ]}
          keys={['dim', 'bronze', 'silver', 'gold']}
          rows={[
            { dim: 'Purpose', bronze: 'Retain captured source records and provenance per policy', silver: 'Publish datasets that meet their declared quality and history contract', gold: 'Serve named consumers with documented metrics and grain' },
            { dim: 'Data model', bronze: 'Objects, snapshots, or captured events; design varies by source', silver: 'Current state, validated events, or versioned history — state the grain', gold: 'Aggregates, facts, dimensions, or consumer-specific products' },
            { dim: 'Schema model', bronze: 'Source schema and evolution policy; additive changes may be opt-in', silver: 'Explicit types and tested contracts for published fields', gold: 'Consumer-facing schema with compatibility and ownership rules' },
            { dim: 'Transformations', bronze: 'Parsing, provenance, optional format conversion; document lossy steps', silver: 'Declared normalization, deduplication, validation, and privacy controls', gold: 'Business definitions, joins, aggregations, and presentation choices' },
            { dim: 'Update semantics', bronze: 'Append, snapshot, or CDC policy; retries and deletes need explicit handling', silver: 'Overwrite, merge, append, or history maintenance according to grain', gold: 'Rebuild, partition replacement, merge, or another tested strategy' },
            { dim: 'dbt model type', bronze: 'Often ingested outside dbt; tool choice is architecture-specific', silver: 'Any supported materialization/strategy that meets its contract', gold: 'Table, incremental, view, or other consumer-appropriate form' },
            { dim: 'Retention', bronze: 'Source, privacy, replay, audit, and cost policy determine duration', silver: 'Domain, regulatory, product, and recovery requirements determine duration', gold: 'Consumer, reproducibility, and reporting requirements determine duration' },
            { dim: 'Row count', bronze: 'May exceed current-state rows when history is captured; no fixed multiplier', silver: 'Depends on whether the table stores events, versions, or current entities', gold: 'Depends on its declared grain and aggregation; no fixed ratio' },
            { dim: 'Access', bronze: 'Restricted by data classification and operational need', silver: 'Granted per dataset, role, and purpose; masking alone is not access control', gold: 'Granted to named consumers under the same governance controls' },
            { dim: 'Contains PII', bronze: 'May contain raw or sensitive fields; classify and restrict explicitly', silver: 'May contain, mask, tokenize, or omit fields under tested controls', gold: 'May still contain sensitive or linkable data; assess each output' },
            { dim: 'Authority', bronze: 'Evidence of captured source data within its capture/retention limits', silver: 'May be authoritative for a declared curated domain or state', gold: 'Can be an official published metric for its consumer; trace lineage and owner' },
            { dim: 'Freshness', bronze: 'Measured from source arrival and ingestion status', silver: 'Measured against its processing and quality SLA', gold: 'Measured against model refresh and publication SLA' },
          ]}
        />
      </section>

      <Divider />

      {/* ── Part 06 — dbt in the Medallion Architecture ──────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — dbt in the Medallion Architecture" />
        <SectionTitle>Where dbt Fits — And Where It Does Not</SectionTitle>

        <Para>
          dbt is a commonly used transformation and orchestration tool for SQL
          models in curated layers; it is not required by the Medallion pattern
          and does not itself define a layer's contract. Its adapter delegates
          query execution and materialization to an underlying engine. Teams
          can use dbt for Bronze-to-Silver and Silver-to-Gold work when the
          selected adapter and compute engine support the required operations.
          File ingestion, streaming, specialized Python processing, and access
          governance may need separate platform components.
        </Para>

        <SubSubTitle>The project structure</SubSubTitle>

        <CodeBox label="dbt project layout mapped onto Bronze/Silver/Gold">{`freshcart_dbt/
├── models/
│   ├── staging/                ← Bronze → Silver staging (one-to-one source mapping)
│   │   ├── _sources.yml        ← define Bronze tables as dbt sources
│   │   └── stg_payments.sql    ← cast types, rename, light cleaning
│   ├── intermediate/           ← optional layer: complex joins / business prep
│   │   └── int_orders_with_payment.sql
│   ├── silver/                 ← curated models (grain/history declared per model)
│   │   ├── _silver.yml         ← schema.yml with tests
│   │   └── orders.sql          ← materialised='incremental', merge
│   └── gold/                   ← Gold layer (business metrics)
│       ├── finance/daily_revenue.sql
│       ├── operations/store_performance.sql
│       └── product/customer_segments.sql
├── tests/generic/               ← custom dbt tests
└── macros/generate_schema_name.sql  ← route models to correct schemas`}</CodeBox>

        <SubSubTitle>Materialisation strategy by layer</SubSubTitle>

        <CodeBox label="Illustrative materialization choices — measure engine behavior">{`staging models:       view when query-time execution and source freshness fit
                      (a view avoids a stored result, not compute or latency cost)
intermediate:         view, ephemeral, or table according to reuse and workload
silver models:        merge/append/replace/table as required by grain and history
gold aggregates:      table or incremental; compare rebuild cost and freshness
gold large facts:     incremental only with a correct key, checkpoint, and replay plan

Materialization names, supported strategies, and generated SQL are adapter-
and version-dependent. Test with the actual warehouse/runtime and measure
cost, freshness, concurrency, and recovery behavior before standardizing.`}</CodeBox>

        <SubSubTitle>What dbt does well, and where Spark/Python takes over</SubSubTitle>

        <CodeBox label="Choose the transformation tool by capability and workload">{`dbt COMMONLY PROVIDES:
  ✓ Version-controlled SQL models and dependency graphs
  ✓ Tests, documentation, and adapter-specific materializations
  ✓ A maintainable interface to the capabilities of the target query engine

dbt ALONE DOES NOT PROVIDE:
  ✗ A universal ingestion connector, raw-object archive, or CDC guarantee
  ✗ A guarantee that a SQL model is fast, cheap, private, or exactly-once
  ✗ A universal streaming runtime or automatic source schema approval
  ✗ Independent access controls beyond those configured in the platform

Do not classify a task as impossible in dbt solely because it handles many
rows, nested data, or masking. If the target engine can express and execute
the transformation in SQL, dbt may orchestrate it; if it needs a specialized
library, continuous event processing, custom binary/file handling, or another
runtime, use the suitable service and define its output contract.

THE BOUNDARY RULE:
  Choose from source interfaces, engine and adapter capabilities, latency,
  data volume, operational ownership, governance, cost, and recovery needs.
  A warehouse SQL SELECT may fit dbt; a custom parser or streaming job may
  fit Spark/Flink/Python. Neither choice is a universal rule for every team.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — Late-Arriving Data Across Layers ───────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Late-Arriving Data" />
        <SectionTitle>Late-Arriving Data — Handling Corrections Across All Three Layers</SectionTitle>

        <Para>
          Late-arriving data — records delivered after their event or business
          timestamp — needs an explicit capture and correction contract. Bronze
          records when it was received; Silver applies ordering and entity
          semantics; Gold updates only when its materialization and backfill
          policy include the affected data. The layer pattern makes these
          responsibilities visible, but does not automatically correct metrics.
        </Para>

        <SubSubTitle>The scenario, and how Bronze and Silver handle it</SubSubTitle>

        <CodeBox label="An event placed March 17 and received March 19">{`SCENARIO:
  Mobile app was offline; the event syncs on 2026-03-19 at 14:00 UTC.
  event_time = 2026-03-17 22:15 UTC (when it actually happened).

LAYER 1 — BRONZE: appended with current ingestion date
  Row written to: bronze/orders/_bronze_date=2026-03-19/
    event_time:   2026-03-17 22:15 UTC  (from the event — the real time)
    _bronze_date: 2026-03-19            (partition — when we received it)
  → Bronze correctly stores it in the 2026-03-19 partition (when received),
    and does NOT retroactively write to the 2026-03-17 partition.

LAYER 2 — SILVER: process using the source's capture/checkpoint contract
  A durable CDC offset or source-object manifest identifies the newly
  captured record even though event_time is old. For a current-state table,
  resolve updates by a source version/sequence or an explicitly defined
  conflict rule; do not assume updated_at sorts every correction correctly.
  If the order is new, insert it with event_time as created_at. If the
  source has no stable offset, use a measured overlap plus periodic
  reconciliation and event-ID deduplication; late data beyond the overlap
  still needs a correction/backfill path.

  Silver.orders for order_id 9284751 now has:
    created_at: 2026-03-17 22:15 UTC  (correct business time)
    updated_at: 2026-03-19 13:59 UTC  (source update time, if supplied)
    _ingested_at: 2026-03-19 14:00 UTC (platform receipt time)
    source_version:  latest accepted source version for this entity`}</CodeBox>

        <SubSubTitle>How Gold reflects the correction, and tuning the overlap window</SubSubTitle>

        <CodeBox label="Gold correction paths and a source-aware incremental filter">{`LAYER 3 — GOLD: correction depends on Gold model type and contract
  CASE A: incremental MERGE — updates the affected key only if the model
    selects the late change and its merge logic replaces the correct record.
  CASE B: partition replacement — explicitly rebuild the affected
    2026-03-17 event-date partition from all relevant Silver records.
  CASE C: the Gold aggregate was ALREADY used in a finance report — the
    correction is a business decision: rebuild and send a correction
    notice, or retain the prior published version with a documented
    restatement policy. Record what changed and which consumers are affected.

ONE POSSIBLE OVERLAP PATTERN WHEN NO SOURCE OFFSET EXISTS:
  {% if is_incremental() %}
      WHERE bronze_ingested_at >= (
          SELECT COALESCE(MAX(bronze_ingested_at), TIMESTAMP '1900-01-01 00:00:00')
                 - INTERVAL '2 hours'
          FROM {{ this }}
      )
  {% endif %}
  Two hours is only an example. Measure source lateness and choose a replay
  window from the source contract and observed distribution. Compare like
  timestamps, advance a checkpoint only after successful publication, and
  deduplicate replayed events. No finite overlap catches arbitrarily late data;
  add reconciliation/backfill for events older than the chosen bound.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 08 — SCD in the Medallion Architecture ──────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — SCD Handling Across Layers" />
        <SectionTitle>Slowly Changing Dimensions — How Each Layer Handles Them</SectionTitle>

        <Para>
          Lesson 15 covered SCD patterns in SQL. In the Medallion Architecture,
          SCDs manifest differently across datasets. Bronze may retain captured
          change records subject to connector behavior and retention; it is not
          automatically a complete event history. Silver may publish current
          state or an explicit version history. Gold can use point-in-time state
          only when the source history and validity-time semantics support it.
          A layer name cannot recover changes that were never captured.
        </Para>

        <SubSubTitle>Bronze — captured changes, and one possible Silver current-state model</SubSubTitle>

        <CodeBox label="An illustrative CDC history and current-state projection">{`BRONZE LAYER — Captured change records, subject to connector and retention policy
  Example only: if these changes are captured and retained:
    order_id=9284751, status='placed',    created_at=2026-03-17 14:00, op='c'
    order_id=9284751, status='confirmed', updated_at=2026-03-17 14:02, op='u'
    order_id=9284751, status='delivered', updated_at=2026-03-17 15:30, op='u'
  The example can support replay for the retained records; it does not guarantee
  a complete history or satisfy every SCD requirement by itself.

SILVER LAYER — Current state (SCD Type 1 equivalent)
  Silver MERGE keeps one row per order_id — the most recent state.
  This is SCD Type 1: overwrite. No history in Silver itself.
    order_id=9284751, status='delivered', created_at=2026-03-17 14:00
  If you need history: verify the capture contract and retention, or build an
  explicit SCD Type 2 model with the required effective-time semantics.`}</CodeBox>

        <SubSubTitle>SCD Type 2 in Silver — via dbt snapshot</SubSubTitle>

        <CodeBox label="A scheduled dbt snapshot — observed changes, not an event-stream substitute">{`customers_scd2 table (Silver):
  dbt_scd_id     ← dbt-generated version identifier (not the business key)
  customer_id    ← business key (same across versions)
  city           ← tracked attribute
  dbt_valid_from ← when dbt observed this version
  dbt_valid_to   ← when dbt observed it was superseded (NULL = current by default)

-- snapshots/customers_snapshot.sql
-- hard_deletes requires a compatible dbt version (introduced in dbt v1.9)
-- and adapter support. YAML properties are preferred for new snapshots.
{% snapshot customers_snapshot %}
{{ config(
    schema         = 'silver',
    unique_key     = 'customer_id',
    strategy       = 'check',
    check_cols     = ['city', 'tier', 'lifetime_order_count',
                      'lifetime_spend', 'last_order_at'],
    hard_deletes   = 'invalidate',
) }}
SELECT customer_id, city, tier, lifetime_order_count,
       lifetime_spend, last_order_at
FROM {{ source('silver', 'customers') }}
{% endsnapshot %}

-- At each scheduled snapshot run, dbt compares the visible row with the prior
-- snapshot. A changed row expires the prior version and inserts a new version.
-- A hard delete is handled according to hard_deletes; choose and test the
-- behavior that matches the source's delete and privacy contract.
-- Changes that happen and revert between snapshot runs are not observed.
-- For exact business-effective times, use a source-provided effective time or
-- complete CDC history; snapshot run time is only an observation boundary.`}</CodeBox>

        <SubSubTitle>Gold&rsquo;s point-in-time join, and the decision tree</SubSubTitle>

        <CodeBox label="Joining to a half-open version interval — only when validity time is appropriate">{`-- models/gold/fct_orders.sql
SELECT
    o.order_id, o.customer_id,
    c.city AS customer_city_at_order_time,
    o.order_amount, o.created_at
FROM {{ ref('silver_orders') }} o
JOIN {{ ref('customers_snapshot') }} c
  ON  o.customer_id = c.customer_id
  AND o.created_at >= c.dbt_valid_from
  AND (o.created_at < c.dbt_valid_to OR c.dbt_valid_to IS NULL)
-- If Emily moved from Seattle to Austin on 2026-02-01:
-- the half-open interval avoids matching both versions at the boundary.
-- This is a true business-time join only if dbt_valid_from/to represent the
-- required effective times. A check snapshot usually records observed changes;
-- use source effective timestamps or CDC when exact change time matters.

IMPLEMENTATION DECISION TREE:
  Does the entity change over time?
    No:  SCD Type 1 in Silver (MERGE overwrite) — simplest
    Yes: Does the business need history?
      No:  SCD Type 1 in Silver — overwrite, no history needed
      Yes: Does Gold need point-in-time join accuracy?
        No:  Choose the least complex history representation that meets reporting
        Yes: Verify source capture and effective-time needs; use CDC, snapshots,
             or a custom SCD2 model, then test a half-open point-in-time join`}</CodeBox>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About the Medallion Architecture</SectionTitle>

        {[
          {
            wrong: '"Bronze is just a staging area — it should be cleaned up or dropped once Silver is built"',
            right: 'Bronze may be needed for replay, lineage, audit, or recovery, but neither indefinite retention nor immutability is universal. Decide whether it is safe to expire, archive, or delete a dataset by checking source re-extraction options, legal/privacy obligations, downstream recovery objectives, and the approved retention policy. A replay claim is valid only for data and metadata still available.',
          },
          {
            wrong: '"If Bronze has 300 million rows and the source only has 10 million, something is broken"',
            right: 'Bronze can contain many versions or events per entity while a source query returns only current rows, so unequal counts are not by themselves proof of a defect. But there is no expected universal multiplier: compare records at the same grain and time window, account for inserts, updates, deletes, filtering, retries, and retention, then reconcile by stable source identity.',
          },
          {
            wrong: '"Once a source schema change reaches Bronze via mergeSchema, it\'s automatically available in Gold too"',
            right: 'A compatible additive change may be accepted by a configured Delta write, but mergeSchema is not a guarantee for all schema changes or a substitute for review. Verify the field and its privacy classification, then deliberately update tested downstream contracts. Silver and Gold may use explicit projections, but exact propagation depends on the models and adapter.',
          },
          {
            wrong: '"Gold should always be built with dbt\'s materialized=\'incremental\' for efficiency"',
            right: 'Choose table, incremental, view, or another materialization from measured workload, freshness, cost, and recovery needs. An incremental model can miss late or corrected data if its filter does not capture every relevant change; a full rebuild can be simpler for some outputs but is not universally faster or cheaper.',
          },
          {
            wrong: '"SCD Type 2 should be applied broadly across Silver, just in case Gold needs history later"',
            right: 'History should match a concrete analytical, audit, or product requirement, because versioned models add storage and operational complexity. If point-in-time joins are required, choose source CDC, a scheduled dbt snapshot, or another SCD2 implementation based on change frequency and effective-time needs. Bronze cannot recover events that were not captured or have expired.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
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
        <SectionTitle>Tracing a Wrong Published Order-Value Metric to Its Root Cause</SectionTitle>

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
            Scenario — FreshCart · Reconcile a March 15 order-value metric
          </div>

          <Para>
            The finance team finds that the March 15 order-value dashboard
            shows $4,183,000, while an independent source-order reconciliation
            using the same currency, time zone, status cohort, discount rule,
            and refund treatment shows $4,215,400. The $32,400 difference is
            exactly 12 orders at an average $2,700 each. A bank statement would
            not be a direct comparator for this metric: settlement timing,
            fees, refunds, and accounting definitions can differ.
          </Para>

          <SubSubTitle>Steps 1-3 — checking each layer against the one below it</SubSubTitle>

          <          CodeBox label="Confirming Gold matches Silver under the same metric contract">{`STEP 1: Check Gold — reproduce the dashboard's published metric
SELECT SUM(net_delivered_order_value_before_refunds) AS source_comparable_order_value
FROM gold.daily_store_order_value
WHERE order_date = '2026-03-15' AND currency = 'USD';
-- Returns: $4,183,000

STEP 2: Recompute the same definition from Silver
SELECT SUM(order_amount - discount_amount) AS silver_order_value
FROM silver.orders
WHERE DATE(created_at AT TIME ZONE 'America/New_York') = '2026-03-15'
  AND currency = 'USD'
  AND status = 'delivered';
-- Returns: $4,183,000  (Silver and Gold agree under the current canonical status set)

STEP 3: Compare Silver row count to source
SELECT COUNT(DISTINCT order_id) FROM silver.orders
WHERE DATE(created_at AT TIME ZONE 'America/New_York') = '2026-03-15'
  AND currency = 'USD'
  AND status = 'delivered';
-- Returns: 9,847 orders

SELECT COUNT(DISTINCT order_id) FROM source.orders
WHERE DATE(created_at AT TIME ZONE 'America/New_York') = '2026-03-15'
  AND currency = 'USD'
  AND status IN ('delivered', 'fulfilled');
-- Returns: 9,859 orders  ← 12 orders missing in Silver!`}</CodeBox>

          <Output>{`The 12 missing orders × avg $2,700 = $32,400 — matches the gap exactly.`}</Output>

          <SubSubTitle>Steps 4-6 — finding the DLQ rejection reason, then fixing it</SubSubTitle>

          <CodeBox label="Identifying the missing orders and the validation rule that rejected them">{`STEP 4: Identify the missing orders
SELECT s.order_id FROM source.orders s
LEFT JOIN silver.orders sv USING (order_id)
WHERE DATE(s.created_at AT TIME ZONE 'America/New_York') = '2026-03-15'
  AND s.currency = 'USD'
  AND s.status IN ('delivered', 'fulfilled')
  AND sv.order_id IS NULL;
-- Returns 12 order_ids. All have source status='fulfilled'.

STEP 5: Check the DLQ
SELECT error_message, COUNT(*) FROM pipeline.dead_letter_queue
WHERE pipeline_name = 'orders_incremental' AND run_date = '2026-03-15'
GROUP BY 1;
-- invalid_status: 'fulfilled' → 12 rows

-- Root cause: Silver's validation rule has
--   status IN ('placed','confirmed','delivered','cancelled')
-- 'fulfilled' was added to the source system on 2026-03-10, with the same
-- business meaning as a delivered order, but was not mapped to the canonical
-- Silver value. The 12 records were quarantined, not silently discarded.

STEP 6: Fix
-- 1. Review the source change with the metric owner; map 'fulfilled' to the
--    canonical delivered state only if the documented semantics agree.
-- 2. Add the approved alias to Silver validation/normalization; update Gold
--    only if its documented metric contract also needs to change.
-- 3. Reprocess DLQ: python dlq_reprocess.py --pipeline orders_incremental --run-date 2026-03-15
-- 4. Silver is updated via MERGE; verify source keys, versions, and row counts.
-- 5. Rebuild or replace the affected Gold date partition and reconcile it
--    with the metric owner before republishing.`}</CodeBox>

          <Output>{`ILLUSTRATIVE INCIDENT TIMELINE: 24 minutes from investigation to verified correction.
KEY ENABLER: The quarantine retained source identity, payload, run, and reason.
Without that record, the pipeline would lack this direct rejection diagnosis;
recovery would depend on the source or another retained copy.`}</Output>

          <Para>
            The Medallion Architecture made this diagnosis possible. Bronze
            retained the captured source records. Silver's quarantine
            recorded the rejected status and reason. Gold was rebuilt from
            corrected Silver without re-extracting only because the required
            source data and metadata were still retained.
            The three-layer separation gave precise control over exactly which
            layer had the problem and exactly what to fix.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. Explain the Medallion Architecture. What belongs in each layer and why?',
            a: `The Medallion Architecture organises a data lakehouse into three progressively refined layers: Bronze, Silver, and Gold. Each layer makes stronger guarantees about data quality and fitness for use than the previous.

Bronze is commonly used as a source-faithful landing layer with provenance metadata and limited transformation. Teams may choose append-oriented storage for replay and audit use cases, but source fidelity, captured changes, mutability, and retention depend on the connector, implementation, and policy. Reprocessing is possible only for the records, schemas, code, dependencies, and permissions still available.

Silver is a curated layer whose contract is declared per dataset. It may contain current entity state, validated events, or versioned history; it does not automatically contain one current row for every entity. Transformations can include typed projections, deterministic deduplication at the declared grain, required-field checks, domain validation, and purpose-specific privacy controls. In the current-state example, Silver answers "what does this entity look like now?" A Delta MERGE can update that projection when the source ordering, checkpoint, tombstone, and replay rules are correct; MERGE alone does not guarantee that late changes are handled.

Gold commonly contains consumer-oriented metrics and products built from curated inputs. Its owner defines the grain, metric, currency, exclusions, freshness, and compatibility contract. A Gold output may be an official published metric for named consumers without becoming the source of record for all underlying events. Rebuild and lineage behavior depend on the chosen architecture.

The separation provides operational benefits: layer contracts help structure diagnosis, and a retained source-faithful input can support replay when the code or transformation changes. These benefits are conditional. A wrong metric can also come from an incorrect definition, an incomplete source capture, a bad join grain, a consumer cache, or an expired retention window; trace lineage and reconcile each boundary rather than assuming the layer label identifies the cause.`,
          },
          {
            q: 'Q2. Why is Silver "current state" while Bronze is "event history"? What does this mean practically?',
            a: `In this design, Bronze is configured as an append-oriented landing layer for selected source changes. What it contains depends on connector capture settings, filters, delete handling, and retention. If an order's INSERT and two UPDATE events are captured and retained, those events can be replayed as a history for that order.

Silver, in contrast, stores one row per business key — the current state of that entity. The three Bronze events for the order are collapsed by the Silver MERGE into a single row with status='delivered'. Silver answers the question "what is this order's current state?" Bronze answers "what happened to this order and in what sequence?"

Bronze may contain more rows than a current-state Silver table because it can retain multiple changes per entity. The size depends on source volume, capture configuration, compaction, and retention; estimate it from measured workload data.

Analysts often use curated Silver or Gold models; engineers may inspect Bronze to debug ingestion. Historical analysis needs retained change records or a deliberately configured SCD Type 2 model. Reprocessing from Bronze works only for the records and metadata still available under the approved retention and deletion policy.

Bronze can support replay without re-extracting from the source only while the required records, metadata, and permissions remain available. Define retention and deletion policies, and confirm whether source re-extraction is still possible before treating Bronze as the recovery copy.`,
          },
          {
            q: 'Q3. How does dbt fit into the Medallion Architecture? What does it handle and what does it not handle?',
            a: `dbt is one commonly used tool for version-controlled SQL transformations and tests; it does not define the Medallion Architecture or provide a universal Bronze-ingestion guarantee. A compatible adapter delegates model execution and materialization to the configured compute engine.

At the Bronze-to-Silver boundary, staging models may cast, rename, validate, or normalize selected source fields. A one-to-one source mapping is a useful convention, not a requirement; models can join or aggregate when their contract needs it. Views compute from underlying relations when queried, so they may reflect recent source changes but still incur compute and latency and do not guarantee that the source itself is fresh.

Silver models may use incremental materialization with a supported merge strategy, but a merge key, source deduplication, checkpoint, ordering rule, and delete handling must be correct. Adapter-generated SQL and available options depend on dbt, adapter, and warehouse/runtime versions; inspect and test the compiled operation rather than assuming it emits a particular statement. A unique_key config does not make duplicate source keys safe automatically.

Gold models may use table, incremental, view, or other supported materializations to express consumer-specific joins and metrics. SQL models can be version-controlled, tested, and documented with lineage. Tests should cover the declared grain, join cardinality, metric definitions, data freshness, and the edge cases that matter to consumers; successful SQL execution alone does not prove those semantics.

dbt is not by itself a raw-object archive, source CDC connector, streaming runtime, or access-control system. File conversion, partitioning, nested data, large-scale deduplication, and masking may be feasible in SQL when the target engine supports them; specialized Python libraries, continuous event processing, or custom file handling may call for another runtime. Choose from source interfaces, latency, engine and adapter capabilities, governance, cost, and recovery requirements—not a universal "SQL means dbt" rule.`,
          },
          {
            q: 'Q4. A Gold metric is wrong. Walk me through how the Medallion Architecture helps you diagnose and fix it.',
            a: `The Medallion Architecture makes diagnosis systematic by allowing layer-by-layer verification, isolating which layer has the problem.

First, I reproduce the published Gold metric with the same date boundary, time zone, currency, grain, status cohort, refund treatment, and filter. I verify the consumer's model version, query, and cache as well as the metric definition. Agreement with an independently computed value is meaningful only if both calculations use the same contract; a bank settlement or source row count may not be a comparable value.

Second, I recompute the equivalent metric from the intended Silver inputs and check join cardinalities and currency/units. If Silver and Gold agree, that only shows the Gold model reproduces those inputs; both can still share a bad source capture or wrong business definition. If they disagree, inspect the Gold transformation, filters, duplicate multiplication, and incremental/backfill coverage.

Third, reconcile stable source identities at the same grain and time window. A lower Silver count can result from intentional filters, rejected records, late data, deletion policy, or missing ingestion; inspect quarantine/DLQ and source offsets. A higher count may reflect event/version grain rather than duplicates; test uniqueness against the declared key instead of comparing unrelated row totals.

Fourth, after identifying the cause, fix the owning contract and replay the affected data. A Gold logic bug may require rebuilding affected partitions. A Silver validation bug may require reviewed rule changes and quarantine replay. A Bronze capture bug may require source re-extraction or a retained-object replay. Verify source versions, deletes, and consumer impact before republishing.

An auditable quarantine/DLQ is a valuable diagnostic when records are rejected, but it is not the only evidence and is not automatic. Design it to retain the appropriate source identity, payload or protected reference, reason, run/version, and reprocessing status under privacy policy. Reconciliation, lineage, job logs, checkpoints, and consumer definitions may also be needed; investigation time depends on the incident.`,
          },
          {
            q: 'Q5. How do you handle a new column added to the source system in a Medallion Architecture?',
            a: `A new source column should propagate through reviewed contracts; it is not guaranteed to appear automatically at every layer.

At Bronze, first inspect the source payload, parser/schema behavior, and privacy classification. A configured Delta write with mergeSchema may accept a compatible additive column, but support depends on Delta and adapter/runtime versions and does not cover every type change, rename, drop, or malformed payload. An explicit source schema may also need a deliberate update. Preserve unknown data in a governed form when required; do not publish a newly arrived sensitive field just because a table can accept it.

At Silver, an explicit projection can keep the new field out until an owner approves it. Decide what the field means, whether it belongs at this grain, how it is typed and validated, whether it is sensitive, and what retention/access rules apply.

The process is: inspect the captured value; review semantics and classification with the data owner; update the Silver projection and tests if approved; and review compatibility with consumers. After deployment, verify the actual schema and values rather than assuming the model run published them correctly.

At Gold, use the new field only where a named consumer or metric requires it. Update the model, test grain and calculations, document lineage, and coordinate any contract change. A field can remain intentionally absent from Gold.

This controlled propagation is one reason teams separate capture, curated, and serving concerns. Bronze schema evolution is conditional, Silver and Gold behavior depends on their models and materializations, and no layer automatically detects every semantic or privacy impact. Monitor schema changes and downstream failures; a change can still break a consumer even when SQL code has not changed.`,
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

      <Divider />

      {/* ── Common Mistakes ───────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Common Mistakes" />
        <SectionTitle>Mistakes Beginners Make Constantly</SectionTitle>

        {[
          {
            q: 'Applying business logic or validation rules directly in the Bronze pipeline "to save a step"',
            a: 'Keep the Bronze contract source-faithful enough for its declared replay and audit purpose, but do not assume that no transformation is ever allowed. Parsing, format conversion, metadata, privacy filtering, and quarantine choices must be explicit; any lossy step should preserve the required original object or an auditable rejection path.',
          },
          {
            q: 'Not updating the Silver validation allowlist when the source system adds a new valid status or enum value',
            a: 'Review new enum values against the source and business contract, then decide whether to map, accept, warn, or quarantine them. A monitored quarantine is not silent loss, but it can still create a publication gap if owners do not alert on its volume and age.',
          },
          {
            q: 'Joining a Gold fact table to a mutable Silver dimension table for historical dates without SCD2',
            a: 'Joining to current dimensions can intentionally answer a current-state question, but it does not necessarily reproduce what was known at the historical event time. For an as-of metric, define whether the time is business-effective or snapshot-observed, retain suitable history, and join on a tested half-open interval.',
          },
          {
            q: 'Configuring a Gold model as incremental without checking that the incremental filter tracks Gold-relevant changes specifically',
            a: 'A broad update timestamp may select more rows than intended, while a narrow event-time filter may miss late corrections. Define the source checkpoint and Gold-relevant change set, make retries safe, and periodically reconcile or backfill according to the model contract.',
          },
          {
            q: 'Scheduling a heavy Bronze OPTIMIZE job without checking what else reads from that table at the same time',
            a: 'OPTIMIZE rewrites files, but Databricks Delta readers use snapshot isolation and are not simply blocked by the operation. Concurrent writes can still conflict, and optimization consumes resources; check the target engine’s concurrency behavior, table layout, workload, and optimization cost before scheduling or filtering compaction.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 20 }}>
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
            error: `dbt model fails — AnalysisException: cannot resolve 'refund_amount' after a source schema change`,
            cause: 'A source added refund_amount, but the Bronze write may not have evolved the table, the parser may not have exposed the field, or the Silver projection may intentionally omit it. The Gold model references a column that is not present in its actual upstream relation.',
            fix: 'Inspect the source payload and the deployed Bronze schema before changing models. Confirm that additive evolution is supported and enabled for the exact Delta/adapter version, classify the field, then update the Silver contract and tests if approved. Run dependent models in order and inspect compiled SQL. Do not assume every schema change is automatically accepted or safe to publish.',
          },
          {
            error: `A current-state Silver model has 300M rows for 10M expected business keys`,
            cause: 'If the declared grain is one row per order_id and profiling confirms the same entity scope, duplicate rows may result from append semantics, duplicate source keys, or a faulty merge key. Row-count comparison alone is not enough when the source and target have different grains or filters.',
            fix: 'Test uniqueness on the declared Silver key and reconcile source identities, filters, and versions. Inspect the adapter strategy and generated SQL; choose merge only if its key and source deduplication are correct. A full refresh may repair the table if the input retains the required records and deletions, but first back up/validate recovery and understand downstream impact. Add repeat-run and uniqueness checks to CI.',
          },
          {
            error: `A historical Gold report changes after a dimension refresh`,
            cause: 'The report joins historical facts to a mutable current-state dimension. That can be expected for a "current customer attributes" view, but it does not answer "what attribute was valid or observed when the order happened?" A changed value may also expose an incorrect grain or join fan-out.',
            fix: 'Name the metric’s time semantics. For as-of reporting, use retained source-effective intervals or history whose observation limits are acceptable, and join with a tested half-open range. For current-state reporting, label it accordingly. Test uniqueness on each side of the join and document restatement behavior when history is corrected.',
          },
          {
            error: `OPTIMIZE and concurrent writes create resource contention or a write conflict`,
            cause: 'OPTIMIZE rewrites files to improve layout. Databricks Delta readers use snapshot isolation, so reads are not generally blocked by compaction; simultaneous writers can still conflict depending on the operations, isolation, table layout, and runtime. The job also consumes compute and I/O, which can affect other workloads.',
            fix: 'Inspect the exact conflict and platform behavior before changing schedules. Consider workload timing, retry handling for safe operations, supported partition predicates (for example, OPTIMIZE table WHERE date < ... on a partitioned table), and automated maintenance options. Do not assume a larger cluster is cheaper or that older partitions can always be optimized with a given predicate; benchmark the deployed table and engine.',
          },
          {
            error: `A Gold model is rebuilt every dbt run even though it is configured as incremental — every run says "23M rows written" rather than the expected delta`,
            cause: 'The incremental predicate and the output grain do not agree. A broad update timestamp can repeatedly select many unchanged business values; a narrow event-time predicate can instead miss late updates, deletes, or dimension changes. The adapter may also report processed rows differently from rows materially changed.',
            fix: 'Define how every relevant source change maps to affected output keys or partitions. Use a durable checkpoint or bounded replay with reconciliation, handle deletes, and verify adapter-specific merge/replace behavior. Compare a full rebuild against incremental output on representative data; choose based on measured cost, freshness, correctness, and operational simplicity rather than a fixed row-count threshold.',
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
              <span style={{
                fontSize: 10, fontWeight: 700, color: 'var(--muted)',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase',
              }}>Cause: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.cause}</span>
            </div>
            <div>
              <span style={{
                fontSize: 10, fontWeight: 700, color: 'var(--accent)',
                fontFamily: 'var(--font-mono)', letterSpacing: '.1em', textTransform: 'uppercase',
              }}>Fix: </span>
              <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{item.fix}</span>
            </div>
          </div>
        ))}
      </section>

      {/* ── Key Takeaways ────────────────────────────────────────────── */}

      <DEWorkshop title="Give each layer an explicit grain"
        objective="Use Bronze, Silver and Gold as quality contracts while preserving both event history and current entity state."
        prerequisites="Ingestion, CDC, deduplication and declared table grain.">
        <p>Bronze receives three updates about two orders and one malformed record. A current-state Silver table should not contain four rows simply because Bronze does. But a valid Silver event table may preserve all accepted events. The layer name does not determine the grain; the dataset contract does.</p>
        <WorkshopCode language="python" expectedOutput={"bronze=4 accepted_events=3 quarantined=1\nsilver_current_orders=2\ngold_current_total=350"}>{`bronze = [
    {"id": 7, "version": 1, "amount": 100},
    {"id": 8, "version": 1, "amount": 250},
    {"id": 7, "version": 2, "amount": 100},
    {"id": 9, "version": 1, "amount": "bad"},
]
accepted = [r for r in bronze if type(r["amount"]) is int]
quarantine = [r for r in bronze if type(r["amount"]) is not int]
current = {}
for row in sorted(accepted, key=lambda r: r["version"]):
    current[row["id"]] = row
print(f"bronze={len(bronze)} accepted_events={len(accepted)} quarantined={len(quarantine)}")
print(f"silver_current_orders={len(current)}")
print(f"gold_current_total={sum(r['amount'] for r in current.values())}")`}</WorkshopCode>
        <p>The demonstration uses a known version order and a single currency. In production validate tied versions, late deletes and currency scale. Gold's current total is a specific metric; it is not automatically recognized revenue, settled cash or an event count.</p>
        <h3>Practice: introduce a business correction</h3>
        <p>Finance changes a metric definition while ingestion remains healthy. Identify which layers need rebuilding and how you preserve the prior report for comparison.</p>
        <WorkshopAnswer>
          <p>Rebuild the affected Gold model from the appropriate trusted inputs, using a recorded code and input version. Silver changes only if its own contract changed. Preserve or identify the previously published report version within retention policy. Compare the old and new definitions with finance before switching consumers.</p>
          <p>Completion evidence: write the input contract, output grain, rejection policy and freshness target for each layer. Do not treat automatic schema widening as permission to expose newly arriving sensitive fields.</p>
        </WorkshopAnswer>
        <p>Related tutorial: <a href="/learn/data-engineering/data-quality">quality gates and reconciliation</a>.</p>
      </DEWorkshop>

      <section style={{ marginTop: 40 }} aria-label="Official references">
        <SectionTag text="// Official References" />
        <SectionTitle>Primary Documentation for Platform-Specific Behavior</SectionTitle>
        <Para>
          Medallion layers are a design convention, while parser behavior,
          schema evolution, concurrency, materializations, and snapshot
          semantics depend on the versions and services in use. Consult the
          deployed versions before applying these examples.
        </Para>
        <ul style={{ color: 'var(--muted)', lineHeight: 2, paddingLeft: 22 }}>
          <li><a href="https://docs.databricks.com/aws/en/lakehouse/medallion" target="_blank" rel="noreferrer">Databricks: Medallion architecture</a></li>
          <li><a href="https://spark.apache.org/docs/latest/sql-data-sources-json.html" target="_blank" rel="noreferrer">Apache Spark: JSON data source options</a></li>
          <li><a href="https://docs.delta.io/delta-batch.html#schema-validation" target="_blank" rel="noreferrer">Delta Lake: schema validation and evolution</a></li>
          <li><a href="https://docs.delta.io/concurrency-control/" target="_blank" rel="noreferrer">Delta Lake: concurrency control</a></li>
          <li><a href="https://docs.databricks.com/aws/en/optimizations/isolation" target="_blank" rel="noreferrer">Databricks: isolation levels and write conflicts</a></li>
          <li><a href="https://docs.databricks.com/aws/en/tables/operations/optimize" target="_blank" rel="noreferrer">Databricks: OPTIMIZE and data layout</a></li>
          <li><a href="https://docs.getdbt.com/reference/resource-configs/databricks-incremental-models" target="_blank" rel="noreferrer">dbt-databricks: incremental strategies</a></li>
          <li><a href="https://docs.getdbt.com/reference/snapshot-configs" target="_blank" rel="noreferrer">dbt: snapshot configurations</a></li>
          <li><a href="https://docs.getdbt.com/reference/commands/snapshot" target="_blank" rel="noreferrer">dbt: snapshot command and observation cadence</a></li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'Medallion is a design pattern, not a mandatory three-table implementation. Define each dataset contract: inputs, grain, transformations, quality checks, owners, consumers, freshness, privacy, retention, and recovery behavior.',
        'Bronze often favors source fidelity and provenance, but it is not necessarily byte-for-byte raw, append-only, immutable, or permanent. Capture, correction, deletion, retry, retention, and replay guarantees depend on the source and implementation.',
        'Silver may contain current entities, validated event history, or versioned dimensions. This lesson uses a current-state example. Deduplicate only when the declared grain requires it, and use source ordering/tombstones and stable tie-breakers.',
        'Quality checks should have explicit outcomes: accepted, warned, quarantined, or rejected with auditable identity and reason. A filter that removes a bad row is not a DLQ, and a quarantine is useful only when monitored and governed.',
        'PII handling requires classification, purpose limitation, effective permissions, retention, and suitable masking/tokenization. A deterministic unsalted hash can be guessed and is not anonymization; omitting a field from a query does not revoke access.',
        'Gold is a consumer-facing data product with defined grain, metric, currency, exclusions, and restatement behavior. It may be the official published value for named consumers, while the source of record for underlying events remains elsewhere.',
        'dbt is one option for SQL transformations. Adapter materializations and capabilities vary; validate compiled SQL and deployed versions. Select dbt, Spark, Flink, or another runtime based on actual workload, latency, source interfaces, governance, cost, and recovery requirements.',
        'Late data requires durable source checkpoints or a measured overlap/reconciliation policy. A fixed overlap cannot capture arbitrarily late records. Gold must explicitly update or rebuild affected keys/partitions, and published corrections may require restatement.',
        'SCD Type 2 can support historical analysis when source capture and validity-time semantics fit the question. Scheduled dbt snapshots record observed states and can miss intermediate changes between runs; use source effective times or CDC when exact business-time history is required.',
        'Schema evolution is conditional: compatible additive Delta changes may be accepted when configured, but not every source change is safe or supported. Review privacy and semantics, then test each downstream contract and consumer.',
        'A DLQ/quarantine is one diagnostic input, not the only source of truth about pipeline health. Combine it with source reconciliation, lineage, job logs, checkpoints, and the consumer’s metric definition.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 34 covers warehouse internals — how columnar projection, pruning, caching, clustering, and distribution can affect measured work and cost, and why the result depends on the data, engine, and workload.
        </p>
        <Link href="/learn/data-engineering/warehouse-concepts" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 34 → Data Warehouse Concepts — Columnar Storage and Distribution
        </Link>
      </div>
    </LearnLayout>
  )
}
