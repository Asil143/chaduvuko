import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Working with Files at Scale — Data Engineering | Chaduvuko',
  description:
    'File organisation patterns, compression, partitioning strategies, the small file problem, format conversion pipelines, and everything a data engineer needs to manage files efficiently at petabyte scale.',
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

export default function FilesAtScaleModule() {
  return (
    <LearnLayout
      title="Working with Files at Scale"
      description="File organisation, compression, partitioning, the small file problem, and format conversion pipelines."
      section="Data Engineering — Lesson 19"
      readTime="65 min"
    >

      {/* ── Part 01 — Why Files at Scale Is Its Own Topic ────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Files Are Not Trivial at Scale" />
        <SectionTitle>Why Working with Files at Scale Is Its Own Engineering Discipline</SectionTitle>

        <Para>
          A single CSV file is trivial. A directory of 50 million Parquet files
          representing three years of event data is not. At scale, every file
          decision has compounding consequences: how files are named determines
          whether partition pruning works. How files are sized determines whether
          Spark jobs are fast or slow. How files are compressed determines storage
          cost. How they are organised determines whether analysts can find data
          without asking a data engineer.
        </Para>

        <Para>
          This lesson covers the file engineering that sits between &ldquo;I know
          Parquet exists&rdquo; and &ldquo;I can design a file layer that scales to petabytes
          and still serves fast queries.&rdquo; These decisions are made once and lived
          with for years — getting them right matters.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            Seven topics this lesson covers
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {[
              { num: '01', name: 'File naming conventions', desc: 'Naming patterns that make files discoverable, sortable, and debuggable.' },
              { num: '02', name: 'Partitioning strategies', desc: 'Hive-style partitioning, choosing partition keys, cardinality trade-offs.' },
              { num: '03', name: 'Compression codecs', desc: 'Snappy vs GZIP vs ZSTD vs LZ4 — when each wins.' },
              { num: '04', name: 'The small file problem', desc: 'Why millions of tiny files kill performance and how to fix it.' },
              { num: '05', name: 'File size optimisation', desc: 'Target sizes, compaction strategies, row group tuning.' },
              { num: '06', name: 'Format conversion pipelines', desc: 'CSV/JSON → Parquet pipelines that run reliably in production.' },
              { num: '07', name: 'File lifecycle management', desc: 'Retention policies, archiving, versioning, and cleanup automation.' },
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
          Before reading Part 02, list a file (CSV, log, export) from any project
          you&rsquo;ve touched. Does its name tell you when it was created, which system
          produced it, and whether it&rsquo;s safe to overwrite — without opening it? If
          not, you&rsquo;re about to see exactly what&rsquo;s missing.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — File Naming Conventions ────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — File Naming Conventions" />
        <SectionTitle>File Naming — The Foundation of a Usable Data Lake</SectionTitle>

        <Para>
          File naming in a data lake is not cosmetic. The names must encode enough
          information to identify the file without reading it, sort chronologically
          without special logic, and survive being listed in any filesystem tool
          without ambiguity. Poor naming conventions produce lakes where data
          engineers spend 20 minutes finding the right file for every query.
        </Para>

        <CodeBox label="File naming conventions — the patterns that actually work">{`# ── THE RULES ────────────────────────────────────────────────────────────────
# 1. Timestamps: always ISO 8601, always UTC, always in the name
# 2. Use underscores not spaces (spaces cause shell escaping nightmares)
# 3. Include enough context to identify without opening the file
# 4. Lexicographic sort order = chronological sort order (ISO dates achieve this)
# 5. Include a unique identifier to prevent overwrite collisions

# ── LANDING ZONE: preserve origin context ────────────────────────────────────
# Pattern: {source}_{entity}_{start_ts}_{end_ts}_{batch_id}.{ext}
stripe_payments_20260317T000000Z_20260317T235959Z_f8a3b2c4.json
shopify_orders_20260317T060000Z_20260317T120000Z_9e1d7c3f.csv
freshcart_deliveries_20260317T000000Z_20260317T235959Z_2b4a8d6e.parquet

# What each component gives you:
# stripe       → which source system (filter by prefix)
# payments     → which entity/table
# 20260317T... → ISO 8601 UTC timestamps (sort = chronological order)
# f8a3b2c4     → unique batch ID (trace back to pipeline run logs)

# ── BRONZE LAYER: add pipeline metadata ──────────────────────────────────────
# Pattern: {entity}/year={YYYY}/month={MM}/day={DD}/{entity}_{ts}_{id}.parquet
# (Hive-style partitioning — covered in Part 03)

s3://freshcart-lake/bronze/payments/year=2026/month=03/day=17/
  payments_20260317T000000Z_f8a3b2c4.parquet
  payments_20260317T060000Z_9e1d7c3f.parquet

# ── SILVER AND GOLD: clean entity-oriented names ─────────────────────────────
s3://freshcart-lake/silver/orders/date=2026-03-17/part-00001.parquet
s3://freshcart-lake/gold/daily_revenue/date=2026-03-17/part-00001.parquet`}</CodeBox>

        <SubSubTitle>What not to do</SubSubTitle>

        <CodeBox label="Naming mistakes that cause real pain later">{`# BAD: no timestamp — cannot determine when file was created
orders.csv

# BAD: ambiguous date format — is 03/17/26 March or day 3?
orders_03-17-26.csv

# BAD: spaces in filename — breaks shell commands without quoting
march 17 orders.csv

# BAD: no source or entity context
data_f8a3b2c4.parquet

# BAD: non-sortable timestamp — file 2_11_2026 sorts before 3_1_2026
orders_2_11_2026.csv   # Feb 11 sorts AFTER Mar 1? Depends on tool.

# BAD: mutable names — what does "latest" point to next week?
orders_latest.parquet
orders_final.parquet
orders_final_v2.parquet
orders_final_v2_ACTUALLY_FINAL.parquet   # this is not a joke`}</CodeBox>

        <SubSubTitle>Naming for operational visibility</SubSubTitle>

        <Para>
          Production pipelines write many files per day. Good names let you
          diagnose issues without opening a single one.
        </Para>

        <CodeBox label="Generating traceable filenames in Python">{`import uuid
from datetime import date

def make_output_filename(
    entity:    str,
    run_date:  date,
    run_id:    str,
    chunk_idx: int,
    fmt:       str = 'parquet',
) -> str:
    return f"{entity}_{run_date.strftime('%Y%m%d')}_run-{run_id[:8]}_{chunk_idx:04d}.{fmt}"

run_id = str(uuid.uuid4())
print(make_output_filename('orders', date(2026, 3, 17), run_id, 1))`}</CodeBox>

        <Output>{`orders_20260317_run-f8a3b2c4_0001.parquet

# if a run writes chunks 0001 and 0002 but not 0003, you know from the
# filenames alone that it stopped early — no log file needed to tell you that`}</Output>
      </section>

      <Divider />

      {/* ── Part 03 — Partitioning ────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Partitioning Strategies" />
        <SectionTitle>Partitioning — The Single Biggest Lever for Query Performance</SectionTitle>

        <Para>
          Partitioning is the practice of organising files into a directory
          hierarchy based on column values. When a query filters on a partition
          column, the query engine reads only the directories matching that filter
          and skips all others. A query for last week&rsquo;s orders on a dataset
          partitioned by date may read 7 directories out of 1,000 when the
          engine recognizes the filter and partition metadata is available.
          This is partition pruning; byte savings depend on partition sizes,
          data distribution and other optimizations.
        </Para>

        <SubSubTitle>Hive-style partitioning — the standard</SubSubTitle>

        <CodeBox label="Hive-style partitioning — directory structure">{`# Hive-style partitioning uses key=value directory names.
# Query engines (Spark, Athena, Presto, BigQuery external tables)
# can understand this structure when configured and registered appropriately.

s3://freshcart-lake/silver/orders/
  date=2026-03-15/
    part-00001.parquet    (rows where date = 2026-03-15)
    part-00002.parquet
  date=2026-03-16/
    part-00001.parquet    (rows where date = 2026-03-16)
  date=2026-03-17/
    part-00001.parquet    (rows where date = 2026-03-17)
    part-00002.parquet
    part-00003.parquet

# Multi-level partitioning (for finer granularity):
s3://freshcart-lake/silver/orders/
  year=2026/month=03/day=17/
    store=ST001/part-00001.parquet
    store=ST002/part-00001.parquet`}</CodeBox>

        <Output>{`-- Query: SELECT COUNT(*) FROM orders WHERE date = '2026-03-17'
-- Without partitioning, other file statistics may still reduce reads.
-- With date partitioning, matching partitions can be selected before reading.
-- 1 of 365 days is ~0.3% of partitions, not necessarily 0.3% of bytes.

-- Query: WHERE year=2026 AND month=03 AND store='ST001'
-- Reads: ONLY year=2026/month=03/*/store=ST001/ files`}</Output>

        <CodeBox label="Writing Hive-partitioned Parquet — PyArrow and PySpark">{`# PyArrow:
import pyarrow as pa
import pyarrow.parquet as pq

df['date'] = pd.to_datetime(df['created_at']).dt.date.astype(str)
table = pa.Table.from_pandas(df)
pq.write_to_dataset(
    table, root_path='s3://freshcart-lake/staging/orders/run-unique/',
    partition_cols=['date'],            # creates date=YYYY-MM-DD/ dirs
    filesystem=s3_filesystem, compression='snappy',
    existing_data_behavior='error',     # choose a new run prefix
)

# PySpark: use a separate new staging path; validate before publication.
df.write.mode('errorifexists').partitionBy('date').parquet('s3://freshcart-lake/staging/orders/run-unique/')`}</CodeBox>

        <SubSubTitle>Choosing the right partition key — the most important decision</SubSubTitle>

        <Para>
          A useful partition key often matches a common query filter. If analysts
          almost always filter by date, partition by date. If they filter by store,
          consider partitioning by store. Verify pruning in an actual query plan
          and measure file sizes and metadata costs before deciding.
        </Para>

        {[
          {
            scenario: 'Time-series data (orders, events, transactions)',
            bestKey: 'date (YYYY-MM-DD) — by far the most common filter in analytics',
            why: 'Date partitioning can reduce I/O when queries filter on date. Actual savings depend on distribution, engine and workload. Very fine timestamps may create too many tiny directories.',
            avoid: 'hour or minute — creates thousands of tiny partitions daily',
          },
          {
            scenario: 'Multi-tenant data (stores, merchants, accounts)',
            bestKey: 'store_id or a derived category column — if queries almost always filter by tenant',
            why: 'If every analyst query specifies a store or merchant, partitioning by store_id prunes all other tenants. Combine with date: PARTITION BY (date, store_id) for both dimensions.',
            avoid: 'customer_id — too high cardinality, creates millions of directories',
          },
          {
            scenario: 'Log data (application events, audit logs)',
            bestKey: 'date + hour for high-volume logs, date only for lower-volume',
            why: 'Log queries typically specify a time window. Date+hour allows fine-grained pruning for high-throughput logs (billions of rows/day). Date alone is fine for moderate volumes.',
            avoid: 'service_name or level — queries rarely filter by exactly one service',
          },
          {
            scenario: 'Slowly changing dimension tables (customers, products)',
            bestKey: 'No partitioning OR snapshot_date for SCD2 tables',
            why: 'For small tables, partition overhead can outweigh pruning benefits. SCD2 queries may filter by valid_from/valid_to; benchmark the actual access patterns.',
            avoid: 'Over-partitioning a small table without measuring its workload',
          },
        ].map((item, i) => (
          <div key={i} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 10, overflow: 'hidden', marginBottom: 12,
          }}>
            <div style={{ height: 3, background: 'var(--accent)', opacity: 0.6 }} />
            <div style={{ padding: '16px 20px' }}>
              <div style={{
                fontSize: 13, fontWeight: 800, color: 'var(--text)',
                fontFamily: 'var(--font-display)', marginBottom: 8,
              }}>{item.scenario}</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#00e676',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>Best partition key</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 6 }}>{item.bestKey}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.why}</div>
                </div>
                <div>
                  <div style={{
                    fontSize: 10, fontWeight: 700, color: '#ff4757',
                    fontFamily: 'var(--font-mono)', letterSpacing: '.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>Avoid</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.avoid}</div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <Callout type="warning">
          <strong>High-cardinality partition columns are a common mistake.</strong> Partitioning by
          customer_id for 10 million active customers can create millions of
          prefixes and small files. The impact depends on distribution, query
          patterns and the engine. Consider cardinality jointly with bytes per
          partition and catalog costs; no single threshold fits every workload.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 04 — Compression ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Compression Codecs" />
        <SectionTitle>Compression Codecs — Choosing the Right One for Each Situation</SectionTitle>

        <Para>
          Parquet and Avro support compressed and uncompressed data. The codec choice affects
          storage cost, read speed, write speed, and CPU usage during
          compression/decompression. There is no universal best choice —
          different workloads have different optimal codecs.
        </Para>

        <CompareTable
          headers={[
            { label: 'Codec' },
            { label: 'Compression ratio', color: '#00e676' },
            { label: 'Compress speed', color: '#7b61ff' },
            { label: 'Decompress speed', color: '#f97316' },
            { label: 'Splittable?', color: '#4285f4' },
            { label: 'Best for', color: '#facc15' },
          ]}
          keys={['codec', 'ratio', 'compress', 'decompress', 'splittable', 'best']}
          rows={[
            { codec: 'SNAPPY', ratio: '2–3× (illustrative)', compress: 'Often fast', decompress: 'Often fast', splittable: 'Format and reader dependent', best: 'Common Parquet option; benchmark against alternatives' },
            { codec: 'GZIP / DEFLATE', ratio: '4–6× (good)', compress: 'Slow', decompress: 'Moderate', splittable: 'No (as raw .gz file)', best: 'Archival storage, landing zone CSVs, when size matters more than speed' },
            { codec: 'ZSTD', ratio: 'Data dependent', compress: 'Tunable', decompress: 'Fast', splittable: 'Format dependent', best: 'Evaluate against Snappy for your data and readers' },
            { codec: 'LZ4', ratio: '1.5–2× (illustrative)', compress: 'Often fast', decompress: 'Often fast', splittable: 'Format and reader dependent', best: 'Evaluate for latency-sensitive workloads and reader support' },
            { codec: 'BROTLI', ratio: '5–7× (illustrative)', compress: 'Level dependent', decompress: 'Workload dependent', splittable: 'Format and reader dependent', best: 'Evaluate for archival workloads and reader support' },
            { codec: 'UNCOMPRESSED', ratio: '1× (none)', compress: 'N/A', decompress: 'N/A', splittable: 'Format dependent', best: 'Useful when CPU or compatibility outweighs storage cost' },
          ]}
        />
        <Para>Ratios and relative speeds above are illustrative, not guarantees; benchmark
          representative data, hardware, codec levels and reader compatibility.</Para>

        <SubSubTitle>Splittability — why it matters for Spark performance</SubSubTitle>

        <Para>
          A splittable format allows multiple Spark executors to read different
          parts of the same file in parallel. A non-splittable input file may
          require one task to read that file; other files and downstream stages
          can still run in parallel. Codec, container and reader all matter.
        </Para>

        <CodeBox label="The same 500 MB file, two codecs, two very different read times">{`# SPLITTABLE: Parquet with Snappy, ZSTD, or LZ4
# Readers can split work at row-group boundaries; actual task grouping varies.
s3://freshcart-lake/silver/orders/date=2026-03-17/part-00001.parquet

# NON-SPLITTABLE: plain .gz CSV
# A conventional gzip CSV is generally unsplittable for parallel reading;
# other files and downstream stages can still execute in parallel.
s3://freshcart-lake/landing/orders_20260317.csv.gz`}</CodeBox>

        <Output>{`500 MB Parquet + Snappy, 10 row groups, 10 executors:
→ illustrative read time: ~5 seconds (depends on data and cluster)

500 MB .csv.gz, same 10 executors:
→ illustrative read time: ~50 seconds (not a measured benchmark)`}</Output>

        <Para>
          Parquet row groups and Avro blocks can support parallel reads depending
          on the reader. A large raw <code>.gz</code> CSV may limit parallelism;
          choose formats using your workload and compatibility requirements.
        </Para>

        <SubSubTitle>Codec selection by use case</SubSubTitle>

        <CodeBox label="Codec decision guide — practical recommendations">{`# DATA LAKE — Parquet files (Bronze, Silver, Gold)
pq.write_table(table, path, compression='zstd')     # benchmark with your readers
pq.write_table(table, path, compression='snappy')   # safe default, widely supported

# Per-column compression (Parquet supports different codecs per column):
pq.write_table(table, path, compression={
    'order_id':   'zstd',    # numeric ID — compresses well with delta encoding
    'order_text': 'snappy',  # free text — fast decomp matters for queries
    'image_url':  'gzip',    # URL strings — ratio more important than speed
})

# KAFKA / STREAMING — evaluate LZ4 alongside the other supported codecs
# producer config: compression.type=lz4

# LANDING ZONE — accept whatever the vendor sends as-is, convert at Bronze
# ARCHIVAL (data > 2 years old) — GZIP for CSV, ZSTD level 19 for Parquet

# ZSTD compression level tuning:
pq.write_table(table, path, compression='zstd', compression_level=1)  # lower-level example
# compression_level=9  → high ratio, slower — for archival
# compression_level=19 → higher-level example; benchmark cost and compatibility`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 05 — The Small File Problem ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — The Small File Problem" />
        <SectionTitle>The Small File Problem — The Silent Performance Killer in Every Data Lake</SectionTitle>

        <Para>
          The small file problem is one of the most common and most impactful
          performance issues in data lakes. It occurs when a data lake accumulates
          millions of tiny files — each valid, each correct — but collectively
          making every operation slow: listing, querying, reading, and writing.
        </Para>

        <Para>
          The root cause is almost always streaming or micro-batch pipelines that
          write many small files over time, or highly partitioned tables where
          each partition gets very few rows per pipeline run.
        </Para>

        <SubSubTitle>What it looks like</SubSubTitle>

        <CodeBox label="Healthy vs unhealthy file layout for the same data">{`# HEALTHY: few large files per partition
s3://freshcart-lake/silver/orders/date=2026-03-17/
  part-00001.parquet  (480 MB)
  part-00002.parquet  (520 MB)
  part-00003.parquet  (495 MB)
# 3 files, ~500 MB each; task grouping depends on the engine and row groups.

# SMALL FILE PROBLEM: many tiny files per partition
s3://freshcart-lake/silver/orders/date=2026-03-17/
  part-00001.parquet  (5.2 MB)   ← written by 5-minute micro-batch 00:05
  part-00002.parquet  (5.1 MB)   ← written by 5-minute micro-batch 00:10
  ... (286 more files) ...
  part-00288.parquet  (5.2 MB)   ← written by 5-minute micro-batch 23:55
# 288 files, ~1.5 GB total: similar data size but many more file opens.`}</CodeBox>

        <Output>{`Illustrative costs to measure (not fixed timings):
S3 LIST pagination, object requests, Parquet footer reads and query planning.
Spark may combine small files into tasks; scheduling and I/O can overlap.

Scale of the problem: a pipeline writing every 5 minutes across 10 store
partitions produces 2,880 files/day → 1,051,200 files/year. Most systems
start struggling well before 1M files.`}</Output>

        <SubSubTitle>Solution 1 — compact existing small files</SubSubTitle>

        <CodeBox label="Compaction — writing a partition to a separate staging location">{`import math
from pyspark.sql import SparkSession

def compact_partition(spark: SparkSession, path: str, staging_path: str, date: str, target_file_size_mb: int = 512) -> None:
    """Write a candidate to a new location; validate before publishing."""
    if target_file_size_mb <= 0:
        raise ValueError("target_file_size_mb must be positive")
    source, staging = path.rstrip('/'), staging_path.rstrip('/')
    if source == staging or staging.startswith(source + '/') or source.startswith(staging + '/'):
        raise ValueError("source and staging locations must not overlap")
    partition_path = f"{source}/date={date}"
    df = spark.read.parquet(partition_path)
    row_count = df.count()

    # Illustrative estimate only; calibrate bytes per row using actual files.
    estimated_mb  = row_count / 10_000
    target_files  = max(1, math.ceil(estimated_mb / target_file_size_mb))

    df.repartition(target_files).write.mode('errorifexists').parquet(staging)
    print(f"Staged date={date}: {row_count:,} rows; target partitions={target_files}")
    # Reconcile rows, keys and schema before a coordinated publication.
    # Never overwrite the source being read; protect concurrent readers/writers.`}</CodeBox>

        <Output>{`Staged date=2026-03-17: 48,200,000 rows; target partitions=10
# The estimated target is not a guarantee of output file count or size.`}</Output>

        <SubSubTitle>Solution 2 — prevent small files at write time</SubSubTitle>

        <CodeBox label="Coalescing before write, and Delta Lake OPTIMIZE">{`# Coalesce the output DataFrame before writing:
def write_compact_parquet(df, output_path: str, partition_col: str = 'date') -> None:
    row_count    = df.count()
    target_mb    = 512
    rows_per_mb  = 10_000
    target_files = max(1, math.ceil(row_count / (target_mb * rows_per_mb)))

    # output_path must be a new staging location outside the source tree.
    df.repartition(target_files) \\
      .write.mode('errorifexists').partitionBy(partition_col).parquet(output_path)


# Delta Lake / Iceberg have built-in compaction — run on a schedule instead:
# OPTIMIZE silver.orders WHERE date = '2026-03-17';
from delta.tables import DeltaTable
delta_table = DeltaTable.forPath(spark, 's3://freshcart-lake/silver/orders')
delta_table.optimize().where("date = '2026-03-17'").executeCompaction()
# OPTIMIZE does not change table content, only file organisation —
# Only consider VACUUM after the approved retention and recovery window.`}</CodeBox>

        <SubSubTitle>Solution 3 — batch streaming writes into larger intervals</SubSubTitle>

        <CodeBox label="Structured Streaming — controlling output file size at the source">{`streamDf.writeStream \\
    .trigger(processingTime='1 hour') \\
    .option('maxRecordsPerFile', 500_000) \\
            .option('checkpointLocation', 's3://freshcart-lake/checkpoints/orders/') \\
    .partitionBy('date') \\
    .parquet('s3://freshcart-lake/silver/orders')

# processingTime='1 hour' batches an hour of data before writing:
# → Fewer triggers may reduce file count; actual count depends on partitions and volume.
# maxRecordsPerFile caps the maximum records per output file`}</CodeBox>

        <TryThis>
          Run <code>compact_partition</code>&rsquo;s math on paper for a partition with
          2,000 rows and <code>target_file_size_mb=512</code>. What does{' '}
          <code>target_files</code> come out to, and why does the{' '}
          <code>max(1, ...)</code> guard matter for a partition this small?
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 06 — File Size Optimisation ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — File Size Optimisation" />
        <SectionTitle>Target File Sizes — What the Numbers Actually Mean</SectionTitle>

        <Para>
          Every modern storage and compute guide says files should be &ldquo;128 MB to
          1 GB.&rdquo; Where does this range come from? Understanding the reasoning
          behind it lets you tune for your specific workload rather than applying
          a rule blindly.
        </Para>

        <CodeBox label="Why too small and too large both hurt">{`# TOO SMALL (< 32 MB): overhead dominates the actual read
#   S3 GET latency:        ~10ms
#   Parquet footer read:   ~5ms
#   Spark task scheduling: ~100ms
#   For a 1 KB file:   overhead (115ms) >> actual read time (<1ms)
#   For a 512 MB file: overhead (115ms) << actual read time (~500ms)
#   File metadata and listing work can grow; catalog granularity varies

# TOO LARGE (> 2 GB): single-executor bottleneck
#   Spark cannot split a single file across tasks by bytes, only by row group
#   A large file with many row groups may still be read by multiple tasks.
#   Parallelism depends on the engine, layout and available resources.
#   A failed write of 4 GB also wastes 4 GB of work; 512 MB wastes far less

# STARTING POINT: test sizes such as 256 MB – 1 GB compressed Parquet.
# Measure latency, memory, pruning and throughput for your workload.`}</CodeBox>

        <SubSubTitle>Calibrating your own target</SubSubTitle>

        <CodeBox label="Reading Parquet metadata to calibrate target_files calculations">{`import pyarrow.parquet as pq
import pyarrow.fs as fs

filesystem, path = fs.FileSystem.from_uri('s3://freshcart-lake/silver/orders/date=2026-03-17/part-00001.parquet')
metadata = pq.read_metadata(path, filesystem=filesystem)
file_size_mb   = filesystem.get_file_info(path).size / (1024 * 1024)
row_count      = metadata.num_rows
num_row_groups = metadata.num_row_groups

print(f"File size: {file_size_mb:.1f} MB")
print(f"Row count: {row_count:,}")
print(f"Row groups: {num_row_groups}")
if row_count:
    print(f"MB per million rows: {file_size_mb / row_count * 1_000_000:.1f}")
else:
    print("MB per million rows: unavailable for an empty file")`}</CodeBox>

        <Output>{`File size: 487.3 MB
Row count: 3,842,900
Row groups: 8
MB per million rows: 126.8
# use this last number to size target_files in the compaction functions above`}</Output>

        <Para>
          Row groups within a Parquet file also matter: smaller row groups give
          finer predicate pushdown (each row group carries its own min/max
          statistics) but more metadata overhead; larger row groups are the
          opposite trade.
        </Para>

        <CodeBox label="Tuning row group size">{`pq.write_table(
    table, path,
    row_group_size=500_000,   # 500k rows per row group
)`}</CodeBox>

        <SubSubTitle>Bloom filters — accelerating point lookups in Parquet</SubSubTitle>

        <Para>
          A bloom filter is a probabilistic structure that answers &ldquo;is value X
          definitely NOT in this row group?&rdquo; If yes, the row group is skipped
          for a supported point lookup — useful for
          high-cardinality columns when both writer and reader support them.
          Bloom filters may require metadata or filter reads; a skipped row group
          does not imply zero I/O overall.
        </Para>

        <CodeBox label="Bloom-filter compatibility and clustering">{`# Bloom filter options differ across writer versions and query engines.
# Check the installed PyArrow write_table signature and its official documentation.
# Verify that the reader uses the filters before depending on pruning.
#
# Clustering is a separate table-layout technique with engine-specific SQL.
# Configure it according to your platform's documentation, then benchmark.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — Format Conversion Pipelines ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Format Conversion Pipelines" />
        <SectionTitle>Format Conversion Pipelines — CSV/JSON to Parquet in Production</SectionTitle>

        <Para>
          The most common file operation in a data lake&rsquo;s Bronze layer is format
          conversion: raw CSV and JSON files from vendors and APIs become typed,
          compressed, partitioned Parquet files. This looks simple but has real
          edge cases — encoding, bad rows, schema mismatches — that a production
          pipeline has to handle explicitly.
        </Para>

        <SubSubTitle>Reading the source file defensively</SubSubTitle>

        <CodeBox label="csv_to_parquet.py — schema, encoding detection, chunked read">{`import logging
import chardet
import pandas as pd
import pyarrow as pa
from typing import Iterator

log = logging.getLogger('csv_to_parquet')

# Explicit schema — better than letting Parquet infer types from messy CSV
ORDERS_SCHEMA = pa.schema([
    pa.field('order_id',    pa.int64(),                  nullable=False),
    pa.field('store_id',    pa.string(),                  nullable=False),
    pa.field('customer_id', pa.int64(),                  nullable=True),
    pa.field('amount',      pa.decimal128(10, 2),        nullable=False),
    pa.field('status',      pa.string(),                  nullable=False),
    pa.field('created_at',  pa.timestamp('us', tz='UTC'), nullable=False),
    pa.field('ingested_at', pa.timestamp('us', tz='UTC'), nullable=False),
    pa.field('source_date', pa.string(),                  nullable=False),
])


def detect_encoding(filepath: str, sample_bytes: int = 100_000) -> str:
    """Detect file encoding from the first N bytes."""
    with open(filepath, 'rb') as f:
        raw = f.read(sample_bytes)
    result = chardet.detect(raw)
    encoding, confidence = result.get('encoding') or 'utf-8', result.get('confidence', 0)
    log.info(f'Detected encoding: {encoding} (confidence: {confidence:.0%})')
    if confidence <= 0.7:
        raise ValueError('Encoding confidence too low; specify the source encoding explicitly')
    return encoding


def read_csv_chunked(filepath: str, chunk_size: int = 200_000) -> Iterator[pd.DataFrame]:
    """Read CSV in chunks; fail rather than silently replace or skip input."""
    encoding = detect_encoding(filepath)
    try:
        for chunk in pd.read_csv(
            filepath, chunksize=chunk_size, encoding=encoding, encoding_errors='strict',
            dtype=str, na_values=['', 'NULL', 'null', 'N/A', 'n/a', 'NA', '-'],
            on_bad_lines='error',
        ):
            yield chunk
    except (OSError, UnicodeError, pd.errors.ParserError) as e:
        log.error('Failed to read CSV %s: %s', filepath, str(e))
        raise`}</CodeBox>

        <SubSubTitle>Casting and cleaning each chunk</SubSubTitle>

        <CodeBox label="csv_to_parquet.py — cast_chunk()">{`from datetime import date
from decimal import Decimal, InvalidOperation
import re

def parse_int64(value):
    if pd.isna(value):
        return None
    if not isinstance(value, str) or not re.fullmatch(r'[+-]?[0-9]+', value):
        raise ValueError('ID must be a whole-number string')
    number = int(value)
    if not -(2**63) <= number < 2**63:
        raise ValueError('ID is outside the int64 range')
    return number

def parse_amount(value):
    if pd.isna(value):
        raise ValueError('amount is required')
    try:
        amount = Decimal(value)
        if not amount.is_finite() or amount != amount.quantize(Decimal('0.01')):
            raise ValueError('amount must have at most two decimal places')
        return amount
    except InvalidOperation as exc:
        raise ValueError('invalid decimal amount') from exc

def cast_chunk(chunk: pd.DataFrame, source_date: date) -> pd.DataFrame:
    """Apply the source contract; reject the chunk on invalid required values."""
    df = chunk.copy()

    for col in ['order_id', 'customer_id']:
        df[col] = pd.array([parse_int64(value) for value in df[col]], dtype='Int64')

    df['amount'] = df['amount'].map(parse_amount)
    df['created_at'] = pd.to_datetime(df['created_at'], utc=True, errors='raise')

    df['ingested_at'] = pd.Timestamp.now(tz='UTC')
    df['source_date']  = source_date.isoformat()   # partition column

    required = ['order_id', 'store_id', 'amount', 'status', 'created_at']
    if df[required].isna().any().any():
        raise ValueError('required field is missing')
    if df['store_id'].str.strip().eq('').any() or df['status'].str.strip().eq('').any():
        raise ValueError('store_id and status must not be empty')

    return df`}</CodeBox>
        <Para>
          This contract expects ungrouped decimal amounts and treats naive
          timestamps as UTC. Confirm both assumptions with the source. It fails
          a bad chunk instead of silently dropping rows; production quarantine
          needs durable rejected-record storage and explicit incomplete-run reporting.
          IDs are parsed directly from strings into bounded integers: converting
          nullable large IDs through floating point can silently change their values.
        </Para>

        <SubSubTitle>Assembling the conversion pipeline</SubSubTitle>

        <CodeBox label="csv_to_parquet.py — convert_csv_to_parquet()">{`import pyarrow.parquet as pq
import pyarrow.fs as pafs
from pathlib import Path
from uuid import uuid4

def convert_csv_to_parquet(input_path: str, output_root: str, source_date: date, s3_bucket: str | None = None) -> dict:
    """Write chunks to a fresh staging prefix; publish only after validation."""
    run_id = uuid4().hex
    output_path = f"{s3_bucket}/bronze/orders/run-{run_id}" if s3_bucket else str(Path(output_root) / "orders" / f"run-{run_id}")
    filesystem = pafs.S3FileSystem(region='us-east-1') if s3_bucket else pafs.LocalFileSystem()
    if not s3_bucket:
        Path(output_path).mkdir(parents=True, exist_ok=False)
    stats = {'rows_written': 0, 'rows_rejected': 0, 'files_written': 0, 'staging_path': output_path}

    def count_file(_):
        stats['files_written'] += 1

    for chunk_idx, chunk in enumerate(read_csv_chunked(input_path)):
        cast = cast_chunk(chunk, source_date)
        table = pa.Table.from_pandas(cast, schema=ORDERS_SCHEMA, preserve_index=False, safe=True)
        pq.write_to_dataset(
            table, root_path=output_path, partition_cols=['source_date'],
            filesystem=filesystem, compression='zstd', row_group_size=500_000,
            basename_template=f"chunk-{chunk_idx}-{{i}}.parquet",
            file_visitor=count_file, use_threads=False,
            existing_data_behavior='overwrite_or_ignore',
        )
        stats['rows_written'] += len(cast)

    log.info("Staged %d rows in %d files at %s", stats['rows_written'], stats['files_written'], output_path)
    return stats`}</CodeBox>

        <Output>{`INFO Detected encoding: utf-8 (confidence: 99%)
INFO Staged 199988 rows in 1 files at .../orders/run-...
# Illustrative output; file count depends on input chunks and partitions.`}</Output>
        <Para>
          Each run writes a unique staging prefix. Validate row counts, schema and
          file inventory before publishing via a catalog or table-format transaction.
          A failure can leave partial staged files; do not expose them as complete.
          Clean abandoned runs only under an approved retention policy. This example
          does not automatically publish or deduplicate repeated input runs.
        </Para>
        <SubSubTitle>Production checks before publishing a converted batch</SubSubTitle>
        <Para>
          First, record the input object identity or immutable version, the run ID,
          source date, schema version and expected row count when the provider
          supplies one. A mutable path by itself cannot establish which bytes were
          processed. Compare the observed input count with staged output and any
          separately quarantined records. If the source count includes a header,
          deleted rows or filtered records, document those differences instead of
          forcing the numbers to agree.
        </Para>
        <Para>
          Second, test empty inputs, malformed quoting, unexpected encodings,
          missing required fields, duplicate IDs, decimal precision and timestamps
          around midnight. Confirm the currency and timezone contract with the
          producer; a value such as 1,234.50 is not interchangeable with 1.234,50.
          Invalid records must fail the run or be written to a durable, access-controlled
          quarantine with counts and a remediation process. Do not silently replace
          characters or infer monetary units from their appearance.
        </Para>
        <Para>
          Finally, read the staged Parquet files back with the intended consumer
          and compare schema, keys, counts and representative totals. Publish using
          a catalog or table format that provides the required atomicity; an object
          storage prefix rename is not a general transaction. Record the published
          dataset version, monitor downstream readers and retain the prior version
          for the approved recovery period. If a job fails after writing a chunk,
          its staging prefix is incomplete, not a successful partial result.
        </Para>

        <SubSubTitle>JSON-to-Parquet with nested-structure flattening</SubSubTitle>

        <CodeBox label="json_to_parquet.py — flattening nested vendor JSON">{`import json
from decimal import Decimal
from typing import Iterator

def read_ndjson(filepath: str) -> Iterator[dict]:
    """Stream records from an NDJSON file one at a time."""
    with open(filepath, encoding='utf-8') as f:
        for line_num, line in enumerate(f, start=1):
            line = line.strip()
            if not line:
                continue
            try:
                yield json.loads(line, parse_float=Decimal)
            except json.JSONDecodeError as e:
                raise ValueError(f'Invalid JSON on line {line_num}') from e


def flatten_order(raw: dict) -> dict:
    """Flatten nested order JSON to a flat dict for Parquet storage."""
    return {
        'order_id':        raw.get('order_id') or raw.get('id'),
        'customer_id':     raw.get('customer', {}).get('id'),
        'customer_city':   raw.get('customer', {}).get('address', {}).get('city'),
        'restaurant_id':   raw.get('restaurant', {}).get('id'),
        'order_amount':    raw.get('payment', {}).get('amount'),
        'payment_method':  raw.get('payment', {}).get('method'),
        'item_count':      len(raw.get('items', [])),
        'status':          raw.get('status'),
        'created_at':      raw.get('created_at'),
        '_raw_items':      json.dumps(raw.get('items', []), default=str),  # reserialized, not original bytes
    }`}</CodeBox>

        <CodeBox label="json_to_parquet.py — streaming write with ParquetWriter">{`import pyarrow.parquet as pq

JSON_SCHEMA = pa.schema([
    ('order_id', pa.string()), ('customer_id', pa.string()), ('customer_city', pa.string()),
    ('restaurant_id', pa.string()), ('order_amount', pa.decimal128(10, 2)),
    ('payment_method', pa.string()), ('item_count', pa.int64()),
    ('status', pa.string()), ('created_at', pa.string()), ('_raw_items', pa.string()),
])

def json_to_parquet(input_path: str, output_path: str, batch_size: int = 100_000) -> int:
    """Write to a new local staging file using a fixed source schema."""
    if batch_size < 1:
        raise ValueError('batch_size must be positive')
    total, batch = 0, []
    with open(output_path, 'xb') as sink:
        with pq.ParquetWriter(sink, JSON_SCHEMA, compression='zstd') as writer:
            for record in read_ndjson(input_path):
                row = flatten_order(record)
                if row['order_amount'] is not None:
                    row['order_amount'] = parse_amount(str(row['order_amount']))
                batch.append(row)
                if len(batch) >= batch_size:
                    writer.write_table(pa.Table.from_pylist(batch, schema=JSON_SCHEMA))
                    total += len(batch)
                    batch = []
            if batch:
                writer.write_table(pa.Table.from_pylist(batch, schema=JSON_SCHEMA))
                total += len(batch)
    log.info("Staged %d rows at %s", total, output_path)
    return total`}</CodeBox>

        <Output>{`INFO Staged 199999 rows at /staging/orders-2026-03-17.parquet
# Invalid JSON raises an error with its line number instead of being skipped.`}</Output>
        <Para>
          This illustrative JSON schema expects string IDs and decimal amounts;
          configure types and flattening for the source contract. A failed write
          may leave a partial staging file: validate before publishing and remove
          abandoned staging files only through an approved cleanup process.
        </Para>
      </section>

      <Divider />

      {/* ── Part 08 — File Lifecycle Management ──────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — File Lifecycle Management" />
        <SectionTitle>File Lifecycle — Retention, Archival, and Cleanup</SectionTitle>

        <Para>
          A data lake without a lifecycle policy can retain unused files and incur
          ongoing storage charges. Costs and retrieval behavior depend on storage
          class, region, replication, requests, and the retention policy.
        </Para>

        <SubSubTitle>S3 lifecycle rules — automated tier transitions</SubSubTitle>

        <CodeBox label="Terraform — landing zone and Bronze lifecycle rules">{`resource "aws_s3_bucket_lifecycle_configuration" "freshcart_lake" {
  bucket = "freshcart-data-lake"

  # Illustrative rules are disabled until retention and recovery are approved.
  rule {
    id     = "landing-zone-cleanup"
    status = "Disabled"
    filter { prefix = "landing/" }
    transition {
      days          = 30
      storage_class = "STANDARD_IA"
    }
    expiration { days = 90 }
  }

  # Bronze — keep 1 year in Standard, then archive
  rule {
    id     = "bronze-archive"
    status = "Disabled"
    filter { prefix = "bronze/" }
    transition {
      days          = 90
      storage_class = "STANDARD_IA"
    }
    transition {
      days          = 365
      storage_class = "GLACIER_IR"
    }
  }

  # Silver is another rule in the same bucket lifecycle configuration.
  rule {
    id     = "silver-lifecycle"
    status = "Disabled"
    filter { prefix = "silver/" }
    transition {
      days          = 180
      storage_class = "STANDARD_IA"
    }
    transition {
      days          = 730
      storage_class = "GLACIER"
    }
  }
}`}</CodeBox>
        <Para>
          S3 has one lifecycle configuration per bucket containing multiple rules.
          These disabled examples are not a recommendation to expire or archive
          active datasets. Review minimum storage duration, transition costs,
          object-size rules, versioning, query access and recovery before enabling.
        </Para>

        <CompareTable
          headers={[{ label: 'Storage class' }, { label: 'Pricing', color: '#00e676' }, { label: 'Considerations', color: '#f97316' }, { label: 'Retrieval' }]}
          keys={['tier', 'cost', 'savings', 'retrieval']}
          rows={[
            { tier: 'S3 Standard', cost: 'See regional pricing', savings: 'Frequent access', retrieval: 'Immediate' },
            { tier: 'Standard-IA', cost: 'See regional pricing', savings: 'Retrieval and minimum-duration charges', retrieval: 'Immediate' },
            { tier: 'Glacier Instant', cost: 'See regional pricing', savings: 'Retrieval and minimum-duration charges', retrieval: 'Milliseconds' },
            { tier: 'Glacier Flexible', cost: 'See regional pricing', savings: 'Restore charges and duration', retrieval: 'Restore required; tier varies' },
            { tier: 'Glacier Deep Archive', cost: 'See regional pricing', savings: 'Restore charges and duration', retrieval: 'Restore required; tier varies' },
          ]}
        />

        <SubSubTitle>Delta Lake VACUUM — cleaning up old file versions</SubSubTitle>

        <Para>
          Delta Lake operations can create replacement files while older files
          remain available for retained snapshots. VACUUM removes eligible
          unreferenced files and can limit time travel or interrupt long-running
          readers if retention is too short.
        </Para>

        <CodeBox label="Reviewing VACUUM before deletion">{`-- Default retention is commonly 7 days; it may be too short for your workload.
-- First inspect candidates where SQL DRY RUN is supported by your Delta version:
VACUUM silver.orders RETAIN 168 HOURS DRY RUN;

-- Only after review and approval, use the platform's documented VACUUM command.
-- Choose retention for long-running readers, writers, recovery and time travel.
-- The Python DeltaTable.vacuum API does not provide a dry_run parameter.`}</CodeBox>

        <SubSubTitle>Auditing what you actually have</SubSubTitle>

        <CodeBox label="File inventory — auditing a data lake's health">{`def audit_s3_prefix(s3, bucket: str, prefix: str, max_objects: int = 10_000) -> dict:
    """Audit a bounded listing; fail instead of reporting a partial inventory."""
    if max_objects < 1:
        raise ValueError('max_objects must be positive')
    paginator = s3.get_paginator('list_objects_v2')
    count = total_mb = small_files = 0
    partitions = set()

    for page in paginator.paginate(Bucket=bucket, Prefix=prefix, PaginationConfig={'PageSize': 1000}):
        for obj in page.get('Contents', []):
            if count >= max_objects:
                raise RuntimeError('object limit exceeded; inventory is incomplete')
            size_mb = obj['Size'] / (1024 * 1024)
            count += 1
            total_mb += size_mb
            small_files += size_mb < 10
            partitions.add('/'.join(obj['Key'].split('/')[:-1]))

    if not count:
        raise ValueError('No objects found for the specified prefix')

    report = {
        'total_files': count, 'total_gb': round(total_mb / 1024, 2),
        'avg_mb': round(total_mb / count, 1),
        'small_files': small_files, 'small_pct': round(small_files / count * 100, 1),
        'partitions': len(partitions),
    }
    if small_files / count > 0.5:
        report['warning'] = 'More than 50% of objects are < 10 MiB — investigate'
    return report`}</CodeBox>

        <Para>
          Pass an explicitly configured S3 client only when authorized; use an
          offline mock for practice. The cap bounds processed objects and retained
          partition keys, and an excess fails instead of producing a misleading
          complete report. A page may contain up to 1,000 objects, and even a
          bounded listing can incur charges. Use an existing S3 Inventory report
          for larger audits. Object keys and directory markers are not necessarily
          data files; filter using your dataset contract before interpreting counts.
        </Para>
        <CodeBox label="Offline inventory fixture — no network access">{`class FixtureS3:
    def get_paginator(self, operation):
        assert operation == 'list_objects_v2'
        return self

    def paginate(self, **kwargs):
        yield {'Contents': [
            {'Key': 'date=2026-03-17/a.parquet', 'Size': 2 * 2**20},
            {'Key': 'date=2026-03-17/b.parquet', 'Size': 20 * 2**20},
        ]}

print(audit_s3_prefix(FixtureS3(), 'fixture', 'date=', max_objects=2))
# Try max_objects=1: the audit fails rather than reporting a partial result.`}</CodeBox>
        <Output>{`Fixture: 2 files, 22 MiB total, 50.0% under 10 MiB, 1 partition.

Illustrative inventory report (not a live listing):
48,234 data files, approximately 142.7 GiB total, average ~3.0 MiB.
45,891 files are under 10 MiB (~95.1%) across 1,095 partitions.
Investigate the query plan, file distribution and compaction trade-offs.
# The bounded helper's default limit would reject this larger inventory.`}</Output>
      </section>

      <Divider />

      {/* ── Part 09 — Misconceptions ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Part 09 — Misconceptions" />
        <SectionTitle>Five Misconceptions About Files at Scale</SectionTitle>

        {[
          {
            wrong: '"More partitions always means better query performance"',
            right: 'Partitioning has overhead — every partition is metadata the catalog and query planner must track. Part 03\'s customer_id example and Part 09\'s Real World investigation both show the same failure: partitioning too finely (by minute, or by a high-cardinality column) creates more small files and slower metadata operations than not partitioning that dimension at all.',
          },
          {
            wrong: '"ZSTD or Snappy — the codec choice barely matters once files are in Parquet"',
            right: 'Codec affects storage cost, write CPU and query speed. Ratios and throughput depend on data, settings and hardware; benchmark a representative workload rather than assuming fixed speedups.',
          },
          {
            wrong: '"The small file problem only matters at truly massive scale — millions of files"',
            right: 'Even hundreds of small files can add listing, opening, metadata and scheduling overhead. Actual costs vary with caching, task grouping, workload and engine, so measure before and after a coordinated compaction.',
          },
          {
            wrong: '"Compression and splittability are the same property"',
            right: 'Compression and splitting are different properties. A raw gzip CSV is generally unsplittable, while compatible readers can split Parquet by row group. The timing comparison is illustrative; actual parallelism and speed depend on the reader and workload.',
          },
          {
            wrong: '"An explicit Parquet schema is optional — type inference works fine"',
            right: 'Part 07\'s ORDERS_SCHEMA exists because inferred types from messy CSV input are exactly where production pipelines break: a column that\'s all integers in a sample file but gets one stray "N/A" in production infers as a string, and every downstream consumer expecting an int64 breaks. An explicit schema converts that into a clear, catchable cast error instead of a silent type mismatch three steps downstream.',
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

      {/* ── Part 10 — Real World ──────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 10 — Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Diagnosing a Slow Athena Query — and Fixing It with File Engineering</SectionTitle>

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
            Scenario — FreshCart · Analyst reports Athena query takes 18 minutes
          </div>

          <Para>
            An analyst runs a monthly revenue report every Monday morning. It used
            to take 90 seconds. This week it took 18 minutes. Nothing changed in
            the query. You investigate.
          </Para>

          <CodeBox label="Diagnosis — checking the execution details and the catalog">{`# Step 1: Athena console → query execution detail
# Data scanned: 4.2 TB across repeated table scans ← investigate the plan

# Step 2: inspect an already generated, access-controlled catalog inventory.
# Hypothetical inventory reports 156,420 partitions; daily-only layout ~1,095.

# Step 3: find the culprit partition key
$ aws glue get-partitions --database-name freshcart_silver --table-name events \\
    --max-items 5 --query 'Partitions[].StorageDescriptor.Location'
# s3://freshcart-lake/silver/events/date=2026-03-17/hour=20/minute=14/
# s3://freshcart-lake/silver/events/date=2026-03-17/hour=20/minute=15/
# → the pipeline was accidentally partitioning by MINUTE

# A separately generated inventory reports ~4.8M files, ~100 KB average.
# The bounded sample above is not a full count and may return a continuation token.`}</CodeBox>

          <CodeBox label="Fix — rewrite with date-only partitioning">{`from pyspark.sql import SparkSession
spark = SparkSession.builder.getOrCreate()

df = spark.read.parquet('s3://freshcart-lake/silver/events/')
df.write.mode('errorifexists').partitionBy('date').parquet('s3://freshcart-lake/silver/events_v2/')

# Create and verify events_v2 in the catalog before registering its partitions.
# Reconcile data and coordinate cutover; keep the original available for recovery.
spark.sql('MSCK REPAIR TABLE freshcart_silver.events_v2')`}</CodeBox>

          <Output>{`Before → After
Partitions:      156,420  →  1,095
Files:            ~4.8M   →  ~3,285
Avg file size:    ~100 KB →  ~130 MB
Query time:      18 min   →  94 sec   (11× improvement)
Data scanned:     4.2 TB  →  412 GB   (10× reduction)`}</Output>

          <Para>
            The root cause was a single line in the Spark write configuration that
            added <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>minute</code> as a
            partition column alongside <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>date</code>.
            In this hypothetical example, overly fine partitioning and many small
            files increased planning and scan overhead. The reported counts and
            timings illustrate possible outcomes, not guaranteed improvements.
          </Para>
        </div>
      </section>

      <Divider />

      {/* ── Part 11 — Interview Prep ──────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 11 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is the small file problem in a data lake and how do you solve it?',
            a: `The small file problem occurs when a data lake accumulates millions of tiny files — each correct in content, but collectively making every operation slow.

The performance impact has several dimensions. Listing can require multiple paginated S3 requests; many files can increase opens, footer reads, planning and task overhead. Spark may group files into tasks and operations can overlap. Glue and Hive commonly track partitions rather than one catalog entry per file. Measure the actual query plan, request count and latency.

The causes are usually streaming or micro-batch pipelines writing frequently, or high-cardinality partition columns that spread data across too many directories.

The solutions depend on whether you are preventing or fixing. Consider larger trigger intervals, appropriate repartitioning and partition design. For existing files, use a supported table-aware compaction operation or write to a separate staging location, reconcile and publish with reader and writer coordination. OPTIMIZE must be explicitly invoked or scheduled according to the platform; retention and cleanup are separate decisions.

Target file sizes such as 128 MB to 1 GB are starting points, not universal limits; measure pruning, resource usage and task behavior.`,
          },
          {
            q: 'Q2. What are the risks of partitioning a data lake table by a high-cardinality column like customer_id?',
            a: `Partitioning creates one directory per distinct value of the partition column. If customer_id has 10 million distinct values, partitioning by customer_id creates 10 million directories.

The first problem is that each directory would contain almost no data. If you have 100 million orders across 10 million customers, each customer directory would average 10 rows — one tiny file per customer. The small file problem at its most extreme: 10 million files, each a few kilobytes.

The second problem is metadata overhead. S3 lists objects and common prefixes in pages of up to 1,000 results, so a large inventory can require many requests; the exact count depends on the listing pattern. A catalog that registers every distinct partition may also become large. Query-planning costs depend on catalog configuration and pruning; measure them.

The third question is whether queries actually filter by customer_id. A customer lookup might benefit from pruning, while broad city or date reports might not. Measure actual filters, size per partition and catalog behavior; high cardinality is a warning, not an absolute prohibition.

The rule for choosing partition columns: they should have low-to-medium cardinality (date has 365 values per year, store_id might have 10–1,000 values, product_category might have 50–100 values), they should be the most common filter in analytical queries, and they should produce partitions large enough to avoid the small file problem (each partition should ideally have at least 100 MB of data).`,
          },
          {
            q: 'Q3. What is the difference between Snappy and GZIP compression for Parquet files, and when would you choose each?',
            a: `Snappy and GZIP are both compression codecs available for Parquet files but with fundamentally different trade-off profiles.

Snappy is often chosen for speed and broad support. Some tools use it by default. Parquet's row-group layout, not the codec alone, enables splitting by compatible readers. Ratios and throughput depend on the data, reader and hardware.

GZIP may produce smaller files at a higher CPU cost. Compare actual file sizes and end-to-end read and write performance before choosing.

The practical guideline: compare Snappy and ZSTD for frequently read data, and consider GZIP where storage is important. Verify consumer support and benchmark the actual dataset and codec levels; there is no universal best codec.

An individual gzip CSV is generally unsplittable, unlike Parquet with GZIP where compatible readers can split by row group. Other input files and downstream stages may still run in parallel.`,
          },
          {
            q: 'Q4. How does Hive-style partitioning improve query performance? What is partition pruning?',
            a: `Hive-style partitioning organises files into a directory hierarchy where the directory name encodes the partition column value — for example, date=2026-03-17 or store_id=ST001. The query engine reads the directory structure to understand the physical organisation of the data before executing any query.

Partition pruning is the query engine's ability to skip entire directories that cannot possibly contain rows matching the query's WHERE clause, based solely on the directory names. If a query says WHERE date = '2026-03-17', the engine reads the directory listing, finds only the date=2026-03-17 directory, and reads only the files within it — skipping all other date directories without opening any files.

For a three-year historical table with daily partitioning, a query for a single day can select 1 of 1,095 partitions; 30 days can select 30. Those fractions describe partitions, not necessarily bytes. Other pruning techniques can also reduce reads without directory partitioning.

For example, with 365 days and 30 stores there can be 10,950 date/store combinations. A filter selecting 30 days and 10 stores can select 300 of those combinations, about 2.7% of partitions. That is not necessarily 2.7% of bytes: partitions can differ in size, and other statistics can reduce reads even without directory partitioning.

Partition pruning depends on the engine recognizing a suitable partition predicate. A non-partition filter may not prune directories, but file or row-group statistics and other optimizations can still reduce reads. Validate actual pruning in the plan.`,
          },
          {
            q: 'Q5. You inherit a data lake where queries are slow. What are the first five things you would check?',
            a: `I would check these five things in this order, moving from the most impactful and quickest to diagnose to the more complex.

First, check partition pruning is working. Run EXPLAIN on a query that should benefit from partition filters. If the query plan shows "Partition filters: NONE" or the data scanned metric in Athena/BigQuery is far more than the partition size suggests, partition pruning is not firing. Causes: filter uses a function on the partition column (YEAR(date) instead of date =), or the table was not partitioned at all.

Second, count the files per partition. Run du -sh on each partition directory or use S3 inventory. If partitions have thousands of tiny files (average size under 10 MB), the small file problem is the bottleneck. Fix with Delta OPTIMIZE or a Spark compaction job.

Third, check formats using a bounded sample or an existing inventory. Columnar formats may reduce bytes read for suitable analytical queries, but improvements vary with workload and engine; benchmark before migration.

Fourth, compare codecs, reader support, storage cost and CPU. One raw GZIP CSV is generally unsplittable, but other files or downstream work may run in parallel. Benchmark compressed and uncompressed Parquet with the target reader.

Fifth, check for missing or stale statistics. Query optimisers use column statistics to plan execution. Run ANALYZE TABLE or the equivalent for your warehouse/engine to update statistics. Stale statistics cause the optimiser to choose wrong join strategies and ignore existing indexes or clustering.`,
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
            q: 'Naming an output file "latest" or "final" and overwriting it on every run',
            a: 'A mutable name loses all history — you cannot tell what "latest" pointed to yesterday, and a bad run silently destroys the last good file. Part 02\'s pattern (entity, ISO timestamp, run ID) makes every file immutable and traceable to the exact run that produced it.',
          },
          {
            q: 'Letting a new partition column slip in without checking its cardinality first',
            a: 'This lesson\'s Real World section exists because someone added minute alongside date in a Spark partitionBy call — a one-line change that turned 1,095 partitions into 1.5 million. Before adding any column to partitionBy, ask how many distinct values it has and whether queries actually filter on it.',
          },
          {
            q: 'Assuming a .gz file behaves like a Parquet file because "it\'s compressed either way"',
            a: 'Compression ratio and splittability are unrelated properties (see this lesson\'s Misconceptions). A gzip-compressed CSV cannot be split across Spark executors regardless of how well it compresses — only Parquet\'s row-group structure (or Avro\'s block structure) makes a file genuinely parallel to read.',
          },
          {
            q: 'Writing a format-conversion pipeline without an explicit target schema',
            a: 'Letting Parquet infer types from a CSV sample works until production sends one row that breaks the inferred type — a stray "N/A" in what looked like an all-integer column. Part 07\'s ORDERS_SCHEMA turns that into an explicit, catchable error at conversion time instead of a confusing type mismatch three steps downstream.',
          },
          {
            q: 'Setting up a data lake with no lifecycle policy at all',
            a: 'Retained objects can continue to incur storage charges, but the amount depends on storage class, region, replication, and applicable requests. Review lifecycle transitions and expiration against replay, legal, and recovery requirements; test lifecycle changes before applying them to production data.',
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
            error: `Athena query scanned 4.2 TB but table has only 400 GB of data — partition filter WHERE date = '2026-03-17' is not working`,
            cause: 'Partition pruning is not firing. The most common causes: the filter uses a function on the partition column (DATE_TRUNC or CAST), the table was created with a different partition column name than what the query uses, or the Glue catalog partitions were never registered (MSCK REPAIR TABLE was never run after writing new partitions). When partition pruning fails, Athena scans the entire table.',
            fix: 'Verify the exact partition column name: SHOW PARTITIONS table_name in Athena. Ensure the WHERE clause uses the column directly without functions: WHERE date = \'2026-03-17\' not WHERE CAST(date AS DATE) = \'2026-03-17\'. If partitions are missing from the catalog: run MSCK REPAIR TABLE freshcart_silver.orders to rediscover all partitions. For ongoing pipelines, add partition registration to the pipeline: AWS Glue addPartition API or ALTER TABLE ADD PARTITION.',
          },
          {
            error: `pyarrow.lib.ArrowInvalid: Could not convert 'N/A' with type str: tried to convert to int64 — when writing a DataFrame to Parquet with an explicit schema`,
            cause: 'The DataFrame contains the string "N/A" in a column that the explicit Parquet schema defines as int64. PyArrow\'s type conversion cannot convert the string "N/A" to an integer. This happens when the CSV reading step did not correctly identify "N/A" as a null value, leaving it as a string in a numeric column.',
            fix: 'Define null markers in the source contract before reading. Reject or explicitly quarantine invalid values instead of silently coercing them to null. For integer IDs, use the exact string-to-int64 parser in Part 07; nullable values must not force a lossy floating-point conversion. Check nullability before writing.',
          },
          {
            error: `Spark job reads 50,000 tasks for a 10 GB Parquet table — job takes 90 minutes instead of expected 5 minutes`,
            cause: 'Many small files can increase listing, metadata, opening and scheduling overhead. Spark may group multiple files into a task, and execution overlaps; inspect the plan and task metrics instead of assuming one task per file.',
            fix: 'Consider table-aware compaction or write a candidate to a separate staging location, reconcile it, and publish under a coordinated plan. Never overwrite the path currently being read. Measure Spark file grouping settings and test them against the actual workload before changing production configuration.',
          },
          {
            error: `S3 ListObjectsV2 returns an empty Contents list despite files existing — pipeline cannot find its own output files`,
            cause: 'The bucket, account, region, permissions or exact prefix may differ from the intended output. S3 provides strong read-after-write and list consistency; an arbitrary sleep is not a general fix.',
            fix: 'Verify the exact bucket, prefix, region and credentials; inspect pagination and the output of the write operation. Compare s3://bucket/prefix/ with s3://bucket/prefix carefully, and use an authorized listing or inventory to diagnose discrepancies.',
          },
          {
            error: `Delta Lake AnalysisException: The schema of your Delta table has changed — cannot write because column 'delivery_fee' in the data does not match the table schema`,
            cause: 'A new column appeared in the source data that was not in the Delta table\'s schema when it was created. Delta Lake enforces schema-on-write by default and rejects writes where the input DataFrame has columns the table does not. This is schema enforcement working correctly — but it requires explicit handling to add the new column.',
            fix: 'First compare the incoming schema with the approved data contract and verify the field name, type, nullability, and downstream impact. For a reviewed Delta Lake additive change, use mergeSchema or the platform-specific ALTER TABLE migration, then test readers and downstream models. mergeSchema is Delta-specific and should not be enabled as a blanket response to arbitrary upstream schema changes.',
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

      <DEWorkshop title="Calculate the small-file problem before choosing partitions"
        objective="Estimate file counts and select partitions from query patterns and data volume."
        prerequisites="Parquet row groups, compression, object storage and the difference between event time and ingestion time.">
        <p>A writer runs every five minutes and touches 40 regions. Even if each batch is small, one file per touched region creates a large metadata workload. Separately estimate bytes, partitions and objects: the same data volume can be fast in hundreds of files and slow in millions.</p>
        <WorkshopCode language="python" expectedOutput={"batches_per_day=288\nfiles_per_day=11520\nfiles_per_30_days=345600\navg_uncompressed_MiB_per_file=0.89"}>{`batches = 24 * 60 // 5
regions = 40
files = batches * regions
daily_bytes = 10 * 2**30
print(f"batches_per_day={batches}")
print(f"files_per_day={files}")
print(f"files_per_30_days={files * 30}")
print(f"avg_uncompressed_MiB_per_file={daily_bytes / files / 2**20:.2f}")`}</WorkshopCode>
        <p>The average is under 1 MiB before compression, so a high partition count is unlikely to help this workload. Consider daily partitioning plus clustering, larger write batches, or table-aware compaction. Target file sizes are measurement starting points; they depend on engine task scheduling, memory, compression and query selectivity.</p>
        <h3>Practice: preserve a consistent table during compaction</h3>
        <p>A reader is using yesterday's snapshot while compaction writes new files. Explain why deleting “old-looking” objects immediately can break the query and how you would choose a cleanup window.</p>
        <WorkshopAnswer>
          <p>The reader's snapshot may still reference those files. Use the table format's maintenance operations and retention rules, accounting for the longest active reads, replay and recovery needs. Do not manually remove files referenced by a valid table snapshot. Reconcile row counts and keyed contents before and after compaction; fewer files alone does not establish correctness.</p>
          <p>Assessment: show an actual query plan proving partition or row-group pruning, and compare scanned bytes and listing overhead before accepting a new layout.</p>
        </WorkshopAnswer>
        <h3>Practice: review a schema change</h3>
        <p>A producer adds a nullable delivery fee while an older reader expects the original columns. Identify what to test before writing the new field and how to recover if that reader fails.</p>
        <WorkshopAnswer>
          <p>Check the producer contract, the table format and each reader's handling of added or absent fields. Test old and new readers with historical and new files, compare row counts and null rates, and stage the change with a documented rollback and recovery window. Do not assume every format or reader treats an additive change as compatible.</p>
        </WorkshopAnswer>
        <p>References: <a href="https://parquet.apache.org/docs/file-format/">Parquet file layout</a>, <a href="https://arrow.apache.org/docs/python/generated/pyarrow.parquet.write_table.html">PyArrow writer options</a>, <a href="https://docs.delta.io/delta-utility/">Delta table maintenance</a>, <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html">S3 lifecycle rules</a> and <a href="/learn/data-engineering/lakehouse-architecture">table snapshot maintenance</a>.</p>
      </DEWorkshop>

      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Schema Evolution" />
        <SectionTitle>Change File and Table Schemas Deliberately</SectionTitle>
        <Para>
          A producer change can affect files already written, table metadata, readers, and
          downstream models. Compatibility rules depend on the serialization format and table
          format; do not assume that an additive change or an automatic merge is safe for every
          consumer.
        </Para>
        <CodeBox label="Add a nullable field, then validate the migration">{`-- Example table-format SQL; verify exact syntax for your platform.
ALTER TABLE silver.orders ADD COLUMNS (delivery_fee DECIMAL(6,2));

-- Roll out readers that tolerate a missing/null value.
-- Backfill in bounded, observable batches if required by the contract.
-- Validate null rate, type conversion, row counts, and downstream models.
-- Make the field required only after old writers and records are handled.`}</CodeBox>
        <CodeBox label="Delta schema evolution is explicit and format-specific">{`# Use only after validating the exact expected schema change.
df.write.format("delta") \\
  .option("mergeSchema", "true") \\
  .mode("append") \\
  .save(path)

# Do not enable automatic evolution for arbitrary untrusted source columns.
# Record the approved schema change and test readers before deployment.`}</CodeBox>
        <Para>
          For renames and incompatible type changes, prefer an expand-and-contract rollout:
          add a new field, dual-write or backfill, migrate readers, verify them, and remove the
          old field in a later release. Preserve schema versions and source metadata for the
          documented replay window, subject to deletion policy.
        </Para>
      </section>

      <KeyTakeaways items={[
        'File naming must encode source, entity, date (ISO 8601 UTC), and a unique run identifier. ISO 8601 dates (YYYYMMDD) sort lexicographically in chronological order. Include the pipeline run ID in filenames to trace any file back to the run that created it. Never use mutable names like "latest" or "final."',
        'Hive-style partitioning can enable pruning when metadata and predicates are supported. Partition counts do not directly determine bytes scanned; inspect actual query plans.',
        'Choose partition keys using query filters, data volume, cardinality and metadata overhead. High-cardinality keys may create many small files, but no universal cutoff applies.',
        'Compare ZSTD, Snappy, GZIP and uncompressed files using representative data, reader support, storage cost and CPU measurements.',
        'Compatible readers can parallelize Parquet at row-group boundaries; raw gzip CSV is generally unsplittable. Task scheduling depends on the engine and workload.',
        'Small files increase metadata and open costs. File-size targets are starting points, not guarantees; measure query performance and storage layout.',
        'Use table-aware compaction or write a separate staging dataset, validate and coordinate publication. Never overwrite a source path while reading it; preserve snapshots through the recovery window.',
        'Bloom filters can help compatible readers skip row groups for point lookups; verify writer options and reader support before relying on them.',
        'Review lifecycle rules and VACUUM against active readers, recovery, storage class and retention requirements. One S3 bucket lifecycle configuration can contain multiple rules.',
        'For a slow query, inspect the plan, scanned bytes, bounded inventory, file layout, format and statistics. Verify pruning and catalog registration using the platform documentation; measure rather than assuming a single cause or fixed performance gain.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 20 introduces the data pipeline — its anatomy from ingestion to serving, the design principles that separate maintainable pipelines from ones that break every week, and the anti-patterns that look reasonable until production.
        </p>
        <Link href="/learn/data-engineering/what-is-a-pipeline" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 20 → What is a Data Pipeline?
        </Link>
      </div>
    </LearnLayout>
  )
}
