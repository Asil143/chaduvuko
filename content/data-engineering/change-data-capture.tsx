import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Change Data Capture (CDC) — Deep Dive — Data Engineering | Chaduvuko',
  description:
    'CDC from first principles — WAL internals, Debezium architecture, Schema Registry, the Outbox Pattern, event ordering guarantees, schema evolution handling, and operating CDC in production.',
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

export default function CDCModule() {
  return (
    <LearnLayout
      title="Change Data Capture (CDC) — Deep Dive"
      description="WAL internals, Debezium architecture, Schema Registry, the Outbox Pattern, event ordering, and operating CDC in production."
      section="Data Engineering — Lesson 27"
      readTime="70 min"
    >

      {/* ── Part 01 — What CDC Actually Is ───────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — What CDC Actually Is" />
        <SectionTitle>CDC From First Principles</SectionTitle>

        <Para>
          Lesson 26 introduced CDC as one of three ingestion patterns. This lesson
          goes much deeper — the internal mechanics of the WAL, how Debezium turns
          logical changes into structured events, optional Schema Registry
          compatibility contracts, the Outbox Pattern for the database/broker
          dual-write gap, event ordering guarantees and their limits, and what it
          takes to operate CDC reliably in production.
        </Para>

        <Para>
          CDC is a powerful and complex ingestion pattern. A configured connector can
          capture committed row-level changes for selected tables, including deletes
          when the source and connector support them. It does not capture every
          database action: reads are not changes, DDL handling varies, and publications,
          table filters, replica identity, and connector settings define what is emitted.
          Log-based CDC can reduce polling delay, but it is asynchronous rather than
          instantaneous.
          Before-image coverage depends on replica identity and source settings. It
          introduces infrastructure (Kafka, Debezium, and optionally Schema Registry), operational
          requirements (WAL configuration, replication slot monitoring), and
          correctness challenges (event ordering, replay-safe delivery, schema
          evolution) that query-based ingestion patterns do not have.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            Eight topics this lesson covers in depth
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {[
              { num: '01', name: 'WAL internals', desc: 'What the WAL is, how logical replication works, LSN tracking.' },
              { num: '02', name: 'Debezium architecture', desc: 'Connector lifecycle, snapshot modes, event structure.' },
              { num: '03', name: 'Schema contracts', desc: 'Optional Schema Registry, Avro schemas, compatibility modes.' },
              { num: '04', name: 'Outbox Pattern', desc: 'Solving dual-write with transactional outbox.' },
              { num: '05', name: 'Event ordering', desc: 'What CDC guarantees and where ordering breaks down.' },
              { num: '06', name: 'Schema evolution', desc: 'Coordinate source DDL, connector metadata, and consumer compatibility.' },
              { num: '07', name: 'CDC for analytics', desc: 'Landing CDC events in a data lake efficiently.' },
              { num: '08', name: 'Production operations', desc: 'Monitoring, slot lag, failure recovery, scaling.' },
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

        <TryThis>
          Before reading further, try to answer from Lesson 26 alone: what does
          CDC capture that a nightly incremental job on <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>updated_at</code> cannot?
          Keep that answer in mind through Part 06 (ordering) and Part 10&rsquo;s
          Real World case — it&rsquo;s the same gap, seen from two different angles.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — WAL Internals ───────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — WAL Internals" />
        <SectionTitle>The Write-Ahead Log — What It Is and How CDC Reads It</SectionTitle>

        <Para>
          The Write-Ahead Log (WAL) is central to PostgreSQL crash recovery. WAL
          records are flushed before the corresponding data pages must be written;
          after a crash, PostgreSQL replays the required records to recover a
          transactionally consistent database. The WAL is an ordered stream of
          physical and transaction records, not a ready-made table-change feed.
          It can contain records for work that later aborts, and the server recycles
          or removes old segments when they are no longer needed.
        </Para>

        <Para>
          CDC leverages the WAL not for crash recovery but for change streaming.
          Logical decoding interprets relevant WAL records and exposes committed
          changes through a logical replication protocol or SQL functions. A decoding
          output plugin and connector turn those records into row events; configured
          publications, table filters, and replica identity affect what can be
          produced. The physical WAL representation is internal and is not a
          guaranteed before/after row image for every operation.
        </Para>

        <SubSubTitle>The three WAL levels</SubSubTitle>

        <CodeBox label="WAL levels add decoding information; they do not promise full row images">{`MINIMAL:
  Records only what is needed for crash recovery.
  Does not include the information required for logical decoding.

REPLICA:
  Adds information used for WAL archiving and physical replication.
  Whether logical decoding can operate at this level depends on PostgreSQL
  version and slot configuration; check the deployed server documentation.

LOGICAL:
  Adds information needed for logical decoding. It does NOT automatically
  record full before and after images of every changed row. Old-row data
  depends on replica identity, table shape, and the decoding connector.
  Explicitly changing wal_level requires a server restart; some newer
  PostgreSQL releases can raise effective_wal_level when logical slots
  exist. Verify both the release and managed-service behavior.

RELATED SETTINGS TO SIZE AND VERIFY:
  max_replication_slots  # capacity for the required logical slots
  max_wal_senders        # capacity for replication connections
  wal_sender_timeout     # connection timeout, not a CDC correctness switch
  Choose values for the deployment and its other replication consumers;
  the example values in configuration guides are not universal sizing advice.`}</CodeBox>

        <SubSubTitle>Logical decoding and the LSN</SubSubTitle>

        <CodeBox label="Logical decoding interfaces and what an LSN does">{`HOW LOGICAL DECODING WORKS:
  PostgreSQL exposes two interfaces for logical decoding:
  1. pg_logical_slot_get_changes() — pull-based SQL function
  2. Streaming replication protocol — push-based (what Debezium uses)

  Debezium connects as a logical replication client over PostgreSQL's
  replication protocol, then decodes the supported logical changes into events
  rather than applying WAL records to a physical standby database.

LOG SEQUENCE NUMBER (LSN):
  An LSN is a PostgreSQL WAL position, commonly displayed as two hexadecimal
  components such as 0/1A3F2B8. It is useful source-position metadata, but an
  LSN alone is not a globally unique event ID and should not be compared across
  unrelated database timelines as if it were one universal clock.

  confirmed_flush_lsn is the position the logical-slot client has acknowledged;
  it does not prove that every downstream sink has durably applied the event.
  restart_lsn is the oldest WAL position the slot might still need, so it is
  useful for estimating slot-related WAL retention. Neither number is the same
  as a Kafka consumer offset or end-to-end processing lag.

  Inspect logical slots (NULL positions are possible):
    SELECT slot_name, active, restart_lsn, confirmed_flush_lsn,
           pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn) AS retained_distance_bytes,
           pg_wal_lsn_diff(pg_current_wal_lsn(), confirmed_flush_lsn) AS unconfirmed_distance_bytes
    FROM pg_replication_slots
    WHERE slot_type = 'logical';
  These LSN distances are not exact disk-usage or consumer-lag measurements.
  Correlate them with actual WAL-directory or managed-service disk metrics.`}</CodeBox>

        <SubSubTitle>What the WAL actually contains</SubSubTitle>

        <CodeBox label="A SQL update and a conceptual decoded row change">{`APPLICATION EXECUTES:
  BEGIN;
  UPDATE orders SET status = 'delivered', delivered_at = NOW()
  WHERE order_id = 9284751;
  COMMIT;

CONCEPTUAL LOGICAL CHANGE (not the physical WAL byte layout):
  operation: UPDATE
  relation:  orders
  key:       [9284751]
  before:    [9284751, 'confirmed', NULL]  -- if available under replica identity
  after:     [9284751, 'delivered', '2026-03-17 20:14:32 UTC']
  commit:    2026-03-17 20:14:32.847 UTC

The physical WAL contains version-dependent records and may not contain this
complete old row. Logical decoding emits committed row changes according to
the table's replica identity and output-plugin behavior. A missing old image
does not mean the update did not occur; it means the configured source
information does not provide every previous column value.`}</CodeBox>

        <CodeBox label="How logical decoding turns that into a Debezium event">{`1. PostgreSQL reads WAL and performs logical decoding on the server
2. PostgreSQL's 'pgoutput' plugin produces logical replication messages
3. Debezium receives and interprets those messages via the replication protocol
4. Debezium wraps the decoded event in an envelope, published to Kafka:

{
  "payload": {
    "before": {"order_id": 9284751, "status": "confirmed", "delivered_at": null},
    "after":  {"order_id": 9284751, "status": "delivered",
               "delivered_at": 1773778472000000},  -- microseconds since epoch
    "source": {
      "connector": "postgresql", "name": "freshcart", "db": "freshcart_prod",
      "ts_ms": 1773778472847, "snapshot": "false",
      "sequence": "[...]",  -- connector/version-specific source coordinates
      "table": "orders", "txId": 847291, "lsn": "connector-specific position"
    },
    "op": "u",             -- u=update, c=create, d=delete, r=read/snapshot
    "ts_ms": 1773778472901  -- illustrative Debezium processing time
  }
  }

  This envelope is illustrative, not a byte-for-byte or version-independent
  Debezium schema. Timestamp units, field names, sequence coordinates, and
  available before values must be checked against the deployed connector version.`}</CodeBox>

        <Output>{`KEY FIELDS FOR DATA ENGINEERS:
op:           the operation type
before:       prior values when available; not guaranteed to be a full row
after:        resulting row values when present in this event shape
source.lsn:   source position; interpret with connector/version context
source.txId:  transaction metadata where provided and configured
source.ts_ms: source-side timestamp where provided; check its semantics
ts_ms:        Debezium processing timestamp in the event envelope`}</Output>
      </section>

      <Divider />

      {/* ── Part 03 — Debezium Architecture ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Debezium Architecture" />
        <SectionTitle>Debezium — Architecture and Lifecycle</SectionTitle>

        <Para>
          Debezium is a distributed platform for CDC built on top of Apache Kafka
          Connect. It provides production-ready connectors for PostgreSQL, MySQL,
          MongoDB, SQL Server, Oracle, and others. Understanding how Debezium
          works internally — not just how to configure it — is what lets you
          diagnose problems, tune performance, and design CDC pipelines that
          behave correctly under failure.
        </Para>

        <SubSubTitle>Component architecture</SubSubTitle>

        <CodeBox label="Source DB, Kafka Connect, Kafka, and consumers">{`SOURCE DB          KAFKA CONNECT           KAFKA              CONSUMERS
─────────────────────────────────────────────────────────────────────────
PostgreSQL    ←──  Debezium           →   Topic:             Spark
(primary)          PostgreSQL             freshcart.cdc       Streaming
                   Connector              .public.orders
                   (Kafka Connect         Topic:             Python
Replication  ←──   Worker process)   →   freshcart.cdc      Consumer
Slot                                      .public.customers
                   Schema Registry   →   Topic:             Flink
                   (sidecar)              freshcart.cdc
                                          .public.payments

KAFKA CONNECT:
  - Distributed worker framework that runs connector plugins
  - Scales horizontally — multiple workers share connector load
  - Stores connector offsets in a worker-configured Kafka topic
    (commonly named connect-offsets; the configured topic name can differ)
  - REST API: POST/GET/DELETE connectors, check status, restart

DEBEZIUM POSTGRESQL CONNECTOR:
  - Connects to PostgreSQL as a logical replication client
  - Receives logical messages via the streaming replication protocol
  - PostgreSQL's pgoutput plugin decodes WAL on the server
  - Publishes one Kafka message per database row change
  - Kafka message key: normally the row key, subject to connector and
    transformation configuration; Kafka uses the serialized key for routing
  - Connector and worker versions/configuration determine supported
    delivery guarantees and recovery behavior`}</CodeBox>

        <SubSubTitle>Offset storage and the delivery guarantee</SubSubTitle>

        <CodeBox label="Where position is tracked, and why duplicates are possible">{`        KAFKA TOPIC NAMING:
          Current Debezium PostgreSQL configuration uses topic.prefix.
          Example prefix: freshcart.cdc
          A table topic can be named freshcart.cdc.public.orders.
          Topic naming and routing can be changed by connector/transform settings.
          Separate table topics allow independent consumer groups, but do not
          provide cross-topic ordering or atomic consumption.

OFFSET STORAGE:
  Kafka Connect persists source offsets in its configured internal offset
  storage; PostgreSQL separately tracks logical-slot positions such as
  restart_lsn and confirmed_flush_lsn. These are related recovery state,
  not interchangeable positions and not downstream-sink checkpoints.
  On restart, the connector uses its stored source offset and reconciles
  with the PostgreSQL slot according to the connector's recovery protocol.

DELIVERY GUARANTEE:
  Use at-least-once/replay-safe processing as the default design assumption.
  A compatible Kafka Connect worker and connector may support source exactly-
  once behavior under specific versions and configuration; verify that support
  rather than assuming it. It does not make writes to an external warehouse
  atomic with Kafka. Consumers should remain idempotent because retries,
  sink failures, and replay can otherwise repeat effects.`}</CodeBox>

        <SubSubTitle>Connector configuration — the critical parameters</SubSubTitle>

        <CodeBox label="Connection, table selection, and column filtering">{`{
  "name": "freshcart-orders-cdc",
  "config": {
    "connector.class": "io.debezium.connector.postgresql.PostgresConnector",

    // Source database connection:
    "database.hostname":    "postgres-primary.internal",
    "database.port":        "5432",
    "database.user":        "debezium",
    "database.password":    "\${file:/secrets/debezium.properties:db.password}",
    "database.dbname":      "freshcart_prod",
    "topic.prefix":         "freshcart.cdc", // current topic-name prefix

    // Choose an include list OR an exclude list for this connector:
    "table.include.list": "public.orders,public.customers,public.payments",

    // Column filtering; verify the exact emitted schema with the connector:
    "column.exclude.list": "public.customers.raw_phone,public.customers.ssn"
    // Excluded columns are filtered from event values; do not assume they
    // appear as null. Key columns may still be included. This filter alone
    // is not a complete privacy or deletion control.
  }
}`}</CodeBox>

        <Output>{`The "\${file:...}" syntax above is genuine Kafka Connect config-provider
syntax — it resolves the password from a local properties file at runtime,
not a template bug. This is one of the few places in this lesson where
"\${" is correct as written.`}</Output>

        <SubSubTitle>Snapshot mode, topic naming, and serialization</SubSubTitle>

        <CodeBox label="Logical replication plugin, initial snapshot, and Kafka Connect converters">{`"plugin.name":        "pgoutput",    // built into PostgreSQL 10+
"slot.name":          "debezium_freshcart",
"publication.name":   "dbz_freshcart_pub",

"snapshot.mode":           "initial",       // initial snapshot, then stream changes
// Other mode names and supported behavior vary by Debezium version.
// Current versions use "no_data" for a no-data snapshot; do not copy
// old "schema_only" examples without checking the deployed version.

"topic.prefix": "freshcart.cdc",
// Results in topics: freshcart.cdc.public.orders, freshcart.cdc.public.customers

// Optional: use Confluent's Kafka Connect AvroConverter with Schema Registry.
// KafkaAvroSerializer is a producer API, not a Kafka Connect converter.
"key.converter":   "io.confluent.connect.avro.AvroConverter",
"value.converter": "io.confluent.connect.avro.AvroConverter",
"key.converter.schema.registry.url":   "http://schema-registry:8081",
"value.converter.schema.registry.url": "http://schema-registry:8081"`}</CodeBox>

        <SubSubTitle>Connector heartbeats and event flattening</SubSubTitle>

        <CodeBox label="Heartbeat configuration and event shape">{`"heartbeat.interval.ms": "30000",  // emit periodic connector heartbeat records
// Heartbeats can help track connector progress for quiet captured tables,
// but are not a substitute for monitoring slot lag and retained WAL.
// Verify the behavior with the deployed connector, source activity, and config.

"transforms":             "unwrap",
"transforms.unwrap.type": "io.debezium.transforms.ExtractNewRecordState",
"transforms.unwrap.add.fields":           "op,table,lsn,source.ts_ms",
"transforms.unwrap.delete.handling.mode": "rewrite",
// ExtractNewRecordState flattens the envelope:
// BEFORE: {before: {...}, after: {...}, op: "u", source: {...}}
// AFTER:  {order_id: 9284751, status: "delivered", __op: "u", __lsn: ...}
// Simpler for consumers, but loses the before image and some envelope
// context. Verify delete/tombstone options for the deployed Debezium version.`}</CodeBox>

        <SubSubTitle>Tombstones and type handling</SubSubTitle>

        <CodeBox label="Delete tombstones, and safe decimal/interval serialization">{`"tombstones.on.delete": "true",
// After a DELETE event, Debezium emits a tombstone (null-value message)
        // with the same key. On compacted topics, a tombstone can eventually remove
        // the latest keyed value after compaction. It is not an immediate or universal
        // purge of historical records, backups, or copies on other topics.
        // Consumers must handle null-value messages without crashing.

"decimal.handling.mode": "string",
// Options: precise (Avro Decimal), double (may lose precision), string
// (decimal text; consumers must parse it with an appropriate decimal type).
// Choose a representation supported by the complete producer/consumer contract.

"interval.handling.mode": "string"`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 04 — Schema Registry ────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Schema Registry" />
        <SectionTitle>Schema Registry — Optional Contracts and Compatibility</SectionTitle>

        <Para>
          Schema Registry is an optional service for managing serialized schemas,
          not a requirement for CDC itself. When a deployment uses a compatible
          Kafka Connect converter and registry, the registry can store schemas
          and apply configured compatibility checks. It does not automatically
          make every source DDL change safe, upgrade application code, or ensure
          every consumer uses the expected schema. Without a registry, teams can
          still version and validate a contract through other controls, but then
          they must implement those checks and rollout practices themselves.
        </Para>

        <SubSubTitle>The producer–registry–consumer contract</SubSubTitle>

        <CodeBox label="How a schema ID gets embedded in every message">{`KAFKA CONNECT CONVERTER                SCHEMA REGISTRY         CONSUMER (Spark/Python)
──────────────────────────────────────────────────────────────────────────────────────
Detects orders table has:
  order_id: INT8, status: VARCHAR, amount: DECIMAL

When configured, the AvroConverter registers the schema
→ POST /subjects/freshcart.cdc.public.orders-value/versions
Receives schema_id: 42

Serializes message:                    Stores schema:
[magic_byte=0][schema_id=42][avro..]   ID 42 → Avro schema for orders v1
→ Publishes to Kafka topic

                                                                Consumer reads message:
                                                                Sees [schema_id=42][...]
                                                                Fetches schema 42 from
                                                                registry, deserializes
                                                                → {order_id: 9284751,
                                                                   status: "delivered",
                                                                   amount: 380.00}`}</CodeBox>

        <SubSubTitle>Schema evolution — adding a column</SubSubTitle>

        <CodeBox label="An additive schema change requires coordinated metadata and readers">{`Source migration:
  ALTER TABLE orders ADD COLUMN delivery_fee DECIMAL(6,2);

PostgreSQL logical replication does not carry this DDL statement as an ordinary
WAL change event. Connector metadata refresh and schema-change notifications
depend on the connector version and configuration; verify the next row event.

If the configured converter registers a new Avro schema, a decimal field can
be represented with the Avro decimal logical type, for example:
  {"name":"delivery_fee","type":["null",{"type":"bytes","logicalType":"decimal","precision":6,"scale":2}],"default":null}

BACKWARD checks whether the new reader can read data from the old writer.
FORWARD checks whether the old reader can read data from the new writer.
Test the actual schemas and consumer configuration; do not assume every client
will ignore or default a field in the same way.`}</CodeBox>

        <SubSubTitle>Compatibility modes</SubSubTitle>

        <CodeBox label="Schema Registry modes describe reader/writer directions">{`BACKWARD:\n  A new reader schema can read data written with the previous schema.\n\nFORWARD:\n  The previous reader schema can read data written with the new schema.\n\nFULL:\n  Both backward and forward checks must pass.\n\nNONE:\n  No compatibility checks are performed.\n\nDefaults, transitivity, and permitted schema changes depend on registry\nconfiguration and serialization format. Verify the configured mode and test\nthe actual writer/reader schema pair; do not assume only additive changes pass.`}</CodeBox>

        <SubSubTitle>Consuming Avro CDC events in Python</SubSubTitle>

        <CodeBox label="Use the current Consumer and AvroDeserializer APIs">{`from confluent_kafka import Consumer
from confluent_kafka.schema_registry import SchemaRegistryClient
from confluent_kafka.schema_registry.avro import AvroDeserializer
from confluent_kafka.serialization import (
    MessageField,
    SerializationContext,
    SerializationError,
)

schema_registry = SchemaRegistryClient({
    'url': 'http://schema-registry:8081',
})
key_deserializer = AvroDeserializer(schema_registry)
value_deserializer = AvroDeserializer(schema_registry)

consumer = Consumer({
    'bootstrap.servers':   'kafka:9092',
    'group.id':            'freshcart-cdc-silver-writer',
    'auto.offset.reset':   'earliest',
    'enable.auto.commit':  False,   # manual commit for at-least-once
})
consumer.subscribe(['freshcart.cdc.public.orders', 'freshcart.cdc.public.payments'])

def process_event(msg) -> None:
    """Deserialize and process one event; keep source key and operation."""
    context = SerializationContext(msg.topic(), MessageField.KEY)
    key = key_deserializer(msg.key(), context) if msg.key() is not None else None

    if msg.value() is None:
        # Tombstone: null value with the same key, distinct from the delete event.
        handle_tombstone(key)
        return

    context = SerializationContext(msg.topic(), MessageField.VALUE)
    event = value_deserializer(msg.value(), context)
    op = event.get('__op') or event.get('op')
    if op in ('c', 'r', 'u'):
        upsert_to_silver(event)
    elif op == 'd':
        mark_deleted_in_silver(key, event)
    else:
        raise ValueError(f'Unhandled CDC operation: {op!r}')`}</CodeBox>

        <CodeBox label="Commit only after the idempotent sink write succeeds">{`try:
    while True:
        msg = consumer.poll(1.0)
        if msg is None:
            continue
        if msg.error():
            raise RuntimeError(f'Kafka consumer error: {msg.error()}')

        process_event(msg)
        committed = consumer.commit(message=msg, asynchronous=False)
        if any(partition.error is not None for partition in committed):
            raise RuntimeError('Kafka offset commit failed')
        # This commit is still not atomic with the external sink write.

except SerializationError as e:
    # Do not commit a record that could not be deserialized.
    # Alert and quarantine/recover it; repeated retries can block a partition.
    raise RuntimeError(f'CDC serialization failure: {e}') from e
finally:
    consumer.close()`}</CodeBox>
        <Para>
          A successful sink write and a Kafka offset commit are separate operations
          unless the sink participates in a supported transaction protocol. A crash
          after the write but before the commit can replay the event, so the sink
          write itself must be idempotent or deduplicated using a suitable source
          version and key. Committing only after the write prevents skipping that
          event, but does not by itself make the two systems atomic.
        </Para>
      </section>

      <Divider />

      {/* ── Part 05 — The Outbox Pattern ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — The Outbox Pattern" />
        <SectionTitle>The Outbox Pattern — Reliable Event Publishing Without Dual-Write</SectionTitle>

        <Para>
          The Outbox Pattern is one of the most elegant applications of CDC in
          microservices architecture. It solves a fundamental distributed systems
          problem: how do you atomically update a database <em>and</em> publish
          an event to Kafka, when these are two different systems that cannot
          participate in a single transaction?
        </Para>

        <SubSubTitle>The dual-write problem</SubSubTitle>

        <CodeBox label="Why the naive approach cannot be made safe">{`NAIVE APPROACH (incorrect):
  BEGIN;
  UPDATE payments SET status = 'captured', captured_at = NOW()
  WHERE payment_id = 'pay_xxx';
  COMMIT;                                     -- Step 1: DB write succeeds
  producer.send('payments.captured', event)   -- Step 2: Kafka publish

FAILURE MODES:
  A) DB write succeeds, process crashes before Kafka publish
     → downstream services never notified — inconsistency
  B) If the order is reversed or publication occurs before DB commit:
     Kafka publish succeeds, DB write fails (rolled back)
     → downstream services fulfill an order that was never paid for

KAFKA TRANSACTIONS AND XA:
  Kafka supports transactions for Kafka records and, in supported processing
  patterns, Kafka consumer offsets. That does not by itself create one atomic
  transaction spanning PostgreSQL and Kafka. Cross-resource two-phase commit
  requires compatible coordinators/resources and has operational trade-offs;
  assess it for the actual system rather than assuming Kafka/PostgreSQL share
  an XA transaction or declaring XA universally too slow.`}</CodeBox>

        <SubSubTitle>Step 1-2 — the outbox table and the atomic write</SubSubTitle>

        <CodeBox label="Writing the business update and the event in one transaction">{`-- STEP 1: Create an outbox table (in the application database):
CREATE TABLE outbox_events (
    event_id        UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    aggregate_type  VARCHAR(50) NOT NULL,   -- 'order', 'payment', etc.
    aggregate_id    VARCHAR(50) NOT NULL,   -- the entity's ID
    event_type      VARCHAR(100) NOT NULL,  -- 'PaymentCaptured', etc.
    payload         JSONB       NOT NULL,   -- event data
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_outbox_created ON outbox_events(created_at);

-- STEP 2: Application writes to both payments AND outbox atomically.
-- Insert an event only when the business update actually changed a row:
BEGIN;
WITH changed AS (
    UPDATE payments
    SET status = 'captured', captured_at = NOW()
    WHERE payment_id = 'pay_xxx' AND status <> 'captured'
    RETURNING payment_id, amount, currency, merchant_id, captured_at
)
INSERT INTO outbox_events (aggregate_type, aggregate_id, event_type, payload)
SELECT
    'payment', payment_id, 'PaymentCaptured',
    jsonb_build_object(
        'payment_id', payment_id, 'amount', amount, 'currency', currency,
        'merchant_id', merchant_id, 'captured_at', captured_at
    )
FROM changed;
COMMIT;
-- The business update and event row commit together. Add request/idempotency
-- rules for retries so a repeated business command does not create a second
-- domain event unintentionally.`}</CodeBox>

        <SubSubTitle>Step 3 — Debezium reads the outbox via CDC</SubSubTitle>

        <CodeBox label="The Outbox Event Router transform">{`{
  "transforms": "outbox",
  "transforms.outbox.type": "io.debezium.transforms.outbox.EventRouter",
  "transforms.outbox.table.field.event.id":      "event_id",
  "transforms.outbox.table.field.event.key":     "aggregate_id",
  "transforms.outbox.table.field.event.payload": "payload",
  "transforms.outbox.route.by.field":            "aggregate_type",
  "transforms.outbox.route.topic.replacement":   "outbox.\${routedByValue}"
}
// Routes events to Kafka topics by aggregate_type:
// 'payment' events → Kafka topic: outbox.payment
// 'order' events   → Kafka topic: outbox.order
// The "\${routedByValue}" above is genuine Debezium SMT placeholder syntax —
// not a template bug.`}</CodeBox>

        <SubSubTitle>Steps 4-5, and why this works</SubSubTitle>

        <CodeBox label="Consuming, cleaning up, and the correctness argument">{`STEP 4: Consumers process events from outbox Kafka topics.

STEP 5 (optional): Retain and clean outbox rows by an explicit policy:
  DELETE FROM outbox_events WHERE created_at < :approved_retention_cutoff;
  -- Do not use a universal seven-day value. Choose retention from delivery,
  -- recovery, replay, audit, and storage requirements. Ensure a durable relay
  -- path before cleanup; the outbox and Kafka have different recovery roles.

WHY THIS WORKS:
  The outbox INSERT is in the same transaction as the business logic update.
  If the transaction commits: both the payment update AND the outbox event
  exist in the DB. If it rolls back: neither exists.
  CDC reads the outbox and publishes to Kafka — delivery can be repeated.
  Consumers use a stable event_id and an idempotent, atomic apply operation
  so duplicate delivery does not repeat the business effect. The outbox
  prevents the database/broker dual-write gap; it does not make every
  downstream side effect exactly-once.`}</CodeBox>

        <Callout type="tip">
          <strong>The Outbox Pattern is a common architecture</strong> when a
          service must atomically persist business state and an event record.
          It removes the database/broker dual-write gap by making the broker a
          downstream relay of a committed database record. It does not make
          delivery to every consumer or external side effect exactly-once.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 06 — Event Ordering Guarantees ──────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Event Ordering Guarantees" />
        <SectionTitle>Event Ordering — What CDC Guarantees and Where It Breaks Down</SectionTitle>

        <Para>
          Event ordering is one of the most commonly misunderstood aspects of CDC.
          Kafka preserves append order within each partition. A CDC source may
          publish changes in source order, but that does not create one global
          consumer order across partitions or topics. Partition routing, connector
          configuration, topic changes, and consumer concurrency all matter.
        </Para>

        <SubSubTitle>What CDC does and does not guarantee</SubSubTitle>

        <CodeBox label="Ordering within a partition, but not across tables or partitions">{`        WHAT KAFKA GUARANTEES:
          A consumer reads records from one partition in the order they were appended.
          With a stable key and partition mapping, records for one key normally route
          to one partition. Debezium emits source changes to Kafka in connector order,
          but do not equate Kafka append order with a universal LSN-sorted event feed.
          Partition-count changes or custom transforms/partitioners can change routing.
          Verify the end-to-end ordering assumptions for the deployed configuration.

WHAT CDC DOES NOT GUARANTEE:

1. ORDERING ACROSS TABLES:
   Event A (orders, LSN 1000) and Event B (customers, LSN 1001) may land in
   different Kafka partitions and be consumed out of order if the consumers
   for those topics run at different speeds. Example: a payment is captured
   (payments topic, LSN 5000) and the order status updated (orders topic,
   LSN 5001) — a consumer reading both topics may process the order update
   first, depending on consumer lag per topic.

2. ORDERING ACROSS KAFKA PARTITIONS:
   A high-write table may have multiple Kafka partitions. Events for
   different primary keys go to different partitions — ordered within each
   partition, but not between them. order_id 9284751 (partition 0) and
   order_id 9284752 (partition 1) events may arrive interleaved in any order.`}</CodeBox>

        <SubSubTitle>Snapshot + stream ordering, and the safe pattern</SubSubTitle>

        <CodeBox label="The window between snapshot completion and stream catch-up">{`3. SNAPSHOT + STREAM ORDERING:
   During initial snapshot, Debezium emits all existing rows as op=r events.
   Streaming changes begin from the snapshot LSN. The snapshot may take
   hours, and the source table is being modified during it — between
   snapshot completion and stream catchup, the consumer sees a mix of
   snapshot rows (as of snapshot start time) and stream changes (from
   snapshot start LSN forward). Debezium coordinates the snapshot and stream
   handoff so changes are not simply guessed from wall-clock times. Consumers
   still need idempotent, source-version-aware application when replay or
   parallel processing can reorder records; a blind upsert is not a universal
   ordering guarantee.

SAFE PATTERN — process one table at a time, in order:
  consumer processes each partition's records in Kafka append order
  → preserve that order in sink processing, or use source-version checks
  → records are not automatically serialized across independent sink workers

UNSAFE PATTERN — join across CDC streams in the consumer:
  consumer reads orders AND payments topics simultaneously, tries to join
  "when payment captured, also update order status" → ordering not
  guaranteed across topics → race condition possible

ANALYTICS PATTERN:
  Let each CDC stream land independently, then join in a SQL model where
  appropriate. This avoids imperative arrival-order joins, but it does not
  guarantee that independently updated Silver tables reflect one atomic
  source snapshot. For transactionally consistent cross-table results, retain
  transaction/source-version metadata and coordinate the model's input
  watermarks or use a sink that can apply the source transaction atomically.`}</CodeBox>

        <SubSubTitle>Transaction boundaries — atomicity from source to consumer</SubSubTitle>

        <CodeBox label="A single source transaction can split across Kafka topics">{`SOURCE TRANSACTION:
  BEGIN;
  INSERT INTO orders (order_id, status) VALUES (9284753, 'placed');
  INSERT INTO order_items (order_id, product_id, qty) VALUES (9284753, 42, 2);
  COMMIT;                          -- both rows committed atomically

CDC EVENTS (Debezium emits, both sharing txId: 847292):
  {op: "c", table: "orders",      txId: 847292, ...}
  {op: "c", table: "order_items", txId: 847292, ...}
  -- may be on different Kafka topics/partitions`}</CodeBox>

        <CodeBox label="Transaction metadata, and the simpler analytics-friendly approach">{`SOLUTION: where supported, enable Debezium transaction metadata:
  {"provide.transaction.metadata": "true"}
  Debezium emits BEGIN {txId, event_count} and COMMIT {txId, event_count,
  data_collections} metadata on a transaction topic. A consumer can correlate
  data records and transaction metadata and buffer until the expected records
  arrive. Because records can span topics and partitions, this metadata does
  not automatically make downstream writes atomic; handle missing, delayed,
  replayed, and filtered events in the consumer design.

SIMPLER APPROACH for analytics: land each table's changes independently,
then join in downstream SQL when the business question tolerates independent
table freshness. A query joining Silver tables is not automatically a
transaction-consistent snapshot of the source; document freshness and
consistency requirements explicitly.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — Schema Evolution Handling ──────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Schema Evolution" />
        <SectionTitle>Schema Evolution — Plan for DDL Changes Explicitly</SectionTitle>

        <Para>
          PostgreSQL logical replication streams row changes; it does not carry arbitrary SQL DDL
          statements as ordinary WAL change events. Connector versions can derive or publish schema
          metadata in different ways. Do not assume that a DDL statement immediately creates a new
          Avro schema or a schema-change event. Test the exact PostgreSQL, Debezium, converter, and
          Schema Registry versions used by the deployment, including what happens on the next row
          event after a DDL change.
        </Para>

        <CodeBox label="An additive change: coordinate source, connector, and consumers">{`-- Source migration; assess locks, backfill, and application compatibility first.
ALTER TABLE orders ADD COLUMN delivery_fee DECIMAL(6,2);

-- Roll out consumer/model support for the nullable field.
-- Backfill existing rows in bounded batches if the product needs a value.
-- Confirm connector metadata and the serialized schema on a test environment.
-- Observe registry compatibility checks before deploying producer changes.

Avro decimal fields use a bytes-backed decimal logical type, for example:
{"name":"delivery_fee","type":["null",{"type":"bytes","logicalType":"decimal","precision":6,"scale":2}],"default":null}`}</CodeBox>

        <SubSubTitle>Compatibility directions are reader/writer relationships</SubSubTitle>

        <CodeBox label="Schema Registry compatibility: state the direction">{`BACKWARD:
  A new reader schema can read data written with the previous schema.
  Example: a newly added optional field needs a default for Avro resolution.

FORWARD:
  The previous reader schema can read data written with the new schema.
  This is the direction relevant to old consumers reading new records.

FULL:
  Both backward and forward compatibility checks must pass.

NONE:
  No compatibility check is performed.

Registry defaults and transitive modes vary by deployment. Verify the configured
mode and test the actual writer/reader schema pair; do not infer consumer behavior
from the mode name alone.`}</CodeBox>

        <SubSubTitle>Renames and type changes need staged migrations</SubSubTitle>

        <CodeBox label="Expand, migrate, then contract">{`For a rename from order_amount to amount:
1. Add amount without removing order_amount.
2. Dual-write or backfill while preserving the old field.
3. Update and deploy consumers/models to read the new field.
4. Verify all consumers and historical-data requirements.
5. Stop writing the old field, then remove it in a later migration.

For a type change:
- Check whether existing values fit the target type.
- Test serialized schema compatibility in both required directions.
- Use a new field and backfill when in-place conversion would break readers.
- Coordinate DDL, connector metadata refresh, registry, and consumer rollout.

Compatibility is format- and configuration-dependent; a registry check does not
replace integration tests or a rollback plan.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 08 — CDC for Analytics ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — CDC for Analytics" />
        <SectionTitle>Landing CDC Events in a Data Lake — Efficiently</SectionTitle>

        <Para>
          CDC events arrive as a continuous high-throughput stream. Writing each
          event individually to S3 or a data lake creates a massive small-file
          problem. The standard architecture uses Kafka as a buffer and a
          micro-batch consumer to land batches of events efficiently.
        </Para>

        <SubSubTitle>Why not write each event directly to S3</SubSubTitle>

        <CodeBox label="The small-file math, and the correct architecture">{`PostgreSQL → Debezium → Kafka → [Spark Streaming / Flink] → Delta Lake
                                  (micro-batch consumer)      (Bronze layer)

At 10,000 events/second, writing each event as its own file means 10,000
S3 PUT requests/second, each Parquet file ~1 KB. After 1 hour: 36,000,000
tiny files — unusable for analytics.

CORRECT APPROACH: buffer in Kafka, write batches to Delta Lake on a
micro-batch trigger.`}</CodeBox>

        <SubSubTitle>Reading flattened JSON from Kafka</SubSubTitle>

        <CodeBox label="Spark Structured Streaming — the read side">{`from pyspark.sql import SparkSession
from pyspark.sql.functions import col, from_json, current_timestamp
from pyspark.sql.types import StructType, LongType, StringType

spark = SparkSession.builder \\
    .config("spark.sql.extensions", "io.delta.sql.DeltaSparkSessionExtension") \\
    .getOrCreate()

raw = spark.readStream \\
    .format("kafka") \\
    .option("kafka.bootstrap.servers", "kafka:9092") \\
    .option("subscribe", "freshcart.cdc.public.orders") \\
    .option("startingOffsets", "earliest") \\
    .option("maxOffsetsPerTrigger", 500_000) \\
    .load()

# For a new query, earliest replays records still retained in Kafka; it cannot
# recover data already expired. Existing checkpoints control recovery offsets,
# and startingOffsets is ignored after a checkpoint has recorded progress.
# Use latest only when intentionally skipping the topic's existing records and
# when a separate baseline/reconciliation plan is in place.
orders_schema = (StructType()
    .add("order_id", LongType())
    .add("status", StringType())
    .add("amount", StringType())       # source-contract decimal text
    .add("updated_at", LongType())     # source-contract epoch unit
    .add("__op", StringType())
    .add("__lsn", LongType())
)

# Debezium can emit a null-value tombstone after a delete event. Filter that
# transport marker only after the delete event itself has been handled/landed.
parsed = raw.filter(col("value").isNotNull()) \\
    .select(from_json(col("value").cast("string"), orders_schema).alias("e")) \\
    .select("e.*").withColumn("ingested_at", current_timestamp())`}</CodeBox>

        <SubSubTitle>Upserting to Delta Lake and starting the stream</SubSubTitle>

        <CodeBox label="Idempotent Bronze append, and the 5-minute trigger">{`# Requires compatible Spark/Kafka/Delta packages and configured object storage.
# This schema assumes flattened JSON events. Avro requires an Avro decoder.
def append_to_bronze(batch_df, batch_id):
    (batch_df.write.format("delta").mode("append")
        .option("txnAppId", "orders-cdc-bronze-v1")
        .option("txnVersion", batch_id)
        .save("s3://freshcart-lake/bronze/orders"))

# Stable txnAppId + batch_id absorbs a repeated micro-batch write.
# A reset checkpoint requires a new application ID and an explicit replay plan.
# This protects this Delta append from duplicate writes for the same batch;
# it does not deduplicate repeated source events across different batches.
# Build current state in Silver using per-key source versions and delete markers.

query = parsed.writeStream \\
    .foreachBatch(append_to_bronze) \\
    .option("checkpointLocation", "s3://freshcart-lake/checkpoints/orders_cdc") \\
    .trigger(processingTime="5 minutes") \\
    .start()
query.awaitTermination()`}</CodeBox>

        <SubSubTitle>Handling deletes, and keeping files compacted</SubSubTitle>

        <CodeBox label="Three delete strategies, and the OPTIMIZE schedule">{`HANDLING DELETE EVENTS IN THE DATA LAKE:
  Option A — retain event history and derive current state: keep the latest
    source-versioned event per key, then exclude keys whose latest event is a
    delete. Filtering every row with __op != 'd' is wrong for an append-only
    change log: an older upsert would remain and could resurrect the row.
  Option B — apply each micro-batch to a current-state table with Delta MERGE:
    deduplicate each batch to the newest event per key, compare source versions,
    then apply deletes and upserts. Replays must be idempotent.
  Option C — retain deletion markers in a separate table and anti-join them
    from current-state models. Define marker retention and restore/replay
    behavior; an expired marker can allow stale data to reappear.

COMPACTION SCHEDULE:
  CDC streams create many small Delta files per 5-minute trigger. Run
  OPTIMIZE based on measured file count/size and query needs, not a universal
  daily schedule. A targeted partition predicate is valid only when the table
  and the deployed Delta platform support it, for example:
    OPTIMIZE delta.\`s3://freshcart-lake/bronze/orders\`
    WHERE date >= current_date() - INTERVAL 7 DAYS;
  If the table is not partitioned by date, omit that predicate and use the
  table's supported optimization syntax.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 09 — Production Operations ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 09 — Production Operations" />
        <SectionTitle>Operating CDC in Production — The Full Runbook</SectionTitle>

        <Para>
          CDC introduces persistent state (replication slots, connector offsets,
          consumer group positions) that must be monitored and managed. Query-based
          pipelines can also have checkpoints, stateful sinks, late-data gaps and
          recovery requirements; relative operational complexity depends on the
          source and design. A CDC
          deployment without a monitoring and runbook plan is a production incident
          waiting to happen.
        </Para>

        <SubSubTitle>PostgreSQL monitoring queries</SubSubTitle>

        <CodeBox label="Logical-slot WAL distance, with workload-sized alerts">{`-- LSN distance is a diagnostic, not an exact disk or end-to-end lag metric.
-- restart_lsn estimates how far back the slot may still need WAL.
-- confirmed_flush_lsn is client acknowledgement, not sink-application proof.
SELECT slot_name, active, restart_lsn, confirmed_flush_lsn,
    pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn) AS retained_distance_bytes,
    pg_wal_lsn_diff(pg_current_wal_lsn(), confirmed_flush_lsn) AS unconfirmed_distance_bytes
FROM pg_replication_slots
WHERE slot_type = 'logical';

-- Set alert budgets from WAL generation rate, available disk, recovery time,
-- and any max_slot_wal_keep_size policy. Do not copy a universal GB threshold.
-- An inactive slot may be intentional; page on unexpected inactivity and
-- projected capacity risk, not on active=false alone.

-- WAL disk usage:
SELECT pg_size_pretty(sum(size)) AS wal_disk_usage FROM pg_ls_waldir();
-- Requires suitable privileges and may be unavailable on managed services;
-- use the provider's disk/WAL metrics where direct directory access is blocked.`}</CodeBox>

        <SubSubTitle>Debezium and Kafka Connect monitoring</SubSubTitle>

        <CodeBox label="Checking connector health via the REST API">{`import requests

# Check connector status:
response = requests.get('http://kafka-connect:8083/connectors/freshcart-orders-cdc/status', timeout=10)
status = response.json()
# Expected: {"connector": {"state": "RUNNING"}, "tasks": [{"state": "RUNNING", ...}]}
# Alert on a non-running connector/task; also check API status and task errors.

# Pause/resume connector (for maintenance):
requests.put('http://kafka-connect:8083/connectors/freshcart-orders-cdc/pause', timeout=10)
requests.put('http://kafka-connect:8083/connectors/freshcart-orders-cdc/resume', timeout=10)

# Restart a failed task:
requests.post('http://kafka-connect:8083/connectors/freshcart-orders-cdc/tasks/0/restart', timeout=10)
# For real operational code, check HTTP status and response bodies; do not
# restart or delete/recreate a connector without preserving its recovery state.`}</CodeBox>

        <SubSubTitle>Kafka consumer lag monitoring</SubSubTitle>

        <CodeBox label="Per-partition lag, from the CLI and from Python">{`# kafka-consumer-groups.sh --bootstrap-server kafka:9092 \\
#   --describe --group freshcart-cdc-silver-writer
#
# TOPIC                          PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG
# freshcart.cdc.public.orders    0          1847291         1847301         10
# freshcart.cdc.public.orders    1          2039847         2039847         0

from confluent_kafka import ConsumerGroupTopicPartitions
from confluent_kafka.admin import AdminClient
admin = AdminClient({'bootstrap.servers': 'kafka:9092'})
group_id = 'freshcart-cdc-silver-writer'
futures = admin.list_consumer_group_offsets([
    ConsumerGroupTopicPartitions(group_id)
])
committed = futures[group_id].result()
# committed.topic_partitions contains the group's committed partition offsets.
# Compare with each partition's log-end offset; size/age alert budgets must
# come from the pipeline's freshness and recovery objectives.`}</CodeBox>

        <SubSubTitle>An automated health-check script</SubSubTitle>

        <CodeBox label="Combining slot lag and connector state into one alert list">{`import psycopg2, requests

def check_cdc_health(pg_conn_str: str, kafka_connect_url: str,
                     expected_connectors: set[str]) -> list[str]:
    """Check CDC health, return list of alert messages."""
    alerts = []

    with psycopg2.connect(pg_conn_str) as conn:
        with conn.cursor() as cur:
            cur.execute("""
                SELECT slot_name, active,
                       pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn) / 1024 / 1024
                FROM pg_replication_slots
                WHERE slot_type = 'logical'
            """)
            for slot_name, active, retained_distance_mb in cur.fetchall():
                # Example policy only: use configured thresholds based on
                # measured WAL growth and available recovery headroom.
                if retained_distance_mb is None:
                    alerts.append(f'WARNING: Slot {slot_name} has no restart position')
                elif retained_distance_mb > 1024:
                    alerts.append(
                        f'WARNING: Slot {slot_name} retained-WAL distance = '
                        f'{retained_distance_mb:.0f} MB (active={active})'
                    )

    resp = requests.get(f'{kafka_connect_url}/connectors?expand=status', timeout=10)
    resp.raise_for_status()
    statuses = resp.json()
    for name in sorted(expected_connectors - statuses.keys()):
        alerts.append(f'CRITICAL: Expected connector {name} is missing')
    for name, info in statuses.items():
        state = info['status']['connector']['state']
        if state != 'RUNNING':
            alerts.append(f'CRITICAL: Connector {name} state = {state}')
        for task in info['status']['tasks']:
            if task['state'] != 'RUNNING':
                alerts.append(f'CRITICAL: Connector {name} task {task["id"]} = {task["state"]}')

    return alerts
# The expected set must come from the deployment inventory; an empty set
# cannot reveal a connector that disappeared from the Connect REST API.`}</CodeBox>

        <SubSubTitle>Recovery runbook — connector failures and slot lag</SubSubTitle>

        <CodeBox label="Failure 1-2 — connector FAILED, and replication lag growing">{`FAILURE 1: Connector FAILED state
  Likely cause: PostgreSQL connectivity issue, schema change, credential expiry
  Recovery: (1) GET /connectors/{name}/status → inspect the task error trace.
  (2) Fix the root cause. (3) Restart the failed task:
  POST /connectors/{name}/tasks/0/restart. (4) For repeated failures, preserve
  connector configuration and recovery state, then follow the deployed
  connector/version's recovery procedure. Recreate only with a documented
  snapshot/backfill and downstream reconciliation plan; do not assume that
  recreation resumes safely from the previous source position.

FAILURE 2: Replication slot lag growing (consumer slow)
  Risk: if lag grows indefinitely, source disk fills.
  Recovery: (1) inspect connector tasks, slot progress, producer errors,
  broker capacity and source WAL generation. A downstream consumer group's
  lag is a different boundary and does not by itself explain slot lag.
  (2) Address the measured bottleneck; extra consumers or partitions may not
  help the source connector and can remap keys. (3) If source disk is at
  imminent risk, involve the database incident lead.
  Dropping a slot may release retained WAL, but loses the connector's safe
  resume point and can create a data gap. Do not use a generic GB/time trigger:
  first assess free disk, WAL growth, archives, connector recovery, and
  snapshot/backfill capacity. If a slot must be invalidated, record the
  approved data-loss/reconciliation plan before acting.`}</CodeBox>

        <SubSubTitle>Recovery runbook — offset, failover, and schema failures</SubSubTitle>

        <CodeBox label="Failures 3-5 — retention gap, primary failover, breaking schema change">{`FAILURE 3: Consumer offset behind Kafka retention
  Symptom: "Offset 0 is not available, earliest is 48000000" — consumer was
  paused longer than Kafka's retention period.
  Recovery: the earliest available offset can only replay records still in
  Kafka. If the missing range has expired, resetting offsets does not recover
  it; upserts cannot reconstruct missed deletes or every intermediate change.
  Reconcile against the source with a consistent snapshot/backfill, preserve
  delete markers, and document the gap before resuming.

FAILURE 4: PostgreSQL primary failover
  Symptom: Debezium loses connection to the old primary.
  Recovery: first determine whether the promoted server has a synchronized,
  usable logical slot and whether required WAL/catalog state is present. Slot
  failover/synchronization support and configuration are PostgreSQL-version-
  dependent; do not assume a standby has the old primary's slot. After routing
  to the new primary, validate connector offsets against the slot and source.
  WAL timelines can branch at promotion, so an LSN alone is not proof that
  there was no gap. If the safe resume point is unavailable, create a recovery
  plan with a fresh snapshot or targeted backfill and reconcile downstream data.

FAILURE 5: Schema change breaks the consumer
  Symptom: SerializerError or NullPointerException on new events.
  Recovery: inspect the connector task error, source schema metadata, converter,
  registry subject, and consumer reader schema together. A registry check only
  applies when configured and does not prove application compatibility. Deploy
  a staged compatible schema change and verify it in a test environment; do not
  reset offsets or use an old "schema_only" snapshot mode as a generic repair.
  Follow the deployed Debezium version's supported schema-refresh procedure.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Change Data Capture</SectionTitle>

        {[
          {
            wrong: '"CDC guarantees events arrive at consumers in the order they happened"',
            right: 'Part 06 draws the line precisely: ordering is guaranteed only within a single Kafka partition for a given primary key — never across tables, never across partitions. This lesson\'s Interview Prep Q3 walks through exactly this misconception causing an order-cancelled event to be processed before order-delivered.',
          },
          {
            wrong: '"Schema Registry guarantees that source DDL changes cannot break CDC consumers"',
            right: 'A configured converter and registry can store serialized schemas and enforce the selected compatibility checks. They do not guarantee that source DDL is detected, that application behavior remains compatible, or that every consumer uses the expected schema. Teams without a registry still need an explicit schema-versioning and rollout process.',
          },
          {
            wrong: '"The Outbox Pattern is over-engineering — just publish to Kafka right after the database write"',
            right: 'Part 05\'s dual-write section shows both failure directions of the naive approach are real and asymmetric in severity — a lost event under-notifies downstream systems, but a phantom event (Kafka says captured, DB rolled back) can cause an order to ship that was never actually paid for.',
          },
          {
            wrong: '"A replication slot is Debezium\'s internal bookkeeping, not something to actively monitor"',
            right: 'A logical slot can retain WAL and other resources while it is behind. Monitor its restart position, retention limits, disk headroom, and connector recovery state. Capacity limits can invalidate a slot and force resynchronization, so neither indefinite retention nor a universal fixed lag threshold should be assumed.',
          },
          {
            wrong: '"Since Debezium reads the WAL, before-images are always available for every table automatically"',
            right: 'PostgreSQL replica identity controls how old rows are identified and which old values are available to logical decoding. DEFAULT normally uses the primary key; it does not guarantee a full old row. A key may be enough to propagate a delete, while a full before image is needed only for workflows that require those additional old column values.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 10 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 10 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Designing Reliable Delete Propagation for a Privacy Workflow</SectionTitle>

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
            Scenario — FreshCart · a verified privacy-request workflow
          </div>

          <Para>
            FreshCart&rsquo;s privacy team has assessed a request and confirmed which
            records and destinations are in scope for its policy. The application
            hard-deletes a customer row in PostgreSQL. The data engineering team
            must propagate the source change to the warehouse and other identified
            copies, while following the organization&rsquo;s approved legal scope,
            exceptions, retention rules, and response timeline. This is a technical
            design example, not legal advice or a conclusion that every request
            requires the same treatment.
          </Para>

          <Para>
            The incremental ingestion pipeline currently running on the customers table
            uses an <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>updated_at</code> watermark
            and cannot detect hard deletes by querying surviving rows alone. Silver
            and Gold tables may therefore retain stale rows until another mechanism
            reconciles them. This is a data-propagation gap to investigate against
            the approved request scope; it is not, by itself, a legal conclusion.
            <strong> CDC is one possible mechanism</strong> for propagating the
            delete, alongside explicit deletion feeds or snapshot reconciliation.
          </Para>

          <SubSubTitle>Step 1-2 — switch to CDC, handle delete events</SubSubTitle>

          <CodeBox label="Capture the delete and apply it to a current-state table">{`STEP 1: Define the source and destination scope before changing ingestion.
  Inventory current-state tables, append-only event archives, derived models,
  exports, caches, search indexes, downstream recipients, and restore paths.
  Choose CDC only after checking source support, identity, retention, and
  recovery behavior. A CDC delete event does not find every downstream copy.

STEP 2: Configure the connector for the customers table.
  Configure Debezium to capture the customers table.
  Validate publication/table filters and the key fields emitted on a delete.
  Maintain bronze.customers_current as a current-state table, distinct from
  any retained append-only event archive.
  Do not run two ingestion paths without a defined deduplication/cutover plan.

STEP 3: Apply DELETE events idempotently to current state:
  from datetime import datetime, timezone
  from delta.tables import DeltaTable
  from pyspark.sql.functions import col, lit

  def process_customer_event(event: dict) -> None:
      op = event.get('__op') or event.get('op')
      if op == 'd':
          before = event.get('before') or {}
          customer_id = event.get('customer_id')
          if customer_id is None:
              customer_id = before.get('customer_id')
          if customer_id is None:
              raise ValueError('Delete event has no customer key; quarantine and alert')

          source_event_id = event_source_identity(event)
          source_version = event_source_version(event)

          # Persist an idempotent, access-restricted marker before deleting.
          # A stale replay must consult this marker before applying an upsert.
          record_restricted_erasure_marker(
              customer_key=customer_id,
              source_event_id=source_event_id,
              source_version=source_version,
              processed_at=datetime.now(timezone.utc),
          )

          # This is current state, not an append-only event archive.
          # Never interpolate the key into SQL text.
          customers = DeltaTable.forPath(
              spark, 's3://freshcart-lake/bronze/customers_current'
          )
          customers.delete(col('customer_id') == lit(customer_id))
          publish_erasure_signal_idempotently(
              key=customer_id, event_id=source_event_id
          )
      elif op in ('c', 'u', 'r'):
          # Check marker/version and upsert atomically where the sink permits.
          apply_versioned_upsert_unless_erased(event)
      else:
          raise ValueError(f'Unhandled CDC operation: {op!r}')`}</CodeBox>

            <Para>
              The helper names above stand for explicit sink operations: use a stable
              source-event identity, compare source versions rather than arrival time,
              and make retries safe. The marker is written before the current-state
              delete so a crash can be repaired by replay; marker writes must be
              idempotent, and every upsert path must consult the marker. Where the
              sink supports it, combine marker/version state and the row mutation
              transactionally. The customer key in a marker or Kafka key can itself
              be personal data, even when pseudonymized, so restrict access and
              retention under the approved policy. Deleting from this current-state
              table does not erase earlier payloads in a separate raw event archive;
              handle that copy under its own approved retention/deletion design.
            </Para>

            <SubSubTitle>Step 4-5 — preserve deletion markers and rebuild derived state</SubSubTitle>

            <CodeBox label="A current-state model excludes durable deletion markers">{`-- models/silver/customers.sql
WITH bronze AS (
    SELECT * FROM {{ ref('bronze_customers_current') }}
),
erased AS (
    SELECT customer_key
    FROM {{ source('privacy_control', 'erasure_markers') }}
)
SELECT b.*
FROM bronze b
LEFT JOIN erased e ON b.customer_id = e.customer_key
WHERE e.customer_key IS NULL

-- Marker identity, access, and retention require privacy/security review.
-- Do not expire markers on an arbitrary 30-day timer: replay, backfill, or
-- restore can otherwise reintroduce the same subject's old data.

-- Select downstream models explicitly, then check materialization behavior.
-- Incremental models may need deletion-aware MERGE logic or a planned rebuild;
-- a graph selector alone does not guarantee that existing rows are removed.`}</CodeBox>

            <SubSubTitle>Step 6-7 — distinguish Kafka compaction from erasure</SubSubTitle>

            <CodeBox label="Compaction is eventual; verify each destination separately">{`STEP 6: Review Kafka retention and personal-data exposure.
  A tombstone with the same key can mark the latest value for removal on a
  topic configured for log compaction. Compaction is asynchronous and does
  not promise immediate physical removal of every earlier record. It does
  not affect non-compacted topics, different keys, consumer-side copies,
  backups, or data already written to the lake. Avoid placing unnecessary
  personal data in event payloads and define the topic/backup retention plan.

STEP 7: Verify the known current-state destinations and record evidence.
  SELECT COUNT(*) FROM silver.customers WHERE customer_id = :subject_key;
  -- Expected: 0 in this current-state destination
  SELECT COUNT(*) FROM gold.customer_ltv WHERE customer_id = :subject_key;
  -- Expected: 0 after the affected model has been refreshed

Also verify archives, exports, caches, recipients, snapshots and restore
procedures in the approved scope. Zero rows in two tables is not proof that
every copy was erased or that a legal request is fully complete.`}</CodeBox>

            <Output>{`Result: the named current-state tables no longer return the subject key.
This is a technical check, not a complete legal-compliance certification.`}</Output>

          <Para>
              CDC can make hard-delete propagation observable, but it is only one
              component of a deletion workflow. Under GDPR, Article 17 describes
              grounds and exceptions for erasure; Article 12(3) requires responses
              without undue delay and generally within one month, with a possible
              extension of up to two further months in qualifying cases and notice
              within the first month. That is a request-response deadline, not a
              universal promise that every physical copy must be purged in exactly
              30 days. Article 19 addresses communication to recipients, subject to
              its stated conditions. The controller/privacy team must determine how
              those rules apply, including backups and retained copies, before the
              engineering workflow is described as compliant.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 11 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 11 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. Explain the Outbox Pattern. What problem does it solve and how does CDC enable it?',
            a: `The Outbox Pattern solves the database/broker dual-write problem: how do you atomically persist business state and an event record when a database and Kafka do not share one transaction?

The naive approach — update the database, then publish to Kafka — fails because either step can succeed while the other fails. If the database write succeeds and the service crashes before the Kafka publish, the event is lost. If the Kafka publish succeeds but the database write is rolled back, downstream services act on a fictional event. Kafka transactions can atomically commit Kafka records and offsets in supported patterns, but they do not automatically include a separate PostgreSQL transaction.

The Outbox Pattern eliminates the dual-write by using the database as the single source of truth for both the business update and the event. Within the same database transaction, the application writes to the business table (updating order status to "delivered") AND inserts a row into an outbox table containing the event payload. Both writes happen atomically — either both commit or both roll back. No partial state is possible.

CDC then reads the outbox table via the WAL. When Debezium sees a new row inserted into the outbox table, it publishes it to Kafka. Design for replay/at-least-once unless the exact connector and worker configuration provides a verified stronger source guarantee. Consumers use an idempotency key such as event_id, and still make their sink effect safe if it is repeated.

The outbox makes the business update and event record atomic in the database, avoiding the dual-write gap. CDC can deliver an event more than once, so consumers still need idempotent handling; any external side effect must also be designed for retries. CDC is one way to relay the outbox, alongside polling or other relays.`,
          },
          {
            q: 'Q2. What is the difference between the before and after images in a CDC event? When would you use each?',
            a: `In a CDC UPDATE event, the after image describes the row after the change; a before image may contain prior values, but its completeness depends on the source database, replica identity, connector, and event format. For INSERT events, there is no prior row. For DELETE events, the after image is absent; the key and any available before values identify the deleted row.

The after image is what many CDC consumers use. When building a current-state view, apply it as an upsert using the source key and an appropriate source version. For deletes, the delete operation and row key signal that the destination row should be removed or marked deleted; the absence of an after image alone is not enough to distinguish a delete from every other event shape.

The before image is valuable when the source provides it. First, an audit trail can record prior and resulting values for the columns actually available, along with source metadata. Do not call that a complete audit record unless actor identity, transaction context, and required columns are captured by the design. Second, comparing before and after values can identify changed fields when both values are present. Third, a prior value may help investigate or reverse an update, but restoring it safely also requires ordering, authorization, and transaction context.

For PostgreSQL, REPLICA IDENTITY DEFAULT normally uses the primary key to identify old rows; the old values available to logical decoding are not automatically a full copy of every column. If the workload genuinely needs the full old row, ALTER TABLE orders REPLICA IDENTITY FULL can provide it, at a WAL-volume and decoding cost that should be measured. A key-only before image may already be sufficient to propagate a delete by primary key; FULL is not a blanket requirement for every delete or privacy workflow. Check the Debezium event and table settings used in the deployment.`,
          },
          {
            q: 'Q3. A CDC pipeline has been running for six months. The team discovers that events for the same order are sometimes processed out of order — an "order cancelled" event is processed before the "order delivered" event even though the delivery happened first in the source. What is causing this?',
            a: `Start by checking the actual keys, partition assignment, producer/connector ordering, and consumer processing path. Kafka preserves append order within one partition, but it does not provide one global order across partitions or topics.

If the two records truly have the same Kafka key and remain in the same partition, Kafka's partition order alone does not explain their reversal. Check whether the consumer processes records concurrently, whether a retry/replay occurred, whether a transform changed the key, whether partition count or partitioner changed, and whether the events came from separate source tables/topics. Do not describe Kafka's append order as a guarantee that all consumers finish sink writes in that order.

Records can land in different partitions when their routed keys/partition assignments differ, or when routing changes remap a key. Debezium normally uses a table's primary key as a record key, but transforms, custom partitioners, key-schema changes, and topic partition changes can alter that behavior. Verify the deployed connector and topic configuration instead of assuming every logical order always maps the same way.

If the records came from different tables, they may be in different topics, and there is no single topic-partition order to compare. Debezium transaction metadata can help correlate source transactions when supported and configured; consumers still need to buffer, detect incomplete transactions, and apply sink changes atomically if the business requirement needs that.

For analytics, landing each table independently and joining in SQL often avoids imperative arrival-order coupling. It does not make independently updated tables a consistent source transaction snapshot; specify freshness/consistency needs and retain source versions where late or replayed records could overwrite newer state.`,
          },
          {
            q: 'Q4. How does Schema Registry prevent CDC consumers from breaking when the source table schema changes?',
            a: `Schema Registry can validate serialized schemas when the producer/converter is configured to register them. PostgreSQL logical replication does not carry arbitrary DDL statements as ordinary WAL change events, so do not assume Debezium receives a DDL event or immediately registers a schema after ALTER TABLE. Schema metadata refresh and schema-change notifications depend on the connector version and configuration; test them with the exact deployed versions.

Compatibility describes reader/writer directions. BACKWARD means a new reader schema can read data written with the previous schema. FORWARD means the previous reader schema can read data written with the new schema. FULL requires both checks. A registry mode does not by itself guarantee that every consumer is using the expected reader schema or that application behavior is compatible.

Coordinate source migrations with connector, serializer, registry, and consumer owners. For a rename or incompatible type change, use an expand-and-contract rollout: add a new field, backfill or dual-write as appropriate, migrate and verify consumers, then remove the old field in a later change. Test the actual serialized schema pair, source metadata refresh, and rollback procedure before production.`,
          },
          {
            q: 'Q5. A privacy team has confirmed that a customer deletion request applies to several analytics destinations. How would you design and verify a CDC-based propagation workflow without overstating what CDC guarantees?',
            a: `First, work from the privacy team's documented scope and decision. For GDPR, Article 17 sets grounds and exceptions for erasure; Article 12(3) requires a response without undue delay and generally within one month, with a possible extension of up to two further months in qualifying cases and notice within the first month. That response period is not a universal physical-deletion SLO. Article 19 addresses communication to recipients subject to its conditions. The controller/privacy team—not the CDC engineer alone—determines applicability, exceptions, recipients, retention, and the request response.

Second, inventory every copy and operation that can recreate the row: source tables, current-state warehouse tables, append-only Bronze records, incremental models, aggregates, exports, caches, search indexes, backups, and restore workflows. Decide whether a delete feed, log-based CDC, or a source snapshot/reconciliation process provides complete and recoverable signals. A timestamp query over surviving rows cannot identify a hard delete by itself.

Third, validate the source event contract. Configure the connector for the right table and publication; confirm that the delete operation and primary key are present. PostgreSQL's default replica identity may provide enough key information for keyed deletion without returning every old column. Use REPLICA IDENTITY FULL only if the workflow needs the full old row and the WAL/storage cost is acceptable. Do not assume every delete event contains the full personal-data row.

Fourth, apply each delete idempotently to every in-scope current-state destination. Where possible, persist a connector-appropriate source position and deletion marker atomically with each destination change; coordinate across separate destinations with replay-safe delivery and reconciliation so a delayed update, replay, backfill, or restore cannot resurrect stale state. Keep any erasure-control record minimal and access-restricted; a stable or pseudonymous identifier can still be personal data and needs an approved retention basis. Rebuild or update incremental Gold models with deletion-aware logic—dbt selection alone does not remove existing rows from every incremental model.

Fifth, treat Kafka tombstones as a compaction mechanism, not a complete erasure guarantee. A tombstone can eventually remove a latest keyed value on a compacted topic; it does not immediately erase every historical record, non-compacted topic, backup, or downstream copy. Minimize personal data in event payloads and apply the approved retention/deletion workflow to each store.

Finally, verify the named destinations, archives, restore behavior, and recipient notifications that are in scope, recording evidence and exceptions for the privacy team. A zero-row query in two warehouse tables is useful technical evidence, but it does not by itself prove that every copy was erased or certify legal compliance. Set engineering SLOs from the organization's approved policy and risk assessment rather than claiming a universal minutes- or 30-day deletion deadline.`,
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
            q: 'Joining across two CDC topics directly inside the consumer to enforce business logic ordering',
            a: 'Kafka has no global order across topic partitions. Transaction metadata can help correlate source changes when supported and configured, but it does not itself make sink writes atomic. For analytics, independent landing and a downstream SQL join can avoid imperative arrival-order coupling; still define freshness and transaction-consistency requirements.',
          },
          {
            q: 'Assuming the before image is always populated for every UPDATE and DELETE event',
            a: 'PostgreSQL replica identity and connector event shape determine which prior values are available. The default primary key may be enough for a keyed delete; workflows that need additional old columns must validate the emitted event and deliberately configure an appropriate identity, accounting for WAL and storage costs.',
          },
          {
            q: 'Writing plain INSERT statements in a CDC consumer instead of an upsert',
            a: 'Design for safe replay unless the deployed source connector and Kafka Connect configuration provide a verified stronger guarantee. Even then, an external sink and its offsets are not automatically one transaction. Use idempotent writes, keys, and source-version checks to tolerate retries without overwriting newer state.',
          },
          {
            q: 'Treating a growing replication slot lag as a Kafka-side problem only',
            a: 'A logical slot can retain WAL on the source PostgreSQL server, so lag can consume source disk as well as delay the pipeline. Monitor actual disk/WAL capacity, slot positions, configured limits, and recovery headroom; a slot limit can invalidate the slot rather than make the data gap disappear.',
          },
          {
            q: 'Deploying a source schema change (renaming or dropping a column) without coordinating with the CDC team first',
            a: 'Part 07 and Interview Prep Q4 explain why source DDL, connector metadata, converter/registry checks, and reader code must be coordinated. A registry may reject a schema only when the relevant converter and compatibility policy are configured; it does not guarantee that every source change is detected or that the connector always pauses. Use an expand-and-contract migration and test the deployed path.',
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
            error: `Debezium connector FAILED: ERROR: logical replication slot "debezium_freshcart" does not exist — after PostgreSQL primary failover`,
            cause: 'After promotion, the logical slot or its required WAL/catalog state might be absent or unusable. Slot synchronization/failover support depends on PostgreSQL release, configuration, and managed-service capabilities; a DNS alias only changes where the connector connects and does not preserve slot state.',
            fix: 'Check the PostgreSQL version and cluster configuration for supported logical-slot synchronization/failover features, then verify the promoted server actually has a usable synchronized slot and the required retained WAL/catalog state. If not, do not assume the old LSN is safe: plan a new snapshot or targeted backfill and reconcile downstream tables. Use a stable endpoint for routing, but treat endpoint failover and replication-slot continuity as separate concerns.',
          },
          {
            error: `Kafka consumer error: org.apache.kafka.common.errors.SerializationException — Error deserializing key/value for partition freshcart.cdc.public.orders-0 — Schema not found`,
            cause: 'The consumer is attempting to deserialize a message using a schema ID that does not exist in the Schema Registry. Most common causes: the Schema Registry was reset or its data was deleted, the consumer is pointing to a different Schema Registry than the producer, or a message was published before the schema was properly registered in the Registry.',
            fix: 'Verify the producer/converter and consumer use the intended Schema Registry, then check whether the schema ID from the record exists: GET http://schema-registry:8081/schemas/ids/{schema_id}. If it is missing, determine whether registry state was deleted, the consumer is using the wrong environment, or the record came from another topic/registry. Restore the correct schema from the authoritative deployment record or follow the deployed converter/connector version procedure. Do not blindly restart with an old schema_only snapshot mode or skip offsets; both can hide or widen a data gap.',
          },
          {
            error: `Delta Lake pipeline: concurrent write conflict — TransactionConflictException when multiple CDC consumers write to the same Delta table`,
            cause: 'Concurrent Delta writers can conflict when their transactions read or modify overlapping table state/files; concurrency does not mean every pair of writers must fail. The exact conflict behavior depends on the Delta engine, isolation, table layout, and operations.',
            fix: 'Identify overlapping writes and the conflicting transaction details. Prefer clear table ownership and idempotent retry logic; where concurrent writers are required, test the deployed Delta engine and design disjoint write scopes where supported. Retry only after recomputing from the latest committed state, and do not assume a retry is safe for non-idempotent side effects.',
          },
          {
            error: `PostgreSQL error: could not write to file "pg_wal/000000010000000100000000": No space left on device — source database disk full due to replication slot lag`,
            cause: 'The Debezium consumer has been stopped or is too slow to consume WAL events. PostgreSQL\'s replication slot retains WAL segments until the consumer confirms it has read them. With the consumer not advancing the confirmed_flush_lsn, PostgreSQL accumulated days or weeks of WAL on the source server\'s disk until it was full.',
            fix: 'Treat this as a database-capacity incident and involve the database/on-call owner. Check free disk, retained WAL, slot state, connector health, and available archives/backups before changing the slot. Dropping it can release retained WAL, but the connector cannot resume from that slot; recovery may require a new snapshot or a verified backfill and can leave a data gap. Do not drop it as an automatic first step. If an authorized incident lead approves it to protect database availability, record the decision and follow the documented resnapshot/reconciliation plan. A configured max_slot_wal_keep_size can bound retention, but exceeding it can make the slot unusable and require resynchronization. Set thresholds from workload and recovery capacity, and monitor disk headroom and slot status continuously.',
          },
          {
            error: `CDC consumer produces duplicate rows in Silver table — the same order_id appears twice with different statuses after a Debezium connector restart`,
            cause: 'The consumer applied a replayed event with plain INSERT rather than an idempotent operation. Replays can occur under common at-least-once configurations when connector offsets and Kafka publication progress are recovered; stronger source guarantees, when supported, are version/configuration-specific and do not make the external sink atomic with Kafka.',
            fix: 'Replace plain INSERT with an upsert and enforce a UNIQUE constraint on order_id. Apply the row update and the stored source version atomically, accepting an event only when its source position is newer for that key. Do not assume source.lsn alone uniquely identifies every row event; use connector-specific source coordinates plus a stable event/key identity, and verify ordering and replay behavior for the deployed connector.',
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

      <DEWorkshop title="Apply CDC without resurrecting a deleted row"
        objective="Build current state from ordered change versions while tolerating duplicate and stale delivery."
        prerequisites="Ingestion patterns, primary keys, source change positions and at-least-once delivery.">
        <p>A Debezium <code>op=d</code> change event is distinct from the Kafka tombstone that may follow it: the delete event has a structured value, while the tombstone has the same key and a null value for log compaction. The example applies the versioned delete and does not mistake the compaction marker for a second source change. An older update delivered late must not resurrect the customer, and the highest applied source version must remain recorded even when the current row is absent.</p>
        <WorkshopCode language="python" expectedOutput={"current={}\nlast_applied=3\nstale_ignored=2\nkafka_tombstones=1"}>{`events = [
    {"key": 7, "kind": "change", "seq": 1, "op": "upsert", "name": "A"},
    {"key": 7, "kind": "change", "seq": 3, "op": "delete"},
    {"key": 7, "kind": "kafka_tombstone"},  # null Kafka value, not a source sequence
    {"key": 7, "kind": "change", "seq": 2, "op": "upsert", "name": "old"},
    {"key": 7, "kind": "change", "seq": 3, "op": "delete"},  # duplicate delivery
]
current, versions = {}, {}
stale_ignored = kafka_tombstones = 0
for event in events:
    key = event["key"]
    if event["kind"] == "kafka_tombstone":
        kafka_tombstones += 1
        continue
    if event["seq"] <= versions.get(key, -1):
        stale_ignored += 1
        continue
    versions[key] = event["seq"]
    if event["op"] == "delete":
        current.pop(key, None)
    else:
        current[key] = event["name"]
print(f"current={current}")
print(f"last_applied={versions[7]}")
print(f"stale_ignored={stale_ignored}")
print(f"kafka_tombstones={kafka_tombstones}")`}</WorkshopCode>
        <p>This simulation assumes a monotonic per-key integer sequence and that the delete event and following tombstone share a stable Kafka partition. Real log positions may be connector-specific tuples, and a tombstone does not itself carry a source sequence; do not compare positions as arbitrary text or treat the marker as a versioned change. If a consumer relies on tombstones to delete sink state, preserve per-key partition order or use explicit source-version metadata. Store applied versions and sink changes atomically so a stale replay cannot rebuild deleted current state.</p>
        <h3>Practice: plan the snapshot handoff</h3>
        <p>Explain how you capture an initial snapshot while source writes continue. List what you must monitor if the connector stops for several hours.</p>
        <WorkshopAnswer>
          <p>Use the connector's supported snapshot/log-position coordination so changes during the snapshot are neither lost nor applied incorrectly. Monitor source retained-log capacity, replication-slot lag, connector offsets, broker retention and sink progress. A stopped consumer can exhaust source log retention before it exhausts Kafka retention.</p>
          <p>CDC propagates source changes; it does not discover every downstream copy or prove a deletion request is complete. Track destinations, derived tables, snapshots, caches and restoration behavior. Before-images depend on source/replica-identity settings and may be incomplete.</p>
        </WorkshopAnswer>
        <p>Reference: <a href="https://debezium.io/documentation/reference/stable/connectors/postgresql.html">Debezium PostgreSQL connector</a>.</p>
      </DEWorkshop>

      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// CDC implementation alternatives" />
        <SectionTitle>Log-Based, Trigger-Based, and Query-Based Change Capture</SectionTitle>
        <Para>
          Log-based CDC reads the database's change log and is covered above. Trigger-based and
          query-based designs are alternatives with different operational trade-offs; choose based
          on source support, delete requirements, latency, write overhead, and recovery guarantees.
        </Para>
        <SubSubTitle>Trigger-based audit table (illustrative PostgreSQL pattern)</SubSubTitle>
        <CodeBox label="Capture row changes transactionally in an audit table">{`CREATE TABLE order_change_log (
  event_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  operation text NOT NULL,
  row_data jsonb NOT NULL,
  captured_at timestamptz NOT NULL DEFAULT clock_timestamp()
);

CREATE FUNCTION capture_order_change() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    INSERT INTO order_change_log (operation, row_data)
    VALUES (TG_OP, to_jsonb(OLD));
    RETURN OLD;
  END IF;

  INSERT INTO order_change_log (operation, row_data)
  VALUES (TG_OP, to_jsonb(NEW));
  RETURN NEW;
END;
$$;

CREATE TRIGGER orders_capture_changes
AFTER INSERT OR UPDATE OR DELETE ON orders
FOR EACH ROW EXECUTE FUNCTION capture_order_change();`}</CodeBox>
        <Para>
          The trigger and source write commit in the same transaction, but every source write now
          performs additional work and the log needs retention, access control, monitoring, and a
          cleanup policy. DDL is not captured by this row trigger. Test bulk-write overhead and
          ensure downstream consumers checkpoint only after durable processing.
        </Para>
        <SubSubTitle>Query-based incremental extraction</SubSubTitle>
        <CodeBox label="Use a stable composite cursor and overlap window">{`SELECT *
FROM orders
WHERE updated_at >= :last_success_minus_overlap
ORDER BY updated_at, order_id;

-- Persist a composite cursor (updated_at, order_id), not only a timestamp.
-- Advance it only after the destination write commits.
-- Reprocess the overlap idempotently to tolerate late/committed updates.`}</CodeBox>
        <Para>
          Polling is simple when the source has a reliable update column, but it can miss hard
          deletes and depends on timestamp precision, clock behavior, retention, and a safe cursor.
          Use explicit tombstones/soft deletes or a deletion log when deletes matter. A timestamp
          tie-breaker and overlap alone do not provide full transaction-log semantics.
        </Para>
      </section>

      <section style={{ marginBottom: 48 }}>
        <SectionTag text="// Primary References" />
        <SectionTitle>Official Documentation and Legal Text</SectionTitle>
        <Para>
          Configuration names and behavior change across database, connector,
          broker, converter, and table-format releases. Check the exact versions
          deployed before copying an example. The privacy scenario is a technical
          illustration, not a substitute for advice from the controller's legal
          or privacy team.
        </Para>
        <ul style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.9, paddingLeft: 24 }}>
          <li><a href="https://www.postgresql.org/docs/current/logicaldecoding.html">PostgreSQL logical decoding</a>, <a href="https://www.postgresql.org/docs/current/runtime-config-wal.html">WAL configuration</a>, <a href="https://www.postgresql.org/docs/current/view-pg-replication-slots.html">replication-slot view</a>, and <a href="https://www.postgresql.org/docs/current/logical-replication-publication.html">publication/replica identity</a>.</li>
          <li><a href="https://debezium.io/documentation/reference/stable/connectors/postgresql.html">Debezium PostgreSQL connector</a> and <a href="https://debezium.io/documentation/reference/stable/transformations/outbox-event-router.html">Outbox Event Router</a>.</li>
          <li><a href="https://kafka.apache.org/documentation/">Apache Kafka documentation</a> for partition ordering, transactions, retention, and log compaction; also review <a href="https://docs.confluent.io/kafka/design/log_compaction.html">Kafka log compaction and tombstone semantics</a> and verify the deployed broker version and topic policy.</li>
          <li><a href="https://docs.confluent.io/platform/current/schema-registry/connect.html">Confluent Kafka Connect converters and Schema Registry</a>.</li>
          <li><a href="https://docs.confluent.io/platform/current/clients/confluent-kafka-python/html/index.html">Confluent's Python Kafka client and Avro deserializer APIs</a>; the legacy AvroConsumer and experimental DeserializingConsumer are not used in the current example.</li>
          <li><a href="https://docs.delta.io/delta-streaming/">Delta Lake streaming reads and writes</a> and <a href="https://docs.delta.io/delta-update/">Delta Lake updates and merges</a>.</li>
          <li><a href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng">GDPR Regulation (EU) 2016/679</a>, especially Articles 12, 17, and 19; and the <a href="https://www.edpb.europa.eu/news/edpb-identifies-challenges-hindering-the-full-implementation-of-the-right-to-erasure_en">EDPB's 2026 findings on right-to-erasure implementation</a>, including challenges involving backups and retention.</li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'CDC is not a raw dump of every database action. Logical decoding emits supported, configured committed row changes from the source log; reads are not changes, DDL handling varies, and old/new row values depend on source identity and connector settings.',
        'PostgreSQL WAL levels control the information available for recovery, replication, and logical decoding; they do not guarantee full before/after row images. Logical-slot setup and wal_level behavior are release- and provider-specific. Explicitly changing wal_level requires a restart; verify current release behavior, slot settings, permissions, publication, and table identity.',
        'A logical replication slot retains WAL/resources needed for its consumer subject to configured limits. restart_lsn, confirmed_flush_lsn, Kafka Connect source offsets, Kafka consumer offsets, and sink checkpoints are distinct progress markers. Monitor them with actual disk headroom and recovery objectives.',
        'Debezium is a Kafka Connect source connector. It emits row-change records to Kafka in connector order; topic naming, keys, serialization, and recovery depend on connector/worker settings. A schema is embedded only when an appropriate serializer/converter is configured.',
        'Schema Registry is optional. When integrated with Kafka Connect converters, it can store serialized schemas and enforce configured compatibility rules. It does not automatically apply source DDL, update consumers, or guarantee application-level compatibility.',
        'The Outbox Pattern commits business state and an event row in one database transaction, addressing the database/broker dual-write gap. A relay can replay events; consumers and external side effects still need idempotency and recovery behavior.',
        'Kafka preserves record append order within a partition. Per-key order depends on stable routing and source/consumer processing; there is no global order across partitions or topics. Transaction metadata can correlate source changes but does not alone make a multi-topic sink transaction atomic.',
        'PostgreSQL REPLICA IDENTITY DEFAULT normally identifies old rows by primary key; it does not promise the full previous row. FULL can expose more old values with additional WAL/decoding cost, but a primary key may be enough for a keyed delete.',
        'For CDC sinks, handle replay, late events, snapshots, deletes, and tombstones explicitly. Use a stable key, source-version-aware atomic upsert/delete logic, and durable deletion markers so stale replays do not resurrect removed state.',
        'For Kafka-to-Delta bootstraps, choose starting offsets deliberately; latest skips existing topic records for a new query, while an existing checkpoint governs recovery. foreachBatch/Delta transaction identifiers protect repeated batch writes, not arbitrary duplicate source events across different batches.',
        'Optimize Delta files based on observed file sizes, counts, query needs, and the deployed platform rather than a universal daily schedule. Delete propagation, append-only event retention, Kafka compaction, backups, and legal erasure are separate concerns that require explicit scope and verification.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 28 builds a complete batch pipeline from scratch — extract, validate, transform, load, checkpoint — with full working Python code and every production decision explained as it is made.
        </p>
        <Link href="/learn/data-engineering/batch-pipeline-from-scratch" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 28 → Building a Batch Pipeline From Scratch
        </Link>
      </div>
    </LearnLayout>
  )
}
