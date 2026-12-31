import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Warehouse Concepts — Data Engineering | Chaduvuko',
  description:
    'How analytical warehouses store and query data: columnar projection, compression, Snowflake micro-partitions and cache layers, warehouse sizing, Redshift distribution, query plans, and workload-based cost analysis.',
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

export default function WarehouseConceptsModule() {
  return (
    <LearnLayout
      title="Data Warehouse Concepts"
      description="Columnar projection, compression, warehouse cache layers, Snowflake micro-partitions, workload-based sizing, Redshift distribution, and query-plan analysis."
      section="Data Engineering — Lesson 34"
      readTime="60 min"
    >

      {/* ── Part 01 — Why Internal Concepts Matter ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Why the Internals Matter" />
        <SectionTitle>Understanding the Warehouse From the Inside</SectionTitle>

        <Para>
          Most data engineers write SQL against Snowflake or BigQuery without
          understanding how those systems actually execute the query. This gap
          produces pipelines with unexplained performance problems, unnecessarily
          expensive queries, and architectural decisions that make no sense once
          you understand the internals.
        </Para>

        <Para>
          This lesson covers the concepts that explain warehouse behaviour:
          why columnar storage makes analytical queries fast, how a virtual
          warehouse scales, what micro-partition pruning and result caching actually
          do, why distribution keys matter in Redshift, and how to read a query
          plan to find the bottleneck. These are the concepts that turn a data
          engineer who writes SQL into one who understands what the warehouse
          is doing with it.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            Eight concepts this lesson covers
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {[
              { num: '01', name: 'Columnar storage', desc: 'Why reading a narrow projection can reduce input work for analytical queries, and what the estimate does not prove.' },
              { num: '02', name: 'Compression in columns', desc: 'How data distribution and format-specific encodings affect storage size and scan work.' },
              { num: '03', name: 'Predicate pushdown', desc: 'How optimizers move filters and use partition or row-group metadata when the plan permits it.' },
              { num: '04', name: 'Snowflake micro-partitions', desc: 'How Snowflake records metadata and can prune micro-partitions at query time.' },
              { num: '05', name: 'Virtual warehouses', desc: 'What they are, how they scale, and when to size up vs scale out.' },
              { num: '06', name: 'Cache layers', desc: 'Distinguishing persisted query results, a running warehouse data cache, and metadata used by the optimizer.' },
              { num: '07', name: 'Clustering and distribution', desc: 'Comparing Snowflake clustering with Redshift distribution and sort design without treating them as interchangeable.' },
              { num: '08', name: 'Query planning', desc: 'Reading platform-specific plans and profiles, then testing the suspected bottleneck.' },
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

      {/* ── Part 02 — Columnar Storage ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Columnar Storage" />
        <SectionTitle>Columnar Storage — The Physical Layout That Makes Analytics Fast</SectionTitle>

        <Para>
          Columnar storage is a useful fit for many analytical workloads because
          a query can often read the columns it references without reading every
          unrelated column. The potential reduction in input work depends on the
          file or table format, engine, storage-page boundaries, compression,
          filters, and execution plan. It is not a universal query-speed or cost
          multiplier. Understanding the physical layout helps engineers form a
          testable estimate, then verify actual bytes and elapsed time in the
          target system.
        </Para>

        <SubTitle>Row storage vs column storage — the physical difference</SubTitle>

        <SubSubTitle>The same table, laid out two different ways on disk</SubSubTitle>
        <CodeBox label="Row vs column storage — physical layout">{`SAMPLE DATA (orders table, 5 rows, 6 columns):
  order_id  customer_id  store_id  amount   status     created_at
  ─────────────────────────────────────────────────────────────────
  9284751   4201938      ST001     380.00   delivered  2026-03-17
  9284752   4201939      ST002     245.00   cancelled  2026-03-17
  9284753   4201940      ST001     890.00   delivered  2026-03-17
  9284754   4201941      ST003     125.00   placed     2026-03-17
  9284755   4201938      ST001     460.00   confirmed  2026-03-17

ROW STORAGE (PostgreSQL, MySQL, OLTP databases):
  Disk layout — all columns of one row stored together:
  [9284751][4201938][ST001][380.00][delivered][2026-03-17]
  [9284752][4201939][ST002][245.00][cancelled][2026-03-17]
  [9284753][4201940][ST001][890.00][delivered][2026-03-17]
  ...

COLUMN STORAGE (Snowflake, BigQuery, Redshift, Parquet):
  Disk layout — all values of one column stored together:
  amount column:    [380.00][245.00][890.00][125.00][460.00]
  status column:    [delivered][cancelled][delivered][placed][confirmed]
  customer_id col:  [4201938][4201939][4201940][4201941][4201938]
  ...`}</CodeBox>

        <SubSubTitle>Estimating projection work without pretending it is measured I/O</SubSubTitle>
        <CodeBox label="A deliberately simplified 200-column projection estimate">{`QUERY:
  SELECT customer_id, order_date, amount
  FROM orders;

SYNTHETIC INPUT ASSUMPTIONS:
  500 million rows
  200 columns with equal logical payload width
  1.6 TB total uncompressed row payload (decimal bytes)
  No compression, page headers, indexes, metadata, filters, or cache effects

ROW-ORIENTED MODEL:
  A storage page contains complete row records. Reading a page to obtain a
  few fields can bring along unrelated fields from those records. Indexes,
  page layout, TOAST/out-of-line values, and the engine affect real I/O.
  Simplified full-row payload: 1.6 TB.

COLUMN-ORIENTED MODEL:
  3 of 200 equally-sized columns = 3 / 200 = 1.5% of logical payload.
  1.6 TB × 0.015 = 24 GB of uncompressed selected-column payload.
  1.6 TB / 24 GB ≈ 66.7× less logical payload in this model.

WHAT THE ESTIMATE DOES NOT SAY:
  It is not a measured disk read, network transfer, billed-byte count,
  runtime, or guaranteed speedup. Compression, row groups/pages, metadata,
  filters, cache hits, query operators, and column widths change the result.`}</CodeBox>
        <Output>{`Illustrative equal-width model: 1.6 TB total payload × 3/200 columns = 24 GB selected payload.
The 66.7× ratio compares logical payload under those assumptions only; measure the actual engine plan.`}</Output>

        <SubSubTitle>A filter reads predicate data too, and page granularity matters</SubSubTitle>
        <CodeBox label="The same aggregate query has more than one physical work step">{`SELECT SUM(amount)
FROM orders
WHERE status = 'delivered';

-- In the five-row sample above, delivered amounts total 380.00 + 890.00 = 1,270.00.
An engine needs the status values (or usable encoded/statistical information)
to evaluate the predicate, and it needs amount values for qualifying records.
With row groups or column pages, it commonly reads the relevant page ranges;
it does not necessarily fetch only the individual matching amount values.

If a row group’s metadata proves that no status value can match, an engine
may skip that group. If matching and non-matching values are mixed throughout
the groups, the engine may still read much of both referenced columns.

Projection can avoid reading unrelated columns. Predicate pushdown and
metadata pruning can avoid some rows, pages, or partitions. These are distinct
optimizations, and the query profile shows what the selected engine actually did.`}</CodeBox>

        <SubSubTitle>Why column storage also compresses better</SubSubTitle>
        <CodeBox label="Compression from grouping same-type values together">{`Columns store the same data type repeatedly.
status column:  [delivered][delivered][delivered][cancelled][cancelled]
Adjacent equal values can be represented as a value and a run length by
encodings that support runs. The encoded size still includes values, run
lengths, page structure, and format-specific overhead.

Column groups often expose repeated or correlated values to compression,
but high-cardinality, random, or already-compressed values may compress less.
Row-oriented databases also compress data; compare the actual storage format,
settings, and data rather than assuming one universal ratio.`}</CodeBox>
        <Output>{`There is no generally valid row-store-versus-column-store compression ratio.
Measure the compressed bytes for the same data and encoding/settings; storage price is provider-specific.`}</Output>

        <SubTitle>Compression encoding per column type</SubTitle>

        <SubSubTitle>Run-length and dictionary encoding — for low-to-moderate cardinality</SubSubTitle>
        <CodeBox label="Illustrative run-length and dictionary encoding">{`RUN-LENGTH ENCODING (RLE):
  Best for: low-cardinality columns with runs of identical values
  Example: status column sorted by status:
    CANCELLED × 8,432,  CONFIRMED × 12,847,  DELIVERED × 319,284
  Storage: [("CANCELLED", 8432), ("CONFIRMED", 12847), ("DELIVERED", 319284)]
  Instead of repeating every value, store runs where the encoding and data
  layout make that representation useful. Real encoded pages include run
  lengths, values, headers, and other format-specific overhead.

DICTIONARY ENCODING:
  Best for: categorical columns with moderate cardinality
  Example: status has 5 distinct values out of 500M rows
  Dictionary: {0: 'placed', 1: 'confirmed', 2: 'delivered', 3: 'cancelled', 4: 'refunded'}
  With 5 categories, 3 bits are sufficient for an ideal fixed-width code.
  500M × 3 bits = 1.5 billion bits, about 187.5 MB of packed identifiers
  before dictionary values, page headers, padding, and other overhead.
  This is a lower-bound illustration, not a promised file size.
  An engine may evaluate encoded values efficiently, but execution details
  depend on the encoding and implementation.`}</CodeBox>
        <Output>{`Dictionary encoding can replace repeated values with compact identifiers plus a dictionary.
Measure the encoded file: dictionary overhead, cardinality, page boundaries, and codec all matter.`}</Output>

        <SubSubTitle>Delta encoding, bit packing, and format-specific choices</SubSubTitle>
        <CodeBox label="Delta encoding, bit packing, and format-specific examples">{`DELTA ENCODING:
  Can suit ordered integer values with small differences between neighbors.
  Example: order_id column:
    [9284751, 9284752, 9284753, 9284754, 9284755]
  A compatible delta encoding can represent a starting value and packed
  differences. Parquet's DELTA_BINARY_PACKED supports INT32 and INT64.
  A codec or further compression may reduce bytes, but no ratio is promised.
  For timestamps, the physical integer unit and encoding depend on the format
  and writer; do not assume timestamps are stored as seconds.

BIT PACKING:
  Best for: small integer columns
  order_hour (0-23): requires only 5 bits, not 32/64 bits
  is_promo (0 or 1): 1 bit

PARQUET ENCODINGS (format-level examples):
  Parquet defines PLAIN, dictionary, run-length/bit-packing hybrid,
  delta encodings, and other encodings for supported physical types.
  A writer chooses supported encodings for pages; do not assume every
  writer or engine uses the same encoding for every column.

MANAGED WAREHOUSE STORAGE:
  Snowflake manages its storage representation and compression. Do not
  infer a physical Parquet file, chosen codec, or inspectable encoding
  from a logical Snowflake table unless the provider documents it.

PRACTICAL IMPLICATION FOR DATA ENGINEERS:
  Choose types that express the domain: numeric amounts as numeric values,
  timestamps with the intended time-zone semantics, and flags as booleans
  when the engine and contract support them. This avoids repeated parsing,
  supports correct comparison, and can give the engine useful encodings.
  A type alone does not promise a specific compression codec or ratio.
  Keep digit-only identifiers as identifiers when arithmetic is not intended.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — Snowflake Internals ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Snowflake Internals" />
        <SectionTitle>Snowflake Internals — Micro-Partitions, Pruning, and Caching</SectionTitle>

        <Para>
          Snowflake documents a three-layer architecture: Cloud Services,
          Query Processing, and Database Storage. This is a useful logical
          model, not a complete description of the provider's underlying
          cloud infrastructure. The service abstracts those implementation
          details, and behavior or billing should be checked against the
          current documentation and account configuration.
        </Para>

        <SubTitle>Snowflake's three-layer architecture</SubTitle>

        <SubSubTitle>What each layer owns</SubSubTitle>
        <CodeBox label="Snowflake architecture — three logical layers">{`LAYER 1: CLOUD SERVICES
  ─────────────────────────────────────────────────────────────────────
  • Coordinates services such as authentication, query compilation and
    optimization, metadata, and other account operations.
  • Snowflake separately tracks Cloud Services compute usage. Billing and
    any adjustments follow the account's current service-consumption rules;
    do not treat this layer as universally free or part of storage pricing.

LAYER 2: QUERY PROCESSING (VIRTUAL WAREHOUSES)
  ─────────────────────────────────────────────────────────────────────
  • A virtual warehouse supplies compute for queries and supported DML/load
    work. Warehouses provide independently managed compute resources.
  • A running warehouse can retain a cache of table data for its queries.
  • Suspending a warehouse drops its warehouse data cache; it also stops
    warehouse credit consumption while suspended.

LAYER 3: DATABASE STORAGE
  ─────────────────────────────────────────────────────────────────────
  • Snowflake manages the persisted table representation in cloud storage.
  • Standard tables are organized in compressed, columnar micro-partitions.
  • Snowflake records per-partition metadata used for optimization, including
    column value ranges and distinct-value information.
  • Do not assume a particular customer-visible file format, cloud vendor,
    virtual-machine family, or physical storage path from this logical model.`}</CodeBox>

        <SubSubTitle>How a query moves through the three layers, and what it costs</SubSubTitle>
        <CodeBox label="A query path and the separate cost categories">{`QUERY PATH (SIMPLIFIED):
  1. Cloud Services validates, compiles, and optimizes the statement.
  2. If persisted-result reuse is eligible, Snowflake can return a saved
     result instead of executing the query again. Eligibility is conditional.
  3. Otherwise a virtual warehouse executes the plan. The optimizer can use
     micro-partition metadata to exclude partitions that cannot match.
  4. The warehouse reads needed data from managed storage or from its own
     data cache when eligible blocks are available there.
  5. Operators filter, join, aggregate, sort, and produce the result.
  6. Query results may be persisted for later reuse, subject to documented
     conditions and retention.

COST CATEGORIES (NOT A UNIVERSAL PRICE QUOTE):
  Virtual warehouse compute: credits depend on warehouse size and active time.
  Storage: billed under the account's storage terms and measured storage use.
  Cloud Services and serverless features: separately tracked service usage;
    billing/adjustments depend on Snowflake's current consumption rules.
  Credit prices vary by contract, edition, cloud, and region. Use account
  metering and billing views for an actual charge, not an assumed dollar rate.`}</CodeBox>

        <SubTitle>Micro-partitions — Snowflake's storage unit</SubTitle>

        <SubSubTitle>How pruning decides which partitions to skip</SubSubTitle>
        <CodeBox label="Micro-partition properties and pruning">{`MICRO-PARTITION PROPERTIES:
  Size:         50–500 MB of uncompressed data per micro-partition;
                the stored representation is smaller because it is compressed.
  Organisation: Snowflake automatically creates micro-partitions as data is
                loaded. Their order reflects the data's organization at load;
                a clustering key can improve co-location when justified.
  Metadata:     Snowflake records column value ranges, distinct-value counts,
                and other properties used for optimization and query processing.

MICRO-PARTITION PRUNING:
  For a supported predicate, Snowflake can compare the predicate with
  micro-partition metadata and skip partitions whose recorded ranges cannot
  contain a match. This is metadata-guided exclusion, not a guarantee that
  every filter or expression will prune effectively.

  Example: SELECT * FROM orders WHERE order_date = '2026-03-17'

  Micro-partition A: min_order_date=2026-03-15, max_order_date=2026-03-16
    → PRUNE: max is before 2026-03-17, cannot contain matching rows
  Micro-partition B: min_order_date=2026-03-16, max_order_date=2026-03-18
    → KEEP: range includes 2026-03-17
  Micro-partition C: min_order_date=2026-03-18, max_order_date=2026-03-20
    → PRUNE: min is after 2026-03-17

  A kept partition can still contain many non-matching rows. A filter that
  overlaps every partition can yield little pruning even if it is selective
  at the row level. Measure partitions and bytes in the actual query profile.`}</CodeBox>
        <Output>{`If a profile reports that 99% of partitions were pruned, that is a partition-count result,
not necessarily 1% of bytes or elapsed time: partition sizes and operator work can differ.`}</Output>

        <SubSubTitle>When pruning may help and how to measure it</SubSubTitle>
        <CodeBox label="When pruning works, when it may be limited, and checking effectiveness">{`WHEN PRUNING MAY WORK WELL:
  ✓ A predicate aligns with the min/max ranges recorded for partitions.
  ✓ Load order or clustering creates useful co-location for a common filter.
  ✓ A direct range predicate makes the intended bounds clear.

WHEN PRUNING MAY BE LIMITED:
  • A filter column's values overlap broadly across many partition ranges.
  • A predicate or expression does not align with metadata the optimizer can
    use. Optimizer behavior is engine-specific; do not infer a full scan from
    SQL syntax alone.
  • A highly selective row predicate can still touch many partitions if its
    matching values are spread across them.

  For a date window, a half-open range is explicit and avoids end-of-day
  boundary ambiguity:
    WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'
  Compare its profile with the original expression rather than assuming a
  particular function always disables pruning.

CHECKING PRUNING EFFECTIVENESS:
  After a representative query, inspect its Snowsight Query Profile:
  • Partitions scanned and total partitions, where available
  • Bytes scanned and bytes scanned from the warehouse cache
  • Operator time, rows, and any spill
  There is no universal "good" partition percentage. Compare equivalent
  queries on the same data and workload, and investigate what dominates cost.`}</CodeBox>

        <SubTitle>Clustering keys — a measured option, not a pruning guarantee</SubTitle>

        <SubSubTitle>A table with poor natural ordering for the column analysts actually filter on</SubSubTitle>
        <CodeBox label="A clustering hypothesis to test against a representative workload">{`SCENARIO (ILLUSTRATIVE, NOT A GUARANTEED RESULT):
  An orders table receives data over time. Several recurring reports filter
  by store_id, while the data's natural load order is not correlated with it.

  Query: SELECT * FROM orders WHERE store_id = 'ST001'
  HYPOTHESIS:
    If this filter is frequent and meaningful warehouse work is spent scanning
    partitions that cannot be excluded, clustering by a suitable expression
    might improve locality for this workload.

  EXAMPLE DDL (REVIEW THE KEY AND COST FIRST):
    ALTER TABLE silver.orders CLUSTER BY (store_id, order_date);

  Automatic Clustering manages reclustering for eligible clustered tables.
  Reorganization is conditional, consumes separately tracked resources, and
  does not promise a specific number of partitions scanned or query duration.
  Check the target account's current clustering implementation and billing.`}</CodeBox>
        <Output>{`Record a before measurement: query text, data/version, partitions and bytes scanned,
elapsed/queued time, and workload frequency. Compare again after the change has settled.
If scan work does not improve enough to justify maintenance and storage effects, reconsider the key.`}</Output>

        <SubSubTitle>Choosing a cluster key, its ongoing cost, and monitoring depth</SubSubTitle>
        <CodeBox label="Choosing, measuring, and paying for a clustering key">{`KEY-SELECTION QUESTIONS:
  • Which recurring predicates and sort/group patterns dominate the workload?
  • Are their values already well grouped by natural load order?
  • Does the table's size and query frequency make better pruning valuable?
  • Will high write volume, cardinality, skew, or key width make maintenance
    or storage costs outweigh the observed query benefit?
  • Would a different query, ingestion order, table design, or warehouse
    setting address the measured bottleneck more simply?

  Do not apply a universal size cutoff or choose a key from cardinality alone.
  Low-cardinality and high-cardinality expressions can each be useful or poor
  choices depending on predicates, data distribution, and workload.

MEASUREMENT TOOLS:
  SELECT SYSTEM\$CLUSTERING_INFORMATION(
      'SILVER.ORDERS', '(store_id, order_date)');
  -- Treat depth/overlap information as diagnostic context, not a universal
  -- pass/fail threshold or an instruction to recluster automatically.

  Review automatic clustering history and current service documentation for
  the table's implementation and incurred usage. Snowflake's documentation
  distinguishes Clustering Classic from Optima Clustering; rollout and
  billing behavior are version/date/account dependent.

  CLUSTER BY AUTO can ask Snowflake to select a key in supported accounts.
  A declared key is not a free index and does not force a particular scan
  ratio. Validate query benefit against maintenance, storage, and ingestion.`}</CodeBox>

        <TryThis>
          Pick a table you query daily and run it through the checks in this Part: after
          your next filtered SELECT, record the query profile's partitions, bytes,
          operator times, and spills. Then identify a recurring filter whose data
          locality is poor. Use SYSTEM$CLUSTERING_INFORMATION and the query history
          as evidence, compare the expected maintenance cost, and write down a
          hypothesis before proposing a key. A partition percentage alone is not
          a universal threshold for clustering.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 — Caching Layers ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Caching" />
        <SectionTitle>Caching Layers — Why Some Queries Are Instantaneous</SectionTitle>

        <Para>
          Snowflake exposes two different query-performance reuse mechanisms
          that are often conflated: persisted query results and a running
          warehouse's cache of table data. Micro-partition metadata is a third
          concept used by query optimization, not simply another user-facing
          cache with a guaranteed lifetime. Distinguish the mechanism before
          diagnosing a fast or slow repeat query.
        </Para>

        <SubTitle>Cache layer 1 — the result cache</SubTitle>
        <CodeBox label="Persisted query results — eligibility, retention, and interpretation">{`WHAT IT IS:
  Snowflake can persist a query's result and reuse it instead of executing
  an eligible identical query again. This is result reuse, not a cache of
  table blocks in a running warehouse.

RETENTION:
  A persisted result normally expires after 24 hours. Each reuse resets the
  retention period, up to a maximum of 31 days after the first execution.
  For large results, the access token has its own expiration rules.

REUSE CONDITIONS INCLUDE:
  • The new statement matches the previously executed statement exactly.
    Syntax differences can prevent reuse; do not reduce this to a whitespace
    or case-only rule.
  • Referenced table data and micro-partitions remain eligible/unchanged.
  • The result is still retained, relevant session/configuration settings
    have not changed, and the executing role has the needed privileges.
  • The statement does not use a non-reusable function or another excluded
    object/feature. See Snowflake's current eligibility list.

IMPORTANT:
  Result reuse is enabled by default, but account, user, or session settings
  can override it. Satisfying the documented conditions does not guarantee
  reuse; USE_CACHED_RESULT can disable persisted-result reuse.

OBSERVABILITY:
  Test with controlled USE_CACHED_RESULT settings and consult the current
  persisted-result documentation. Query History metrics such as bytes scanned
  and PERCENTAGE_SCANNED_FROM_CACHE describe scan work/data cache; do not
  treat them as a generic result-reuse flag or infer a hit from elapsed time.`}</CodeBox>
        <Output>{`Controlled example: run the same deterministic SELECT twice with no relevant data or
configuration changes, then compare the history details. A second run may reuse its
persisted result; it may also execute again if any eligibility condition is not met.`}</Output>

        <SubTitle>Cache layer 2 — the local disk cache</SubTitle>
        <CodeBox label="Warehouse data cache — scoped to a running warehouse">{`WHAT IT IS:
  A running Snowflake warehouse can cache table data for later queries
  executing on that warehouse. This can reduce storage reads for a workload
  that revisits the same data while the cache is available.

SCOPE AND LIFETIME:
  • Cache benefit is associated with the running warehouse/cluster doing
    the work; do not assume another independent warehouse has the same cache.
  • Suspending the warehouse drops its cache. Resizing, cluster activity,
    working-set size, and eviction can also affect what remains useful.
  • There is no universal cache capacity or fixed speedup to apply to every
    warehouse size and workload.

MEASURE:
  QUERY_HISTORY exposes PERCENTAGE_SCANNED_FROM_CACHE for scan data.
  Compare this together with BYTES_SCANNED, elapsed and queued time, and the
  Query Profile. A higher cache percentage alone does not prove an overall
  latency improvement if queueing, joins, spills, or result volume dominate.

TRADE-OFF:
  Keeping a warehouse running may preserve useful cache state, but a running
  warehouse consumes credits even when it is idle. Choose auto-suspend by
  comparing workload cadence, measured cache benefit, latency requirements,
  and idle usage—not by following a fixed timer for every warehouse.`}</CodeBox>

        <SubTitle>Metadata is an optimizer input, not a guaranteed third query cache</SubTitle>
        <CodeBox label="Metadata, cache behavior, and freshness boundaries">{`MICRO-PARTITION METADATA:
  Snowflake records metadata about stored micro-partitions. The optimizer
  can use supported metadata to plan queries and prune partitions. This is
  distinct from reusing a complete persisted query result and from reading
  table data out of a running warehouse's cache.

DO NOT ASSUME:
  • Every COUNT(*), MAX(), SHOW, or aggregate is answered from metadata.
  • A metadata-based optimization has a fixed latency such as 100 ms.
  • A query-history cache percentage means that the complete result was reused.
  • Persisted-result reuse remains eligible after referenced table data
    changes. Data state is part of the documented eligibility conditions.
  • A faster response alone proves that persisted-result reuse occurred.

FRESHNESS CHECKLIST:
  1. Confirm that the pipeline committed to the exact relation queried.
  2. Check the source watermark/version and the warehouse's query result.
  3. Inspect the BI tool's own cache and refresh schedule separately.
  4. For repeat-query tests, control USE_CACHED_RESULT and distinguish
     result reuse from the warehouse data cache.

Parameterized statements with different values are not automatically the
same exact statement for persisted-result reuse. Driver parameterization,
statement text, session settings, privileges, and object state all matter.`}</CodeBox>

        <TryThis>
          Run a deterministic SELECT twice in a test session. First compare the
          normal behavior, then set USE_CACHED_RESULT = FALSE and repeat to separate
          persisted-result reuse from warehouse data caching. Inspect Query History
          and the Query Profile rather than treating a warehouse-cache percentage
          as a persisted-result reuse flag. Record the input state, scanned bytes,
          cache-scan percentage,
          queue time, and elapsed time; the result is workload- and eligibility-dependent.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Virtual Warehouses ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Virtual Warehouses" />
        <SectionTitle>Virtual Warehouses — Sizing, Scaling, and Cost Control</SectionTitle>

        <Para>
          A virtual warehouse is Snowflake's unit of compute — a named cluster
          of CPU and memory that executes queries. Getting virtual warehouse
          configuration wrong is the most common cause of both performance
          problems and unexpectedly high Snowflake bills.
        </Para>

        <SubTitle>Warehouse sizes, credits, scaling up, and scaling out</SubTitle>

        <SubSubTitle>Documented Gen1 standard-warehouse credit rates are not dollar prices</SubSubTitle>
        <CodeBox label="Reference rates for Snowflake Gen1 standard warehouses">{`Size       Credits per full hour (Gen1 standard warehouse)
──────────────────────────────────────────────────────────
X-Small    1
Small      2
Medium     4
Large      8
X-Large    16
2X-Large   32
3X-Large   64
4X-Large   128

INTERPRETATION:
  The size describes compute resources per warehouse cluster. Moving one
  size up approximately doubles compute and the Gen1 full-hour credit rate.
  This reference table is not a promise about every warehouse generation,
  provider, region, cloud-service feature, or account contract. Snowflake
  documents Gen2 separately; check the current service-consumption table.

  Credits are usage units, not dollars. The credit's price comes from the
  account's contract/pricing terms. Snowflake documents per-second billing
  after a 60-second minimum each time a warehouse starts or resumes; resizing
  also has documented billing behavior. Confirm the current rules before
  estimating a bill.

  Example unit calculation only: one hour on a Gen1 Medium standard
  warehouse corresponds to 4 warehouse credits at the documented rate.
  Dollar cost requires the applicable contract rate and may not represent
  storage, Cloud Services, serverless features, or total account charges.`}</CodeBox>

        <SubSubTitle>Scale up for single-query performance, scale out for concurrency</SubSubTitle>
        <CodeBox label="Scale up vs scale out — match the change to the evidence">{`SCALE UP (larger warehouse):
  May provide more compute resources per cluster and can help some queries.
  Test it when Query Profile evidence suggests compute/memory pressure, such
  as significant spill, and compare elapsed time, credits, and result parity.
  Spill can also reflect skew, join shape, or data volume; resizing is not
  automatically the root-cause fix.

SCALE OUT (multi-cluster warehouse):
  Adds clusters to serve concurrent work and can reduce queuing when the
  workload and scaling policy permit. It is primarily a concurrency control,
  not a guarantee that one query will finish faster.
  Each cluster has separate running compute and cache state. Consider the
  added credit usage and workload isolation when evaluating the change.

  ALTER WAREHOUSE ANALYTICS_WH SET
      MIN_CLUSTER_COUNT = 1
      MAX_CLUSTER_COUNT = 5
      SCALING_POLICY = 'ECONOMY';  -- or 'STANDARD'
  Scaling policy affects when clusters are started/stopped to balance
  responsiveness and credit consumption. Check current Snowflake behavior
  and observe queue history; do not interpret the setting as an exact
  least-busy routing or capacity guarantee.`}</CodeBox>

        <SubSubTitle>Auto-suspend and a workload-based sizing experiment</SubSubTitle>
        <CodeBox label="Choosing suspension, size, and concurrency settings from measurements">{`AUTO-SUSPEND AND AUTO-RESUME:
  A suspended warehouse stops warehouse credit consumption and drops its
  warehouse data cache. Auto-resume can restart it when work arrives, with
  startup behavior that varies by configuration and service state.

  There is no universally correct 1-, 5-, or 10-minute setting. Compare:
    • Idle intervals and resulting billed warehouse usage
    • Cold-start and warm-query latency for representative workloads
    • Warehouse cache reuse and whether it changes total elapsed time
    • Freshness, availability, and service-level requirements

WAREHOUSE SIZING DECISION PROCESS:
  1. Capture a baseline query and workload: data version, query text,
     warehouse size, concurrent load, queue time, execution time, bytes
     scanned, partitions scanned, local/remote spill, and result parity.
  2. If queue time dominates, investigate workload isolation and concurrency;
     a larger single cluster may not resolve queueing.
  3. If scan work dominates, investigate projection, pruning, join input,
     and data layout before increasing compute.
  4. If spill or operator time dominates, identify the spilling operator,
     skew, join/aggregation shape, and resource pressure. Test a size change
     against the same workload and compare credits as well as latency.
  5. Keep the change only if it improves the target service objective at an
     acceptable cost; re-check under representative concurrency.`}</CodeBox>

        <SubTitle>Warehouse isolation — separating workloads</SubTitle>

        <SubSubTitle>One warehouse for everything vs dedicated warehouses per workload</SubSubTitle>
        <CodeBox label="One possible workload-isolation design — test the cost and account support">{`-- Shared warehouses can create contention when workload demand exceeds capacity.
-- Dedicated warehouses can isolate workload compute and improve attribution,
-- but may increase running and idle usage. Measure rather than assume either
-- shared or separate warehouses are always better.
-- Examples require privileges and incur charges; test in an approved account.
-- Multi-cluster availability depends on the Snowflake edition and configuration.

CREATE WAREHOUSE dbt_pipeline_wh
    WAREHOUSE_SIZE = 'MEDIUM'
    AUTO_SUSPEND = 300
    AUTO_RESUME = TRUE
    COMMENT = 'dbt production pipeline runs — pipelines use this';

CREATE WAREHOUSE analyst_wh
    WAREHOUSE_SIZE = 'SMALL'
    AUTO_SUSPEND = 600
    AUTO_RESUME = TRUE
    MAX_CLUSTER_COUNT = 3   -- scale out for concurrent analyst queries
    COMMENT = 'Analyst self-service queries and BI tools';

CREATE WAREHOUSE dashboard_wh
    WAREHOUSE_SIZE = 'X-SMALL'
    AUTO_SUSPEND = 60
    AUTO_RESUME = TRUE
    COMMENT = 'Metabase/Tableau service account — small, frequently-used queries';`}</CodeBox>

        <SubSubTitle>Granting access, and attributing cost back to each warehouse</SubSubTitle>
        <CodeBox label="Granting access and attributing cost per warehouse">{`-- Assign warehouses via roles:
GRANT USAGE ON WAREHOUSE dbt_pipeline_wh TO ROLE pipeline_role;
GRANT USAGE ON WAREHOUSE analyst_wh       TO ROLE analyst_role;
GRANT USAGE ON WAREHOUSE dashboard_wh     TO ROLE metabase_service_role;

-- Cost attribution: each warehouse's credit usage is separately trackable
SELECT warehouse_name,
       SUM(credits_used_compute) AS compute_credits,
       SUM(credits_used_cloud_services) AS cloud_services_credits,
       SUM(credits_used) AS total_metered_credits
FROM snowflake.account_usage.warehouse_metering_history
WHERE start_time >= DATEADD('day', -30, CURRENT_DATE)
GROUP BY 1
ORDER BY 2 DESC;`}</CodeBox>
        <Output>{`WAREHOUSE_NAME     COMPUTE_CREDITS   CLOUD_SERVICES_CREDITS   TOTAL_METERED_CREDITS
DBT_PIPELINE_WH    (measured)        (measured)                (measured)
ANALYST_WH         (measured)        (measured)                (measured)
DASHBOARD_WH       (measured)        (measured)                (measured)

Use the view's documented latency and billing notes. CREDITS_USED includes
compute and Cloud Services usage before any applicable Cloud Services billing
adjustment; it is not necessarily the final billed credit amount. Query-level
attributed compute also excludes warehouse idle usage. Reconcile account
chargeback with the applicable metering/billing view and contract.`}</Output>
      </section>

      <Divider />

      {/* ── Part 06 — BigQuery vs Redshift vs Snowflake ───────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — The Big Three Compared" />
        <SectionTitle>Snowflake vs BigQuery vs Redshift — Architectural Differences</SectionTitle>

        <Para>
          Snowflake, BigQuery, and Amazon Redshift expose different storage,
          compute, concurrency, and management models. The comparison below is
          a starting map, not a ranking or an exhaustive feature list. Features,
          service availability, limits, and prices vary by edition, region,
          deployment model, and account configuration; verify the current
          provider documentation for a design decision.
        </Para>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Snowflake', color: '#00add4' },
            { label: 'BigQuery', color: '#4285f4' },
            { label: 'Redshift', color: '#ff9900' },
          ]}
          keys={['dim', 'snowflake', 'bigquery', 'redshift']}
          rows={[
            { dim: 'Storage model', snowflake: 'Provider-managed compressed, columnar micro-partitions; underlying storage details are abstracted', bigquery: 'Managed columnar storage; physical implementation is service-managed', redshift: 'Managed storage depends on node family; RA3 separates compute from managed storage' },
            { dim: 'Compute model', snowflake: 'Virtual warehouses with configurable size and cluster settings', bigquery: 'On-demand query capacity or slot-based capacity using reservations/editions', redshift: 'Provisioned clusters or Redshift Serverless, with different capacity controls' },
            { dim: 'Scaling', snowflake: 'Resize a warehouse; multi-cluster warehouses can address eligible concurrency workloads', bigquery: 'On-demand capacity is managed by Google; reservations and autoscaling have configured capacity/limits', redshift: 'Provisioned resize and concurrency features; Serverless capacity behavior differs' },
            { dim: 'Cost model', snowflake: 'Credits for warehouse and other usage plus storage; contract price and service usage matter', bigquery: 'On-demand bytes processed or capacity/slot-hour pricing; storage and other operations may add charges', redshift: 'Provisioned node/capacity pricing or Serverless usage pricing; region and configuration matter' },
            { dim: 'Performance tuning', snowflake: 'Projection, pruning, measured clustering, warehouse workload/cost settings', bigquery: 'Projection, partitioning/clustering, bytes estimates, reservations and job details', redshift: 'Distribution/sort design, workload management, automatic optimization and maintenance evidence' },
            { dim: 'Concurrency', snowflake: 'Warehouse queues, isolation, and multi-cluster behavior depend on settings and workload', bigquery: 'Available slots, reservations, quotas, and contention shape concurrent work; not unlimited', redshift: 'Workload management, capacity, and configured concurrency features shape throughput' },
            { dim: 'JSON / semi-structured', snowflake: 'VARIANT and supported semi-structured data operations', bigquery: 'JSON plus STRUCT/ARRAY data types and query operations', redshift: 'SUPER and PartiQL for supported semi-structured operations' },
            { dim: 'Data sharing', snowflake: 'Provider-supported sharing features with eligibility and account/region constraints', bigquery: 'Analytics Hub and related sharing features subject to product configuration', redshift: 'Redshift data sharing subject to supported deployment and region constraints' },
            { dim: 'Cloud availability', snowflake: 'Available on supported cloud providers and regions; capabilities can vary', bigquery: 'Google Cloud service with region-specific availability and behavior', redshift: 'AWS service with integrations and capabilities that vary by deployment' },
            { dim: 'Selection questions', snowflake: 'Compare operating model, sharing, workload isolation, governance, and contract', bigquery: 'Compare bytes-based versus capacity pricing, slot needs, and Google Cloud fit', redshift: 'Compare AWS integration, managed/provisioned operations, and query workload fit' },
          ]}
        />

        <SubTitle>Redshift distribution and sort design — guided by workload evidence</SubTitle>

        <SubSubTitle>Matching distribution keys so joins don't move data across the network</SubSubTitle>
        <CodeBox label="Distribution styles and a join-key hypothesis">{`-- DISTRIBUTION STYLES:
-- AUTO: Redshift's default when no distribution style is specified; the
--       service can choose and change a style based on table characteristics.
-- EVEN: distributes rows across slices without using a key value.
-- KEY:  distributes rows using a column's values; matching values can be
--       co-located when the participating tables have compatible design.
-- ALL:  copies a table to each node, increasing storage and write/load work.

-- Choosing KEY is a workload hypothesis, not a rule that every joined pair
-- must share a key. Evaluate join frequency, table sizes, distribution skew,
-- filters, and the redistribution shown by representative query plans.

-- Illustrative design for tables frequently joined on order_id:
CREATE TABLE silver.orders (
    order_id    BIGINT      NOT NULL,
    customer_id BIGINT,
    order_date  DATE,
    amount      DECIMAL(10,2)
) DISTKEY(order_id) SORTKEY(order_date);
-- Consider order_id only if the join workload and value distribution support it.
-- A sort key can help supported range/filter workloads; verify the plan and scan.

CREATE TABLE silver.order_items (
    order_id    BIGINT,
    product_id  BIGINT,
    quantity    INTEGER
) DISTKEY(order_id);  -- compatible keys can avoid redistribution for this join

-- If distribution is not compatible for a join, the plan can show data
-- redistribution or broadcast. The cost depends on input sizes, network work,
-- skew, and other operators; no fixed slowdown multiplier applies.`}</CodeBox>

        <SubSubTitle>Reading distribution, choosing sort design, and understanding maintenance</SubSubTitle>
        <CodeBox label="Plan signals, sort design, and automated maintenance">{`-- DISTRIBUTION SIGNALS IN REDSHIFT EXPLAIN:
-- DS_DIST_NONE: the join does not require redistribution of those inputs.
-- DS_BCAST_INNER: an inner input is broadcast to nodes.
-- DS_DIST_BOTH: both inputs are redistributed.
-- These are plan clues, not a universal ranking. Check input rows/bytes,
-- skew, filters, and runtime evidence before changing table design.

-- SORT DESIGN:
-- SORTKEY AUTO lets Redshift's automatic table optimization choose where
-- supported. An explicit compound key is order-sensitive; its leading
-- columns matter for common filter patterns. Interleaved keys have different
-- trade-offs and should be selected only after checking current AWS guidance.
-- Match the sort design to observed queries, data changes, and maintenance.

-- ANALYZE:
-- Automatic analyze is enabled by default and updates statistics in the
-- background; COPY into an empty table also analyzes it. Check table stats
-- and the workload before running an explicit ANALYZE after a large change.

-- VACUUM:
-- Redshift automatically sorts data and runs VACUUM DELETE in the background.
-- Manual VACUUM can still be appropriate when automatic maintenance has not
-- met the workload's needs; inspect maintenance status and query evidence.
-- Both commands have workload/locking/performance considerations.
ANALYZE silver.orders;   -- example only when an explicit stats refresh is warranted
VACUUM silver.orders;    -- example only when measured maintenance is needed`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — Reading Query Plans ────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Query Plans" />
        <SectionTitle>Reading Query Plans — Finding the Bottleneck</SectionTitle>

        <Para>
          A query plan or profile exposes parts of an engine's chosen execution
          strategy; it is evidence to interpret, not a guarantee that one
          operator name identifies the root cause. Snowflake Query Profile,
          PostgreSQL EXPLAIN, and Redshift EXPLAIN have different outputs.
          Compare estimates with runtime evidence where the engine exposes it,
          and check queueing, input volume, skew, cache behavior, and spills
          before changing the physical design.
        </Para>

        <SubTitle>Snowflake query profile — what to look for</SubTitle>

        <SubSubTitle>The operators you'll see, and the metrics attached to each</SubSubTitle>
        <CodeBox label="Snowflake Query Profile — inspect the actual execution">{`SNOWFLAKE QUERY PROFILE:
  Snowsight shows the executed query's operator graph and available runtime
  statistics. The exact details vary with the statement and service version.

AREAS TO INSPECT:
  Table scan:      bytes and partitions scanned; cache information where shown
  Filter:          rows entering/leaving the operator and predicate behavior
  Join:            input sizes, join type, skew, and any redistribution/spill
  Aggregate/sort:  rows, memory/spill evidence, and operator time
  Queueing:        time waiting for resources, distinct from execution time

Use the Account Usage QUERY_HISTORY view for documented fields such as
TOTAL_ELAPSED_TIME, QUEUED_OVERLOAD_TIME, BYTES_SCANNED, PARTITIONS_SCANNED,
PARTITIONS_TOTAL, and local/remote bytes spilled. Check the field definitions,
view latency, retention, and role privileges before using it operationally.`}</CodeBox>

        <SubSubTitle>Five bottleneck patterns, the evidence, and possible fixes</SubSubTitle>
        <CodeBox label="Bottleneck hypotheses, evidence, and possible fixes">{`1. A scan reads many partitions or bytes:
   Evidence: compare the profile's partitions/bytes scanned with the table,
             predicate selectivity, and a comparable prior run.
   Possible causes: weak locality, broad predicate, wide projection, or an
                    expression the optimizer could not use effectively.
   Next step: test projection, filter bounds, data layout, or clustering;
              do not add a key from a partition percentage alone.

2. A join or aggregate spills:
   Evidence: inspect local/remote spill, input rows/bytes, join keys, skew,
             and which operator spills.
   Possible causes: large or duplicated inputs, skew, join shape, resource
                    pressure, or an unsuitable plan.
   Next step: verify grain/cardinality and filter placement; benchmark a
              size change only after checking the shape of the work.

3. Slow Aggregate:
   Evidence: high operator time, large group cardinality, or substantial
             repartitioning/input rows.
   Possible next step: reduce unnecessary input, validate grouping grain, or
                       consider a maintained aggregate when reuse justifies it.

4. Queueing dominates elapsed time:
   Evidence: separate queued time from execution time and inspect concurrent
             workloads and warehouse/slot/cluster capacity.
   Possible next step: workload isolation, reservations, or concurrency
                       scaling, depending on the provider and measured cause.

5. A window or sort is expensive:
   Evidence: inspect its input row count, partition/order keys, spill, and
             whether the requested output requires the operation.
   Possible next step: validate the result grain and order, then reduce
                       unnecessary rows or benchmark an appropriate design.`}</CodeBox>
        <Output>{`No single list of operator names diagnoses every warehouse. Tie the suspected
cause to a measured symptom, choose one change, and rerun the same workload
with the same data and comparable concurrency.`}</Output>

        <SubTitle>EXPLAIN in PostgreSQL — reading row estimates and scan types</SubTitle>

        <SubSubTitle>A Hash Join query and an illustrative EXPLAIN ANALYZE plan</SubSubTitle>
        <CodeBox label="Illustrative PostgreSQL EXPLAIN ANALYZE query">{`EXPLAIN ANALYZE
SELECT o.order_id, c.name, o.amount
FROM silver.orders o
JOIN silver.customers c ON o.customer_id = c.customer_id
WHERE o.order_date = '2026-03-17';`}</CodeBox>
        <Output>{`ILLUSTRATIVE OUTPUT — actual estimates, operators, and timings depend on the data,
statistics, PostgreSQL version, configuration, and machine:

Hash Join  (cost=12847.00..98432.00 rows=48234 width=28)
            (actual time=124ms..892ms rows=48109 loops=1)
  Hash Cond: (o.customer_id = c.customer_id)
  ->  Index Scan using idx_orders_date on orders o
        (cost=0.44..48291.00 rows=48234 width=20)
        (actual time=0.04ms..124ms rows=48234 loops=1)
      Index Cond: (order_date = '2026-03-17'::date)
  ->  Hash  (cost=7823.00..7823.00 rows=812345 width=16)
        (actual time=98ms..98ms rows=812345 loops=1)
        ->  Seq Scan on customers c
              (cost=0.00..7823.00 rows=812345 width=16)
              (actual time=0.03ms..54ms rows=812345 loops=1)
Planning Time: 1.2 ms
Execution Time: 897 ms`}</Output>

        <SubSubTitle>What each line means, and the red flags to scan for</SubSubTitle>
        <CodeBox label="Reading PostgreSQL estimates and runtime evidence">{`WHAT TO READ:
Index Scan: the plan chose an index path for this predicate. It is not
  automatically faster; random heap access and selectivity affect the choice.
Seq Scan: reads table pages sequentially. It can be appropriate for a large
  fraction of a table, small tables, or a plan where sequential I/O is cheaper.
Hash Join: one input is used to build a hash table and the other probes it;
  check input sizes, memory, join cardinality, and actual rows.
Estimated versus actual rows: large differences can point to skew, stale or
  insufficient statistics, correlated predicates, or estimation limits.
EXPLAIN ANALYZE: executes the statement and reports measured plan details;
  use care with statements that have side effects and understand measurement
  overhead. A plain EXPLAIN shows a proposed plan, not observed runtime.

INVESTIGATION CLUES, NOT AUTOMATIC FIXES:
• A sequential scan is not proof that an index is missing or needed.
• An index scan is not proof the plan is optimal.
• A row-estimate mismatch is a prompt to inspect statistics and data shape;
  ANALYZE may help, but does not repair every estimation problem.
• Sorts and nested loops can be correct for some input sizes and semantics.`}</CodeBox>

        <TryThis>
          Take a slow recurring query and use the provider's appropriate evidence:
          Snowflake Query Profile and Query History; PostgreSQL EXPLAIN (ANALYZE
          only when executing the statement is safe); or Redshift EXPLAIN plus
          its query-monitoring/history tools. Separate queueing from execution,
          identify the dominant scan/join/spill, and state one measurable
          hypothesis before changing anything.
        </TryThis>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Warehouse Internals</SectionTitle>

        {[
          {
            wrong: '"Columnar storage is just better than row storage, full stop"',
            right: 'Columnar storage is often efficient for scans that read a subset of columns across many records. Row-oriented storage often suits point reads or transactional changes, but the best layout depends on the access pattern, indexes, page layout, and engine. Neither layout wins for every operation.',
          },
          {
            wrong: '"If a query is slow, the fix is always to size up the warehouse"',
            right: 'A larger warehouse can help some compute- or memory-constrained queries, but spill can also come from skew or query shape. If scan work dominates, additional compute may not reduce the unnecessary input. Use the profile to distinguish scan, queue, join, and spill work; test the least costly change and measure it.',
          },
          {
            wrong: '"A fast dashboard response proves Snowflake returned current persisted results"',
            right: 'Part 04 distinguishes Snowflake persisted-result eligibility from warehouse data caching and BI-tool caching. A changed referenced table prevents persisted-result reuse under the documented conditions, but a BI cache, a query against the wrong relation, or an incomplete publication can still show stale data. Check each boundary rather than blaming Snowflake result reuse by default.',
          },
          {
            wrong: '"CLUSTER BY is an index that guarantees fewer partitions are scanned"',
            right: 'A Snowflake clustering key can improve co-location and pruning for some large-table workloads, but it is not an index and does not force a scan ratio. Reorganization is conditional and incurs service usage. Consider the query pattern, data order, maintenance and storage effects, and measured before/after profiles; no table-size or cardinality rule replaces that analysis.',
          },
          {
            wrong: '"Snowflake, BigQuery, and Redshift are interchangeable — it\'s all just SQL"',
            right: 'Part 06 compares different compute, storage, and management models. Redshift distribution choices affect data movement in some plans, while Snowflake uses a different storage/pruning model. A DS_DIST_BOTH plan is a clue to inspect inputs, skew, and workload cost; it is not by itself proof of a particular design error or runtime.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 08 — Real World ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 08 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Investigating Warehouse Spend With Measured Workload Evidence</SectionTitle>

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
            Illustrative case — FreshCart · warehouse compute usage increased
          </div>

          <Para>
            This is a synthetic teaching scenario, not a report about a real
            company or a promised savings result. Suppose a team's measured
            warehouse compute usage increased over several reporting periods.
            The goal is to locate the source, form testable hypotheses, and
            compare a controlled before/after workload. Warehouse credits are
            not the same thing as the account's final invoice.
          </Para>

          <CodeBox label="Snowflake cost investigation and workload optimization">{`-- STEP 1: Compare metered usage by warehouse for a fixed period
SELECT warehouse_name,
       SUM(credits_used_compute)                           AS compute_credits,
       SUM(credits_used_cloud_services)                    AS cloud_services_credits,
       SUM(credits_used)                                   AS total_metered_credits,
       SUM(credits_attributed_compute_queries)             AS query_attributed_credits
FROM snowflake.account_usage.warehouse_metering_history
WHERE start_time >= DATEADD('month', -3, CURRENT_DATE)
GROUP BY 1
ORDER BY compute_credits DESC;

-- Illustrative metering results (credits, not dollars or invoice totals):
-- COMPUTE_WH       4,890 compute credits
-- DBT_PIPELINE_WH    420 compute credits
-- ML_WH               80 compute credits
-- Warehouse metering has documented latency and cloud-services adjustments.
-- Reconcile billed usage with the appropriate account-level billing view.

-- COMPUTE_WH is the first investigation target, not automatically the cause.

-- STEP 2: Find query and queue symptoms on COMPUTE_WH
SELECT query_id,
       start_time,
       total_elapsed_time / 1000 / 60           AS duration_min,
       queued_overload_time / 1000               AS queued_overload_seconds,
       bytes_scanned / 1024 / 1024 / 1024       AS scanned_gib,
       partitions_scanned,
       partitions_total,
       bytes_spilled_to_local_storage / 1024 / 1024 / 1024  AS local_spill_gib,
       bytes_spilled_to_remote_storage / 1024 / 1024 / 1024 AS remote_spill_gib
FROM snowflake.account_usage.query_history
WHERE warehouse_name = 'COMPUTE_WH'
  AND start_time >= DATEADD('month', -1, CURRENT_DATE)
ORDER BY total_elapsed_time DESC
LIMIT 20;

-- Runtime and scan fields diagnose work; QUERY_HISTORY does not assign the
-- warehouse's total compute credits to each query by this ordering.
-- Compare the query sample with warehouse-level metering and workload logs.

-- STEP 3: Fix the top issues

-- Issue 1: dbt Gold model scans many partitions on a recurring customer filter
-- Confirm the profile, predicate, table growth, and query frequency first.
-- If the data and workload justify it, test clustering with an explicit
-- baseline and include automatic-clustering usage in the cost comparison.
ALTER TABLE silver.customers CLUSTER BY (tier, city);
-- In this synthetic example, a later representative run showed fewer scanned
-- partitions and lower elapsed time. This outcome is not guaranteed.

-- Issue 2: a dashboard executes more often than its data-freshness contract
-- Compare refresh cadence with publication time and user freshness needs.
-- Reduce redundant runs only if consumers still receive the required update.
-- Snowflake persisted-result reuse is conditional; inspect it separately
-- from any Metabase/Tableau or application-level cache.

-- Issue 3: analysts and dashboards share a warehouse with batch jobs
-- Check queue time, query patterns, warehouse sizes, and idle usage.
-- Test workload isolation and right-size against representative queries;
-- do not infer the correct size from row count or warehouse labels alone.
ALTER USER analyst_priya SET DEFAULT_WAREHOUSE = 'ANALYST_WH';

-- Issue 4: One warehouse for everything — separate workloads
-- Consider dedicated warehouses where isolation, queueing, and attribution
-- justify their additional operational and potential credit cost.
-- Choose sizes and multi-cluster policies by measurement.

-- STEP 4: Verify with comparable windows and workload
-- Illustrative aggregate compute usage: 5,390 credits before, 1,840 after.
-- Difference: (5,390 - 1,840) / 5,390 ≈ 65.9% for this synthetic example.
-- This is not a universal saving, a dollar amount, or the full account bill.
-- Re-check query correctness, freshness, queueing, latency, idle usage,
-- clustering/service usage, storage, and billed credits before claiming success.`}</CodeBox>

          <Para>
            The credit arithmetic is part of the synthetic exercise, not an
            independently verified customer outcome. A team should report
            the period, metering view, workloads, freshness and latency targets,
            and non-warehouse charges used in its comparison. Separate
            warehouses, clustering changes, and refresh schedules can help a
            particular workload, but each also has trade-offs. Keep a proposed
            change only when repeatable measurements show that its benefit
            justifies its ongoing compute, storage, and operational cost.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 09 — Interview Prep ─────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 09 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. Why is columnar storage faster than row storage for analytical queries?',
            a: `Row-oriented storage places fields from a record together; columnar formats group values by column within their storage units. For an analytical query that references only a few columns, a columnar engine can often avoid reading unrelated columns. That is a reduction in potential input work, not a universal latency multiplier.

For a simplified estimate, assume a table has 200 equal-width columns and 1.6 TB of uncompressed logical row payload. A query projecting three columns selects 3/200, or 1.5%, of that modeled payload: 24 GB. The arithmetic is useful only under those assumptions. Real I/O also depends on row/page or row-group boundaries, variable-width values, compression, metadata, filters, cache, and execution operators. In a row-oriented system, page reads and indexes affect the work; it is not accurate to describe every query as necessarily reading exactly every column of every row.

Column groups can also expose repeated or correlated values to dictionary, run-length, delta, bit-packing, and general-purpose compression. The format, codec, cardinality, ordering, and values determine the actual result. For a five-value status column, dictionary encoding can store identifiers and dictionary entries rather than repeat full strings, but page and dictionary overhead remain. Neither a fixed compression ratio nor an exact reduction follows from the columnar layout alone.

The practical advantage is workload-dependent: projections, predicate pushdown, and pruning can reduce different parts of the work, while data layout and compression affect bytes. Measure scan bytes, elapsed time, cache use, and billed units with the target engine. Column stores are commonly suited to broad analytical scans; row stores often suit point reads and transactional changes. Neither layout is universally faster for every operation.`,
          },
          {
            q: 'Q2. What is a Snowflake virtual warehouse and how should you decide what size to use?',
            a: `A Snowflake virtual warehouse supplies compute for supported queries and data operations. It is logically separate from Snowflake's managed database storage. Snowflake documents warehouse sizes and credit-consumption rates, but those rates do not expose a universal node count, cache capacity, dollar price, or query-to-size guarantee. Gen1 and Gen2 standard warehouses, cloud availability, and account pricing must be distinguished.

Start with a representative workload and inspect its query history/profile. Separate queue time from execution; inspect bytes and partitions scanned, operator work, cache contribution, and local/remote spill. Spill can indicate resource pressure, but skew, join or aggregate shape, and input volume also matter. If scans dominate, check projection, pruning, and the predicate before resizing. If one operator spills, test a larger size against the same input and concurrency, then compare correctness, latency, and credit usage.

Resizing a warehouse changes compute resources per cluster and may improve some queries; it does not guarantee a speedup or fix every plan. A multi-cluster warehouse can address some concurrency/queueing patterns, but it is not a way to make one query intrinsically faster and can use additional credits. Workload-specific warehouses may improve isolation and attribution, while adding operational complexity and potentially separate running/idle usage. Choose size, scaling, and suspension from measured service objectives and account costs, not from row counts or a universal Medium/Small/X-Small recipe.`,
          },
          {
            q: 'Q3. What is Snowflake\'s result cache and when does it help vs when does it hurt?',
            a: `Snowflake can persist a query result and reuse it rather than execute an eligible identical statement. Persisted results normally expire after 24 hours; reuse resets retention up to a maximum of 31 days after the original execution. Reuse depends on exact statement matching, unchanged eligible data/micro-partitions, applicable settings and privileges, retained results, and other documented conditions. Non-reusable functions and excluded objects can prevent a hit. Even when the conditions appear satisfied, reuse is not guaranteed; USE_CACHED_RESULT can disable it.

This is distinct from the warehouse data cache. That cache can make table reads faster for a running warehouse when needed data is available there; suspension drops it. Query History's PERCENTAGE_SCANNED_FROM_CACHE describes scanned table data from cache, not a universal persisted-result-hit flag. Inspect the appropriate Snowsight query details and current documentation rather than treating elapsed time or zero scanned bytes as conclusive by itself.

Persisted-result reuse should not be blamed for stale data when a referenced table has changed, because changed data affects eligibility. If a dashboard shows old values after a pipeline completes, verify that the pipeline published to the queried relation, that the consumer uses the expected version, and that the BI/application has not served its own cached response. Schedule refreshes according to the data-freshness contract and verify the publication boundary.

Different literal values make different statement text and should not be assumed to share a persisted result. Driver parameters and session configuration can affect eligibility. Test parameterized workloads and user/role access in the actual client; the warehouse data cache may still help with repeated table reads even when persisted-result reuse does not occur.`,
          },
          {
            q: 'Q4. What is a distribution key in Redshift and why does it matter for join performance?',
            a: `A Redshift distribution style controls how rows are distributed across compute. With KEY distribution, a selected column influences row placement; a compatible design on frequently joined tables can co-locate matching key values and avoid some movement. AUTO is the default when no distribution style is specified and can change the style as table characteristics change.

EXPLAIN clues include DS_DIST_NONE, DS_BCAST_INNER, and DS_DIST_BOTH. They show distribution work in the proposed plan, not a fixed runtime ranking. Inspect table/input sizes, skew, filters, join frequency, and observed execution. A key that is unique but poorly balanced can create skew; matching keys are not automatically right for every pair of tables.

DISTSTYLE ALL copies a table to each node and can avoid moving a small, relatively stable dimension for some joins, but multiplies storage and increases load/update work. AUTO or another style may be better. EVEN distributes without a selected key and can be reasonable when there is no useful distribution key, but it is not immune to workload costs.

Use the current automatic table optimization recommendations and query evidence before making an explicit design. On small or changing tables, the redistribution cost may be less than the cost of copying or maintaining data. Treat an explicit DISTKEY as a workload-specific trade-off, not a rule that all joins must use the same key.`,
          },
          {
            q: 'Q5. A Snowflake query that ran in 30 seconds last month now takes 8 minutes. No code changed. What would you check?',
            a: `A slower query with unchanged SQL can have several causes. I would compare the exact workload and inspect evidence before changing the table or warehouse.

First, verify the query ID, session, warehouse, query text, parameters, and input/table version. Check whether the dashboard or application changed its refresh, filters, or cache behavior. Compare equivalent executions rather than a result-reused run with a cold execution.

Second, separate queue/compilation time from execution time. Use Query History and Query Profile to inspect QUEUED_OVERLOAD_TIME, total elapsed time, scanned bytes/partitions, cache-scan percentage, and local/remote spill. View history has documented latency and retention, so account for when the measurements become available.

Third, check data growth and predicates. More input may increase work, but table growth alone does not prove why latency changed. Compare partition and byte metrics, filters, projections, and rows entering each operator.

Fourth, inspect data locality and clustering information if the filter workload depends on it. A backfill or changed ingestion pattern can increase overlap, but it does not necessarily make every partition span the whole history or eliminate pruning. Compare clustering diagnostics and before/after profiles; consider automatic clustering only if the expected performance benefit justifies its usage.

Fifth, check warehouse state and workload concurrency. Suspension drops the warehouse data cache; a cold run may differ from a warm one. Also inspect queueing, concurrent jobs, size/cluster changes, spills, and service events. A result-cache miss can change how much work is executed, but it should not be treated as stale persisted results after table changes. Finally, compare the output for correctness before accepting a performance change.`,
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
            q: 'Assuming a function-wrapped predicate either always prunes or always forces a full scan',
            a: 'The optimizer may or may not be able to use available metadata for a particular expression. Compare the query profile for the expression and an equivalent half-open range predicate, while checking time-zone and boundary semantics. Prefer the direct range when it expresses the intended filter clearly, but verify rather than claiming every function disables pruning.',
          },
          {
            q: 'Sizing a warehouse up whenever a query is slow, without checking why it\'s slow first',
            a: 'A larger warehouse can help some workloads but may add credits without fixing queueing, broad scans, skew, or an inefficient query shape. Separate queue and execution time, inspect scan/spill/operator metrics, and compare a controlled size change against the same workload before keeping it.',
          },
          {
            q: 'Treating a historical backfill as proof that pruning is either intact or completely broken',
            a: 'A backfill can change data locality and increase overlap between partition ranges, but the effect depends on load order, table state, filters, and existing clustering. Compare representative query profiles and clustering diagnostics before and after the load. Consider an ingestion or clustering change only when measured benefits justify maintenance usage.',
          },
          {
            q: 'Assuming every small Redshift dimension should use DISTSTYLE ALL',
            a: 'ALL can avoid some join movement by copying a table to each node, but it multiplies storage and can increase load/update work. The current default AUTO may choose a suitable style, and redistributing a small table can be cheaper than maintaining copies. Compare the plan, table size/change rate, skew, and workload before overriding AUTO.',
          },
          {
            q: 'Running VACUUM and ANALYZE after every Redshift load without checking automatic maintenance',
            a: 'Redshift automatically analyzes tables by default and automatically sorts data and runs VACUUM DELETE in the background. Automatic work may skip small changes or already-current statistics; use table/statistics and workload evidence to decide whether manual ANALYZE or VACUUM is needed. Do not assume either that all maintenance is manual or that automatic maintenance always meets a particular workload objective.',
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
        <SectionTitle>Warehouse Errors and Surprises — Evidence, Causes, and Fixes</SectionTitle>

        {[
          {
            error: `Snowflake query suddenly takes 45 minutes — query profile shows "Partitions scanned: 10,000 / 10,000" despite a WHERE clause on order_date`,
            cause: 'The profile shows many partitions scanned for a date-filtered query. A function-wrapped predicate is one hypothesis, but expression optimization, partition ranges, data locality, and other plan details determine whether metadata can help. The SQL expression alone does not prove that every partition must be read.',
            fix: 'Compare the original with a semantically equivalent half-open range, using the correct timestamp/time-zone boundaries: WHERE created_at >= <start> AND created_at < <next_start>. Inspect bytes and partitions scanned for both runs on the same data. If pruning remains weak, review clustering/data locality, predicate selectivity, and the actual table scan rather than assuming the rewrite alone will fix it.',
          },
          {
            error: `Snowflake bill doubled after a bulk historical backfill — queries that previously ran in 30 seconds now take 8 minutes`,
            cause: 'The backfill changed the table\'s data locality, and the measured query profile now shows more overlapping partition ranges and scan work for the recent-date predicate. An out-of-order load can contribute, but does not necessarily make every partition span the entire history or eliminate pruning.',
            fix: 'Compare the affected query profile and SYSTEM$CLUSTERING_INFORMATION with an earlier representative baseline. Check whether automatic clustering is configured and whether the table/account uses the current supported implementation. If a clustering key or different load strategy is justified by recurring workload measurements, test the change and include its usage, storage, and query-latency effects. Do not use a fixed depth threshold as an automatic command to recluster.',
          },
          {
            error: `Redshift query takes 45 minutes with DS_DIST_BOTH in EXPLAIN output — both tables being redistributed before the join`,
            cause: 'The plan indicates both inputs are redistributed for this join. Different distribution design is one possible cause; AUTO, skew, input size, join filters, and the selected plan can also affect movement. DS_DIST_BOTH is a useful diagnostic signal, not proof that one specific key is wrong or a fixed multiplier for runtime.',
            fix: 'Inspect the join inputs, key distribution/skew, table sizes, and query frequency. Compare an explicit compatible distribution design with AUTO or other options using representative EXPLAIN output and runtime monitoring. Account for redistribution/rebuild cost and automatic table optimization. Check automatic vacuum/analyze status; run manual maintenance only when the measured need and current AWS guidance support it.',
          },
          {
            error: `A dashboard shows yesterday's values after the warehouse pipeline reports success`,
            cause: 'Snowflake persisted-result reuse is conditional on unchanged eligible data, so a committed change to a referenced table should not be explained as stale Snowflake result reuse. More likely candidates include a pipeline that wrote to staging but did not publish the expected relation, a consumer querying another database/schema/version, a freshness watermark mismatch, a transaction/publication gap, or a separate BI/application cache.',
            fix: 'Trace the exact dashboard query and relation. Verify the source watermark, target table/view version, successful publication/commit, and the role/session used by the consumer. Compare a direct warehouse query with the dashboard result, then inspect and invalidate the BI/application cache if appropriate. Check USE_CACHED_RESULT only when diagnosing whether persisted-result reuse is enabled; disabling it is not a fix for an incorrectly published or consumer-cached dataset.',
          },
          {
            error: `A BigQuery on-demand query processes far more bytes than expected`,
            cause: 'Under on-demand pricing, bytes processed are a key billing input; selecting unnecessary columns or scanning more partitions than intended can increase them. Capacity-based pricing is a different model, and a fixed USD-per-TB figure is not portable across locations, pricing changes, and billing terms. A partitioned table can still process substantial data if the filter is broad or does not match the partitioning design.',
            fix: 'Check the dry-run estimate and completed job details for bytes processed, the selected columns, partition filters, and the job execution details. Replace unnecessary SELECT * with an explicit projection when appropriate. If the dataset contract requires partition predicates, consider require_partition_filter and test that expected queries still work. Compare the billed model, location, currency, and current price sheet before estimating cost; do not infer savings from column count alone.',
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

      <DEWorkshop title="Separate scan cost from queue and join cost"
        objective="Use query-profile evidence to choose between reducing scanned data, fixing a join and changing compute."
        prerequisites="Columnar formats, partitions and basic aggregate queries.">
        <p>A dashboard query is slow. Before buying larger compute, inspect elapsed time by phase. A query can spend most of its time waiting for resources, scanning irrelevant partitions, shuffling a skewed join or spilling intermediate data to storage. Each needs a different remedy. Use a non-production account or a workload whose cost is approved; do not create load on a production warehouse just to complete this exercise.</p>
        <WorkshopCode language="python" expectedOutput={"full_scan_GB=100.0\nprojected_GB=5.0\nprojected_and_pruned_GB=0.5"}>{`table_bytes = 100 * 10**9
total_columns, selected_columns = 40, 2
matching_partition_fraction = 0.1
projected = table_bytes * selected_columns / total_columns
pruned = projected * matching_partition_fraction
print(f"full_scan_GB={table_bytes / 10**9:.1f}")
print(f"projected_GB={projected / 10**9:.1f}")
print(f"projected_and_pruned_GB={pruned / 10**9:.1f}")`}</WorkshopCode>
        <p>This is an illustrative equal-column-width estimate, not a warehouse billing formula. Real compression, metadata, caching and selected-column widths differ. Verify scan bytes and partition statistics in the engine's profile. A projection reduces input work; it does not guarantee an equivalent reduction in elapsed time or cost.</p>
        <h3>Practice: separate the three causes</h3>
        <p>Choose one representative query and record its query ID, data version, warehouse size, concurrency, elapsed time, queued time, bytes/partitions scanned, local/remote spill, and output checksum or row count. Then compare a repeat run with persisted-result reuse disabled. What changed: queueing, warehouse data-cache contribution, scan work, spill, or correctness?</p>
        <WorkshopCode language="sql">{`-- In a test session, run this before the representative query:
ALTER SESSION SET USE_CACHED_RESULT = FALSE;

-- Then run the query under test as a separate statement and record its query ID.
-- ACCOUNT_USAGE has documented latency; allow the record to arrive.
SELECT query_id,
       start_time,
       total_elapsed_time,
       queued_overload_time,
       bytes_scanned,
       percentage_scanned_from_cache,
       partitions_scanned,
       partitions_total,
       bytes_spilled_to_local_storage,
       bytes_spilled_to_remote_storage
FROM snowflake.account_usage.query_history
WHERE query_id = '<captured-query-id>';`}</WorkshopCode>
        <p><code>PERCENTAGE_SCANNED_FROM_CACHE</code> describes scanned table data read from the warehouse cache; it is not a persisted-result-reuse flag. <code>QUEUED_OVERLOAD_TIME</code> measures one queue category, not every source of elapsed time. Interpret the fields with Snowsight Query Profile and the current schema documentation.</p>
        <h3>Practice: design a fair comparison</h3>
        <p>Run A returns quickly after a persisted-result reuse. Run B executes on a suspended/resumed warehouse with an empty data cache. Can those runs prove that one schema is faster? Design separate tests for result reuse, cold/warm warehouse data cache, queueing, and spill.</p>
        <WorkshopAnswer>
          <p>Keep data version, query text, warehouse configuration, session settings, and input/output semantics fixed. For a warehouse-cache test, set <code>USE_CACHED_RESULT = FALSE</code> for both runs, suspend/resume only when measuring a cold cache, and record <code>PERCENTAGE_SCANNED_FROM_CACHE</code> for the warm run. For persisted-result reuse, test separately with <code>USE_CACHED_RESULT = TRUE</code> and the documented eligibility conditions satisfied; do not infer a hit from elapsed time alone. A query-history view may be delayed, so allow for its documented latency.</p>
          <p>To diagnose queueing, compare an approved single-query baseline with a controlled, low-concurrency test in a non-production environment; capture queued time separately. To diagnose spill, use a representative query and inspect the operator plus local/remote spill, then test a size or query-shape change without changing both at once. Compare repeated runs and output correctness. Do not extrapolate the result to a different workload or assume that more cache percentage, a larger warehouse, or a cluster key must improve end-to-end latency.</p>
          <p>Assessment: state the measured bottleneck, one proposed change, the metric expected to move, the result-validation method, the resource limit for the experiment, and the ongoing cost/maintenance trade-off. A production recommendation needs representative concurrency and an approved cost budget.</p>
        </WorkshopAnswer>
        <p>Further implementation: <a href="/learn/snowflake/performance-tuning">Snowflake performance tuning</a> and <a href="/learn/gcp/bigquery">BigQuery</a>.</p>
      </DEWorkshop>

      <section style={{ marginTop: 40 }} aria-label="Official references">
        <SectionTag text="// Official References" />
        <SectionTitle>Primary Documentation for Platform-Specific Behavior</SectionTitle>
        <Para>
          Warehouse behavior and pricing change over time and differ by service,
          generation, region, edition, and account configuration. These official
          references support the provider-specific examples above; use the
          documentation and metering views for the deployment you actually run.
        </Para>
        <ul style={{ color: 'var(--muted)', lineHeight: 2, paddingLeft: 22 }}>
          <li><a href="https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions" target="_blank" rel="noreferrer">Snowflake: Micro-partitions and data clustering</a></li>
          <li><a href="https://docs.snowflake.com/en/user-guide/tables-clustering-keys" target="_blank" rel="noreferrer">Snowflake: Clustering keys and clustered tables</a></li>
          <li><a href="https://docs.snowflake.com/en/user-guide/tables-auto-reclustering" target="_blank" rel="noreferrer">Snowflake: Automatic Clustering</a></li>
          <li><a href="https://docs.snowflake.com/en/user-guide/querying-persisted-results" target="_blank" rel="noreferrer">Snowflake: Using persisted query results</a></li>
          <li><a href="https://docs.snowflake.com/en/user-guide/performance-query-warehouse-cache" target="_blank" rel="noreferrer">Snowflake: Optimizing the warehouse cache</a></li>
          <li><a href="https://docs.snowflake.com/en/user-guide/warehouses-overview" target="_blank" rel="noreferrer">Snowflake: Warehouse sizes and overview</a></li>
          <li><a href="https://docs.snowflake.com/en/user-guide/cost-understanding-compute" target="_blank" rel="noreferrer">Snowflake: Understanding compute cost and credits</a></li>
          <li><a href="https://docs.snowflake.com/en/sql-reference/account-usage/query_history" target="_blank" rel="noreferrer">Snowflake: ACCOUNT_USAGE QUERY_HISTORY fields</a></li>
          <li><a href="https://docs.snowflake.com/en/sql-reference/account-usage/warehouse_metering_history" target="_blank" rel="noreferrer">Snowflake: Warehouse metering and credit attribution</a></li>
          <li><a href="https://docs.snowflake.com/en/sql-reference/account-usage/metering_daily_history" target="_blank" rel="noreferrer">Snowflake: Daily metering and billed usage</a></li>
          <li><a href="https://cloud.google.com/bigquery/pricing" target="_blank" rel="noreferrer">Google Cloud: BigQuery pricing models</a></li>
          <li><a href="https://cloud.google.com/bigquery/docs/best-practices-costs" target="_blank" rel="noreferrer">Google Cloud: Estimate and control BigQuery costs</a></li>
          <li><a href="https://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html" target="_blank" rel="noreferrer">AWS: Redshift distribution styles</a></li>
          <li><a href="https://docs.aws.amazon.com/redshift/latest/dg/c_ato-enabling-disabling-monitoring.html" target="_blank" rel="noreferrer">AWS: Redshift automatic table optimization</a></li>
          <li><a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Analyzing_tables.html" target="_blank" rel="noreferrer">AWS: Redshift table statistics and automatic analyze</a></li>
          <li><a href="https://docs.aws.amazon.com/redshift/latest/dg/r_VACUUM_command.html" target="_blank" rel="noreferrer">AWS: Redshift VACUUM</a></li>
          <li><a href="https://docs.aws.amazon.com/redshift/latest/dg/r_EXPLAIN.html" target="_blank" rel="noreferrer">AWS: Redshift EXPLAIN</a></li>
          <li><a href="https://parquet.apache.org/docs/file-format/data-pages/encodings/" target="_blank" rel="noreferrer">Apache Parquet: Data-page encodings</a></li>
          <li><a href="https://www.postgresql.org/docs/current/using-explain.html" target="_blank" rel="noreferrer">PostgreSQL: Using EXPLAIN</a></li>
        </ul>
      </section>

      <KeyTakeaways items={[
        'Columnar projection can avoid reading unrelated columns for many analytical queries. A 3-of-200 column estimate is 1.5% of logical payload only under equal-width assumptions; it is not a promise about physical I/O, billed bytes, elapsed time, or cost. Verify the plan in the target engine.',
        'Columnar layout can help compression, but actual size depends on values, cardinality, ordering, page boundaries, encoding, codec, and format. Parquet defines multiple encodings; managed warehouses can use provider-controlled representations. Do not apply a universal compression ratio.',
        'Choose types that preserve domain meaning and support correct comparison and aggregation. Numeric values should use appropriate numeric types, timestamps should encode intended time-zone semantics, and identifiers may remain strings. A type does not guarantee a codec or compression ratio.',
        'Snowflake documents Cloud Services, Query Processing, and Database Storage as logical architecture layers. Its micro-partitions contain 50–500 MB of uncompressed data and are stored compressed. Do not infer a particular physical cloud vendor, file format, or billed dollar price.',
        'Snowflake can prune micro-partitions when supported predicates are incompatible with their recorded metadata ranges. A high partition-pruning percentage is not automatically the same as an equal bytes-saved or latency percentage; inspect bytes, operators, and output.',
        'A Snowflake clustering key is not an index and does not guarantee a scan ratio. Consider query frequency, locality, clustering diagnostics, and automatic-reclustering usage; test benefits against storage, maintenance, and ingestion trade-offs. No universal table-size or depth threshold decides for every workload.',
        'Persisted query results and warehouse data caching are different mechanisms. Persisted results normally expire after 24 hours, with reuse extending retention up to 31 days; eligibility depends on the exact statement, data, settings, privileges, and other documented conditions. Warehouse cache reuse is tied to a running warehouse and is dropped on suspension.',
        'Snowflake warehouse credits are usage units, not a universal dollar price. Gen1 standard-warehouse rates are a reference only; generations, region, cloud, contract, Cloud Services adjustments, serverless usage, and storage affect actual charges.',
        'BigQuery offers on-demand bytes-processed and capacity/slot-hour pricing. Reservations, slots, autoscaling, quotas, and location affect cost and concurrency; there is no unlimited-concurrency guarantee. Estimate bytes and inspect completed job details.',
        'Redshift AUTO is the default distribution style when none is specified, and it can change distribution based on table characteristics. Choose explicit KEY, EVEN, or ALL only after examining join patterns, skew, table changes, storage, and plan/runtime evidence.',
        'Redshift automatically analyzes statistics by default and automatically sorts data and runs VACUUM DELETE. Manual ANALYZE or VACUUM can still be appropriate when evidence and current AWS guidance support them; neither “always manual” nor “never manual” is correct.',
        'Use provider-specific plan tools: Snowflake Query Profile/History, PostgreSQL EXPLAIN or EXPLAIN ANALYZE, and Redshift EXPLAIN plus query monitoring. A sequential scan, index scan, spill, or redistribution is evidence to interpret, not an automatic verdict.',
        'In the workshop, separate persisted-result reuse, warehouse data-cache warmth, queueing, scan work, and spill. Control input, compute, concurrency, session settings, and result correctness; measure each mechanism separately before recommending a change.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 35 covers Lakehouse Architecture — why it emerged, how table formats like Delta Lake and Iceberg bring ACID guarantees to object storage, and how it combines the best of warehouses and data lakes.
        </p>
        <Link href="/learn/data-engineering/lakehouse-architecture" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 35 → Lakehouse Architecture — Why It Exists and How It Works
        </Link>
      </div>
    </LearnLayout>
  )
}
