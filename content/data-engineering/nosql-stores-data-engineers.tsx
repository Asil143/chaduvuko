import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'NoSQL Stores for Data Engineers — Document, Key-Value, Wide-Column | Chaduvuko',
  description: 'Compare document, key-value, and wide-column data models through access patterns, consistency choices, and analytics integration.',
}

const SectionTag = ({ text }: { text: string }) => <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 10 }}>{text}</div>
const SectionTitle = ({ children }: { children: React.ReactNode }) => <h2 style={{ fontSize: 'clamp(20px,2.5vw,28px)', fontWeight: 900, letterSpacing: '-1px', color: 'var(--text)', marginBottom: 18, fontFamily: 'var(--font-display)', lineHeight: 1.2 }}>{children}</h2>
const Para = ({ children }: { children: React.ReactNode }) => <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.9, marginBottom: 20 }}>{children}</p>
const CodeBox = ({ children, language = 'text' }: { children: string; language?: string }) => <div style={{ marginBottom: 22 }}><div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>{language}</div><pre style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '18px 22px', overflowX: 'auto', fontSize: 13, lineHeight: 1.8, color: 'var(--text)', fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap' }}><code>{children}</code></pre></div>
const Table = ({ rows }: { rows: string[][] }) => <div style={{ overflowX: 'auto', marginBottom: 24 }}><table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}><thead><tr>{['Model', 'Natural access pattern', 'Engineering trade-off'].map(x => <th key={x} style={{ textAlign: 'left', padding: 10, color: 'var(--muted)', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>{x}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} style={{ padding: 10, color: 'var(--text)', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{cell}</td>)}</tr>)}</tbody></table></div>

export default function NoSQLStoresModule() {
  return (
    <LearnLayout title="NoSQL Stores for Data Engineers — Document, Key-Value, Wide-Column" description="Compare document, key-value, and wide-column data models through access patterns, consistency choices, and analytics integration." section="Data Engineering — Lesson 36" readTime="60 min">
      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 01 — Start with the Workload" />
        <SectionTitle>NoSQL Is a Family of Data Models, Not One Alternative to SQL</SectionTitle>
        <Para>Prerequisites: understand tables, keys, indexes, transactions, and the relational vs non-relational distinction. “NoSQL” commonly groups systems with very different models: document stores, key-value stores, wide-column stores, graph systems, and others. For data engineers, the useful question is not whether one model is fashionable; it is which read and write patterns, consistency needs, data shape, scale, and operational constraints the store is designed to serve.</Para>
        <Para>A delivery app might keep a mutable order aggregate, a short-lived session token, and a high-volume stream of status events. Those are different workloads. A relational store may still be the best system of record for a transaction, while a key-value store supports a fast lookup or a wide-column store serves a high-write event history. Choosing multiple stores adds synchronization, observability, backup, access-control, and schema-management work that must be justified.</Para>
        <Callout label="Learning objective" type="info">By the end, map an access pattern to document, key-value, or wide-column modeling; identify partition and consistency risks; and sketch an extraction path that preserves change history for analytics.</Callout>
        <Callout label="Scope" type="info">This lesson develops document, key-value, and wide-column patterns. Graph, search, time-series, and other specialized stores are separate models; their guarantees should not be inferred from the examples here. These categories can overlap in real products—for example, a service may expose both key-value and document-style access.</Callout>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 02 — Document Stores" />
        <SectionTitle>Keep Related, Nested Data Together When Reads Need the Aggregate</SectionTitle>
        <Para>A document store represents records as documents, often JSON-like objects with nested structures and arrays. It can be convenient when a service reads and writes a natural aggregate such as an order with line items and delivery details. Fields can evolve, but flexible structure does not remove the need for a contract: inconsistent names, types, and optional-field behavior make downstream analysis harder.</Para>
        <Para>Denormalization can avoid joins for common access paths, but duplicate values create update and reconciliation work. An embedded array can grow without bound or make updates expensive. Before choosing embedding, ask whether the child data is bounded, whether it is read with the parent, and whether it has independent lifecycle or ownership. Indexes should support measured queries; indexing every nested field increases write and storage costs.</Para>
        <CodeBox language="json">{`{
  "order_id": "ord-4821",
  "customer_id": "cus-19",
  "status": "dispatched",
  "placed_at": "2026-10-12T10:14:00Z",
  "currency": "INR",
  "items": [
    {"sku": "tea-01", "quantity": 2, "unit_price_minor": 18000},
    {"sku": "cup-04", "quantity": 1, "unit_price_minor": 25000}
  ]
}`}</CodeBox>
        <Para>Assuming the item prices use paise, 18,000 represents ₹180.00 and 25,000 represents ₹250.00. The currency and integer-minor-unit convention are application data contracts, not automatic NoSQL behavior; validate currency precision, rounding, and historical currency changes before aggregating amounts.</Para>
        <Para>This shape supports reading one order aggregate. A MongoDB document write is atomic at the single-document level; a multi-document operation such as updateMany is not atomic as a whole unless an appropriate transaction is used. Multi-document transactions are supported in configured replica-set and sharded deployments, but add operational cost and should not replace a model that naturally keeps a frequently updated aggregate together. MongoDB documents also have a 16 MiB size limit, so unbounded arrays are not a safe substitute for a separately modeled event history.</Para>
        <Para>An analytics pipeline may flatten each item into a fact-like row, preserve the original document for audit or reprocessing, and retain the extraction timestamp and source version. Be explicit whether a status update replaces the document, appends an event, or is available through change capture; that difference determines whether historical status is reconstructable. Embedding can simplify aggregate reads, while references can suit independently changing or unbounded entities; either choice creates consistency and query trade-offs that should be tested against real access patterns.</Para>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 03 — Key-Value Stores" />
        <SectionTitle>Optimize for a Known Key, Not Ad Hoc Analytics</SectionTitle>
        <Para>A key-value store maps a key to a value and is designed around direct lookup or update by that key. The value may be opaque to the store or have limited query features. Common uses include caching, session state, counters, feature lookups, and idempotency records. Keys need careful namespaces, expiration behavior, cardinality estimates, and lifecycle rules. A cache miss or eviction should not silently become data loss if the value is authoritative.</Para>
        <Para>Design keys from the actual lookup: &quot;session:user_id&quot;, &quot;rate-limit:client:window&quot;, or &quot;payment:payment_id:dedupe&quot;. Avoid a single shared key that becomes a hotspot and avoid storing personally sensitive information in a key that may appear in logs. A TTL is a cleanup policy, not a substitute for a retention and correctness decision.</Para>
        <Para>For a concrete key-value example, DynamoDB supports a simple primary key or a composite partition-key/sort-key primary key. A Query is scoped to a partition-key value and can constrain the sort key; this is not an invitation to use a full-table Scan for every lookup. Design keys for the actual access patterns and distribute activity across partition-key values. In DynamoDB, TTL deletion is asynchronous: an item past its expiration timestamp can remain readable until background cleanup removes it. Filter or condition on expiration when the application must stop using an item at a precise time; do not use TTL as an immediate authorization or correctness boundary.</Para>
        <Para>Consistency also depends on the operation: DynamoDB table and local-secondary-index reads can request strong consistency, while global-secondary-index and stream reads are eventually consistent. The default read mode is eventual. State the table/index/stream and read mode in a design rather than saying simply that “DynamoDB is strongly consistent” or “DynamoDB is eventually consistent.”</Para>
        <CodeBox>{`def cache_key(customer_id, region):
    return f"customer-profile:{region}:{customer_id}"

# A lookup cache can accelerate a pipeline but should not be its only durable source.
key = cache_key("c-172", "ap-south")
print(key)
print("Use a durable source for rebuilds and replay")`}</CodeBox>
        <Para>For analytics, key-value stores usually need a separate export, change stream, or source-of-record system. A full scan can be expensive or interfere with production traffic. Ask about snapshot consistency, incremental change capture, throttling, and deletes before promising a complete replica to a warehouse.</Para>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 04 — Wide-Column Stores" />
        <SectionTitle>Model Rows Around the Partition and Query You Must Serve</SectionTitle>
        <Para>Wide-column systems organize data into partitions identified by partition keys, with clustering or sort columns arranging records within a partition. This model can handle high write volume and predictable queries when keys distribute load and match read patterns. It is not the same thing as columnar file storage such as Parquet: wide-column refers to an operational data model, while columnar files optimize analytical scans over columns.</Para>
        <Para>For example, a status history could be partitioned by delivery region and a bounded time bucket, then ordered by the clustering columns required by its main query. A partition that is too broad can grow indefinitely; a low-cardinality key can create a hot partition; an overly granular key can make reads fan out across many partitions. Query-first modeling may lead to duplicated rows for distinct access patterns, which requires clear update and repair behavior.</Para>
        <CodeBox language="text">{`Conceptual table: order_status_by_region_day

Partition key: (region, event_date)
Clustering keys: (event_time, order_id, event_id)

Query served:
  list status events for one region and one day,
  ordered by event time, with stable order/event tie-breakers

Not automatically served:
  scan every region for one order across all history`}</CodeBox>
        <Para>The words “partition key,” “sort key,” “clustering key,” and “column family” are product-specific. In Cassandra, partition-key components determine placement and clustering columns order rows within a partition. In Bigtable, the row key is the table’s primary index and rows are ordered lexicographically; column families group columns but are not Cassandra clustering columns. DynamoDB’s sort key orders items within a partition-key item collection, which is also a different API and contract. Do not copy a key design from one product to another without checking its query and distribution semantics.</Para>
        <CodeBox language="CQL — Cassandra-style example">{`CREATE TABLE order_status_by_region_day (
    region text,
    event_date date,
    order_id text,
    event_time timestamp,
    event_id text,
    status text,
    PRIMARY KEY ((region, event_date), event_time, order_id, event_id)
) WITH CLUSTERING ORDER BY (event_time ASC, order_id ASC, event_id ASC);

-- Query one modeled region/day partition with its clustering order:
SELECT * FROM order_status_by_region_day
WHERE region = 'south' AND event_date = '2026-10-12';`}</CodeBox>
        <Para>This CQL example is one possible Cassandra schema, not portable “wide-column SQL.” It assumes event_id is a stable unique tie-breaker within the partition; otherwise, two events with the same order and event time could collide on the primary key. It makes one region-day the partition key, so estimate the largest and busiest partition, not just the average. If the partition is too large or hot, a bounded bucket can spread writes—but queries must then read the required buckets and merge their results. Bigtable and DynamoDB need different key schemas and query code for equivalent goals.</Para>
        <Callout label="Design the key from queries" type="tip">Write the critical query first, then identify the partition boundary and ordering it needs. Validate that the key spreads writes, keeps partition growth bounded, and supports retention and backfill without a full-table scan.</Callout>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 05 — Compare Consistency and Transactions" />
        <SectionTitle>Know Which Guarantees the Workload Actually Requires</SectionTitle>
        <Table rows={[
          ['Document', 'Read or update one aggregate with nested data.', 'Cross-document operations and secondary indexes vary; bound document size and update scope.'],
          ['Key-value', 'Read or write by a stable key with predictable latency needs.', 'Limited ad hoc querying; define expiration, hot-key, and rebuild behavior.'],
          ['Wide-column', 'High-volume writes and queries with known partition keys.', 'Partition design is part of the schema; avoid unbounded or skewed partitions.'],
          ['Relational database', 'Relationships, constraints, joins, and transactional workflows.', 'Scale and workload trade-offs still exist; normalize where integrity matters.'],
        ]} />
        <Para>Consistency is not a single “strong vs eventual” property across all systems or operations. Read consistency, write acknowledgement, replication behavior, and transaction scope may differ. Ask what a caller can observe after an acknowledged write, what failures can lose or duplicate work, and whether a cross-record invariant is enforced by the database or by application code.</Para>
        <Para>These product examples make the scope concrete; they are not interchangeable guarantees for every NoSQL product or deployment:</Para>
        <CodeBox language="Product-specific behavior to verify">{`MongoDB
  A single-document write is atomic. Multi-document transactions are available,
  but operation-wide behavior depends on transaction and read/write concern settings.

Amazon DynamoDB
  Table and local-secondary-index reads can request strong consistency.
  Global-secondary-index and stream reads are eventually consistent.
  Transaction APIs can group supported item operations as an all-or-nothing unit.

Apache Cassandra
  Read/write consistency levels specify response or acknowledgement requirements
  across replicas; exact semantics vary by level. Conditional lightweight
  transactions use Paxos for linearizable compare-and-set behavior; do not treat
  ordinary writes as multi-row SQL transactions.

Google Cloud Bigtable
  A single-cluster instance provides strong consistency. Replicated instances
  are eventually consistent across clusters; routing/app-profile choices affect
  read-your-writes behavior and whether single-row transactions are available.`}</CodeBox>
        <Para>For any candidate, write down the invariant, the exact API/consistency mode, the failure cases, and the transaction boundary. “The database supports transactions” does not prove that a transaction spans the application’s full workflow, source and sink, or multiple services.</Para>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 06 — Make Operational Data Useful for Analytics" />
        <SectionTitle>Plan Snapshots, Changes, Deletes, and Schema Drift</SectionTitle>
        <Para>Operational stores are optimized for application behavior, not necessarily for full analytical scans. A data pipeline may use a consistent snapshot followed by change data capture, periodic incremental exports, or application events. Each method has a correctness boundary: snapshot isolation, checkpoint position, delete representation, source retention, and schema-change handling. Confirm whether the source can capture updates and deletes before setting expectations for historical completeness.</Para>
        <Para>Keep an immutable raw representation where appropriate, add ingestion metadata such as extraction time and source sequence, and normalize into analytics-friendly tables with explicit keys and types. Protect the source with rate limits, read replicas or export services where supported, bounded concurrency, and backpressure. Compare counts by consistent source boundary and partition, but also check keys, source positions and representative values: a missing row and a duplicate can cancel out in a count.</Para>
        <ul style={{ paddingLeft: 22, color: 'var(--text)', lineHeight: 1.9 }}>
          <li>Document store: preserve nested source data and version parsing rules when flattening.</li>
          <li>Key-value store: avoid assuming key scans provide a low-cost consistent snapshot.</li>
          <li>Wide-column store: export by partition ranges and monitor hot partitions and source impact.</li>
          <li>All models: test delete propagation, replay, schema changes, credentials, and retention.</li>
        </ul>
        <Para>A reliable bootstrap needs a defined boundary between the initial snapshot and subsequent changes. Use the source’s supported export/change-capture mechanism to establish that boundary. Where an atomic handoff is unavailable, an overlap/backfill strategy is safe only when the source provides enough retained changes, ordering or version information, and delete coverage to reconcile the overlap. Stable event keys and idempotent writes prevent some duplicates but do not recover an unrecorded update or delete. If those prerequisites are unavailable, agree on a write pause, another supported capture mechanism, or a documented limitation rather than claiming a complete replica.</Para>
        <Para>Persist a source cursor only after its corresponding sink writes are durable; coordinate them atomically where possible, or make replay safe when they cannot share a transaction. Retrying an extraction is normal; a stale checkpoint, expired source history, or non-idempotent sink can create gaps or duplicates. A fresh snapshot may rebuild current state, but it cannot recreate historical transitions that were never retained.</Para>
        <CodeBox language="Snapshot and changes — a modeled boundary">{`Assume the source supports an ordered change position and a consistent snapshot:
  1. Capture the snapshot at position 100 and retain the change feed.
  2. Load snapshot rows to a staging target, preserving keys and versions.
  3. Apply changes after 100 in source order, including deletes; replay must
     leave the same result and must not let an older update undo a delete.
  4. Compare source and target at the same later position, checking keys and
     values as well as counts. Publish only after reconciliation.
  5. Advance the durable cursor after the matching sink changes are durable.

If capture starts after a delete that is absent from both the snapshot and
the retained feed, neither overlap nor deduplication can reconstruct it.
This is a conceptual contract, not an API recipe for every NoSQL product.`}</CodeBox>
        <CodeBox language="Source-specific extraction constraints">{`MongoDB change streams
  Persist resume tokens and resume with the same pipeline/options. The oplog
  must still contain the history needed by the token. Pre/post images require
  configuration and retention; do not assume every event carries a full image.

Amazon DynamoDB
  Export to S3 requires point-in-time recovery (PITR) and supports full and
  incremental exports from the PITR window. The process is asynchronous;
  exports do not consume read capacity units. DynamoDB Streams retains records
  up to 24 hours, so a delayed consumer must monitor lag and have a rebootstrap
  plan; stream reads are eventually consistent.

Apache Cassandra CDC
  CDC is based on commit-log segments and requires an actively managed consumer.
  The configured CDC disk limit is a production guardrail: when CDC space is
  exhausted, writes to CDC-enabled tables can be rejected until space is freed.
  Monitor consumer progress, disk headroom, and recovery before enabling it.`}</CodeBox>
        <Para>These are examples of different operational contracts, not a universal CDC API. Preserve raw changes with source position and ingestion time, represent deletes explicitly (for example, a tombstone/event type), and keep schema versions or parsing rules so replay remains possible. Reconcile source/export counts, keys and high-water marks at comparable boundaries; if required source history expires, document how a fresh snapshot can restore current state and what history cannot be recovered.</Para>
      </section>

      <section style={{ marginBottom: 56 }}>
        <SectionTag text="// Part 07 — Guided Store Selection" />
        <DEWorkshop title="Choose a store for three application reads" objective="Choose a primary data model from the access pattern, then identify the analytics extraction risk." prerequisites="Know the document, key-value, and wide-column models, and distinguish serving queries from analytical scans.">
          <Para>A fictional delivery service needs (A) fetch one order with its bounded line items, (B) look up an expiring session token by exact key, and (C) append status events for a region-day and read them in event-time order. The platform team proposes one NoSQL store for all three and a nightly export to analytics. Pick a reasonable primary model per workload and name one source-impact risk.</Para>
          <WorkshopCode language="python" expectedOutput={'order=Document\nsession=KeyValue\nstatus_history=WideColumn\nexport_risk=source_scan_and_delete_capture'}>{`workloads = {
    "order": {"read": "aggregate by order_id", "writes": "bounded order updates"},
    "session": {"read": "exact key lookup", "writes": "expire after inactivity"},
    "status_history": {"read": "region-day ordered events", "writes": "append-heavy"},
}
choices = {"order": "Document", "session": "KeyValue", "status_history": "WideColumn"}
for name, store in choices.items():
    print(f"{name}={store}")
print("export_risk=source_scan_and_delete_capture")`}</WorkshopCode>
          <WorkshopAnswer><Para>Document is a natural fit for a bounded order aggregate, key-value for exact session access with a deliberate TTL, and wide-column for an append-heavy region-day history query if partition sizing and ordering are validated. A nightly scan can burden production and may not capture deletes consistently. Ask for a snapshot/change-capture strategy, bounded extraction ranges, a source-lag limit, and reconciliation before promising analytics freshness.</Para></WorkshopAnswer>
          <Para>Follow-up: a Cassandra-style status table receives an assumed 72 million events per day across 12 regions. Estimate the average events per region-hour if each region-day is divided into 24 hour buckets. This is a sizing exercise, not a safe partition-size threshold; distributions and row sizes still need measurement.</Para>
          <WorkshopCode language="python" expectedOutput={'average_events_per_region_hour=250000'}>{`daily_events = 72_000_000
region_count = 12
hour_buckets_per_day = 24

average = daily_events // region_count // hour_buckets_per_day
print(f"average_events_per_region_hour={average}")`}</WorkshopCode>
          <WorkshopAnswer><Para>The arithmetic gives 250,000 events per region-hour on average. Check skewed regions, peak write rates, row size, retention, compaction/maintenance, and how many buckets each query must read. Do not turn this average into a vendor limit; use the selected database’s current partition and throughput guidance and validate with representative data.</Para></WorkshopAnswer>
        </DEWorkshop>
        <Para>Practice: sketch keys and queries for a product catalog; identify a hot-key risk; decide how to represent deletes in an analytics feed; compare a full snapshot with CDC; and propose a source-load guardrail that pauses ingestion when application latency rises.</Para>
      </section>

      <section style={{ marginBottom: 48 }}>
        <SectionTag text="// Part 08 — Official References" />
        <SectionTitle>Primary Documentation for Product-Specific Behavior</SectionTitle>
        <Para>These sources document the provider-specific examples in this lesson. Recheck the current product version, service configuration, and API before adopting a guarantee or limit in production.</Para>
        <ul style={{ paddingLeft: 22, color: 'var(--text)', lineHeight: 1.9 }}>
          <li>
            MongoDB:
            {' '}<a href="https://www.mongodb.com/docs/manual/data-modeling/embedding/">embedding and references</a>,
            {' '}<a href="https://www.mongodb.com/docs/manual/core/write-operations-atomicity/">write atomicity</a>,
            {' '}<a href="https://www.mongodb.com/docs/manual/core/transactions/">transactions</a>,
            {' '}and <a href="https://www.mongodb.com/docs/manual/changestreams/">change streams</a>.
          </li>
          <li>
            Amazon DynamoDB:
            {' '}<a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html">partition-key design</a>,
            {' '}<a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html">read consistency</a>,
            {' '}<a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html">TTL</a>,
            {' '}<a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html">DynamoDB Streams</a>,
            {' '}<a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/S3DataExport.HowItWorks.html">S3 export</a>,
            {' '}and <a href="https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transactions.html">transactions</a>.
          </li>
          <li>
            Apache Cassandra:
            {' '}<a href="https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html">data modeling</a>,
            {' '}<a href="https://cassandra.apache.org/doc/latest/cassandra/architecture/guarantees.html">consistency and guarantees</a>,
            {' '}and <a href="https://cassandra.apache.org/doc/latest/cassandra/managing/operating/cdc.html">change data capture</a>.
          </li>
          <li>
            Google Cloud Bigtable:
            {' '}<a href="https://docs.cloud.google.com/bigtable/docs/schema-design">schema and row-key design</a>
            {' '}and <a href="https://docs.cloud.google.com/bigtable/docs/replication-overview">replication and consistency</a>.
          </li>
        </ul>
      </section>

      <section style={{ marginBottom: 48 }}>
        <SectionTag text="// Part 09 — Key Takeaways" />
        <KeyTakeaways items={[
          'NoSQL is a family of overlapping models, not one database design. Choose from access patterns, data ownership, correctness, and operating constraints.',
          'Document stores can suit bounded aggregates; key-value stores suit exact-key access; wide-column systems suit queries designed around their partition and row-ordering model.',
          'Wide-column operational tables are not the same as columnar analytical files.',
          'Vendor terminology is not portable: Cassandra clustering columns, DynamoDB sort keys, and Bigtable row keys/column families have different semantics.',
          'Keys, partition boundaries, TTLs, indexes, and consistency guarantees are production design choices. A TTL may be asynchronous and should not stand in for a precise correctness boundary.',
          'Transaction and read consistency scope is product-, operation-, and configuration-specific; test the exact invariant and failure behavior.',
          'Analytics extraction must account for source load, snapshot/CDC handoff, resume position, updates, deletes, replay, retention, and schema drift.',
          'MongoDB change-stream resumption depends on retained source history; DynamoDB Streams has a bounded retention window; Cassandra CDC requires disk and consumer operations.',
          'Every additional serving store creates synchronization and operational ownership work.',
        ]} />
        <Para>Next, use these storage choices alongside facts, dimensions, and grain to shape an analytical model.</Para>
        <Link href="/learn/data-engineering/data-modelling" style={{ display: 'inline-block', background: '#4285f4', color: '#000', fontSize: 13, fontWeight: 700, borderRadius: 8, padding: '10px 18px', textDecoration: 'none' }}>Lesson 37 → Data Modelling — Dimensional, Star and Snowflake Schema</Link>
      </section>
    </LearnLayout>
  )
}
