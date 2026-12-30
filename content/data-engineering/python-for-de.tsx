import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Python for Data Engineering — Data Engineering | Chaduvuko',
  description:
    'Not Python 101. Python for pipelines — file I/O at scale, REST API calls, error handling, structured logging, generators for memory efficiency, config management, and writing testable pipeline code.',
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

const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div style={{ overflowX: 'auto', marginBottom: 24 }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
      <thead>
        <tr>
          {head.map((h, i) => (
            <th key={i} style={{
              textAlign: 'left', padding: '10px 14px', fontSize: 11, fontWeight: 700,
              color: 'var(--muted)', letterSpacing: '.06em', textTransform: 'uppercase',
              borderBottom: '1px solid var(--border)', fontFamily: 'var(--font-mono)',
            }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri} style={{ borderBottom: ri < rows.length - 1 ? '1px solid var(--border)' : 'none' }}>
            {row.map((cell, ci) => (
              <td key={ci} style={{
                padding: '10px 14px', color: ci === 0 ? 'var(--text)' : 'var(--muted)',
                fontFamily: ci === 0 ? 'var(--font-mono)' : 'inherit',
                fontWeight: ci === 0 ? 600 : 400, lineHeight: 1.6, verticalAlign: 'top',
              }}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default function PythonForDEModule() {
  return (
    <LearnLayout
      title="Python for Data Engineering"
      description="File I/O at scale, error handling, structured logging, generators, config management, and writing testable pipeline code — built around one running pipeline."
      section="Data Engineering — Lesson 14"
      readTime="80 min"
    >

      {/* ── Part 01 — This Is Not Python 101 ─────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — This Is Not Python 101" />
        <SectionTitle>What Python for Data Engineering Actually Looks Like</SectionTitle>

        <Para>
          Python for data engineering shares foundations with web development, data
          science, and automation, but unattended pipelines need particular attention
          to memory, recovery, observability, and testing. A notebook that works for
          exploring a sample may fail when run unattended against a much larger dataset.
        </Para>

        <Para>
          This lesson is built around one fictional example: <strong>FreshCart</strong>,
          an illustrative 10-store grocery chain. Every night, each store&rsquo;s point-of-sale system
          drops an orders export into blob storage — anywhere from 50 MB on a slow
          Tuesday to 6 GB on the Saturday before Thanksgiving. Your job is to build
          the Python that reads those files, cleans them, and loads them into the
          warehouse — reliably, every single night, without anyone watching it run.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            The six skills this lesson builds — all inside one pipeline
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {[
              { num: '01', name: 'File I/O at scale', desc: 'Reading FreshCart’s 6 GB store exports without loading them entirely into memory.' },
              { num: '02', name: 'REST API calls', desc: 'A light touch on auth, pagination, and rate limits — Lesson 18 goes deep on this.' },
              { num: '03', name: 'Error handling & retries', desc: 'Distinguishing transient from permanent failures, retrying correctly.' },
              { num: '04', name: 'Structured logging', desc: 'Writing logs that are searchable, parseable, and useful at 3 AM.' },
              { num: '05', name: 'Generators', desc: 'Chaining read → validate → transform → load with bounded buffering.' },
              { num: '06', name: 'Testable code', desc: 'Writing pipeline logic that can be unit tested without a live database.' },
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

        <Callout type="info">
          <strong>Prerequisites:</strong> Basic Python — you can write functions,
          use loops, work with lists and dictionaries, and understand what an
          exception is. The examples use Python 3.10+ and Pydantic v2 where noted.
          You do not need to be a Python expert. By the end of this
          module you will have built, piece by piece, a teaching pipeline and
          identified the additional controls needed before production.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 02 — File I/O at Scale ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — File I/O at Scale" />
        <SectionTitle>File I/O at Scale — Reading FreshCart&rsquo;s Store Exports</SectionTitle>

        <Para>
          The first thing most beginners do when they need to read a file in Python
          is load the entire thing into memory. For a 1 KB config file, that is fine.
          For a 6 GB CSV of Saturday&rsquo;s orders across 10 stores, it may exhaust
          available memory — or cause serious slowdown if the OS swaps memory to disk.
          Actual usage depends on the data, parsing, machine, and other processes.
        </Para>

        <SubSubTitle>The naive read — and why it breaks on the big nights</SubSubTitle>

        <CodeBox label="orders_reader.py — loads the whole file at once">{`import pandas as pd

def load_orders_wrong(filepath: str) -> pd.DataFrame:
    df = pd.read_csv(filepath)   # reads the ENTIRE file into RAM before returning
    return df

load_orders_wrong('/data/freshcart/store_014_2026-03-21.csv')`}</CodeBox>

        <Output>{`# Illustrative failure on a memory-constrained machine:
Traceback (most recent call last):
  ...
MemoryError: Unable to allocate 5.8 GiB for an array with shape (48_200_000,) and data type object`}</Output>

        <Para>
          This works fine on a quiet Tuesday when the file is 50 MB. It fails the
          exact night it matters most — the Saturday before a holiday, when order
          volume (and file size) is highest and the business most needs the data on
          time. One approach is to read in chunks and process and release each chunk
          before proceeding, while also bounding buffers in downstream stages.
        </Para>

        <SubSubTitle>Chunked reading — controlling memory as file size grows</SubSubTitle>

        <CodeBox label="orders_reader.py — reads in fixed-size chunks">{`import pandas as pd

def process_orders_in_chunks(filepath: str, chunk_size: int = 100_000) -> None:
    """Process a large CSV file in memory-efficient chunks."""
    # chunksize returns a TextFileReader; parsing can also read ahead.
    with pd.read_csv(
        filepath,
        chunksize=chunk_size,
        dtype={'order_id': 'int64', 'store_id': 'int64', 'amount': 'string', 'status': 'string'},
        parse_dates=['created_at'],
        na_values=['', 'NULL', 'N/A', '-'],
        on_bad_lines='error',  # do not silently skip malformed rows
    ) as chunk_iter:
        rows_seen = 0
        for i, chunk in enumerate(chunk_iter, start=1):
            rows_seen += len(chunk)
            print(f"chunk {i}: {len(chunk):,} rows (running total: {rows_seen:,})")
            # ... clean, validate, write this chunk before the next one loads ...

process_orders_in_chunks('/data/freshcart/store_014_2026-03-21.csv')`}</CodeBox>

        <Output>{`chunk 1: 100,000 rows (running total: 100,000)
chunk 2: 100,000 rows (running total: 200,000)
chunk 3: 100,000 rows (running total: 300,000)
...
chunk 482: 40,120 rows (running total: 48,200,000)`}</Output>

        <Para>
          Chunking limits the number of rows returned at once; it is not a fixed RAM
          guarantee. Column widths, parser buffers, transformations, and retained
          batches also matter. A 40&ndash;80 MB chunk is only an illustration; measure
          peak memory on representative files. Amounts remain strings until a
          decimal-aware validation step, rather than losing precision to floats.
        </Para>

        <SubSubTitle>Parquet — when a store&rsquo;s export is too big for CSV to be practical</SubSubTitle>

        <Para>
          CSV chunking can reduce peak memory, but selecting a few columns generally
          still requires scanning the rows. Parquet is a columnar format, allowing
          readers to project selected columns and, when supported by the layout and
          statistics, skip row groups that cannot match a filter.
        </Para>

        <CodeBox label="orders_parquet.py — writing and reading with PyArrow">{`import pyarrow as pa
import pyarrow.parquet as pq
import pyarrow.dataset as ds

# Write partitioned by store and date — this is what makes later reads fast
table = pa.Table.from_pandas(orders_df)
pq.write_to_dataset(
    table,
    root_path='/data/freshcart/orders_parquet',
    partition_cols=['store_id', 'order_date'],
)

# Read back with COLUMN PROJECTION + PREDICATE PUSHDOWN:
# request two output columns for store 014 on the selected date.
dataset = ds.dataset('/data/freshcart/orders_parquet', format='parquet', partitioning='hive')
table = dataset.to_table(
    columns=['order_id', 'amount'],
    filter=(ds.field('store_id') == 14) & (ds.field('order_date') == '2026-03-21'),
)
print(table.to_pandas().head())`}</CodeBox>

        <Output>{`   order_id  amount
0   9284751  380.00
1   9284752   45.50
2   9284753  112.75
3   9284754   28.00
4   9284755  205.30

# Illustrative output, not a measured benchmark. Pruning and bytes read depend
# on the actual layout, file statistics, filter, and filesystem.`}</Output>

        <Para>
          This write example starts with an existing in-memory <code>orders_df</code>;
          it is not a streaming CSV conversion. <code>dataset.to_table()</code> also
          materializes the selected result. For large results, scan batches and
          measure end-to-end memory and I/O; partition pruning and row-group skipping
          depend on the layout and available statistics.
        </Para>

        <SubSubTitle>Reading straight from cloud storage</SubSubTitle>

        <Para>
          FreshCart&rsquo;s store exports don&rsquo;t land on a local disk — they land in an S3
          bucket (or ADLS Gen2 container). Both <code>boto3</code> and the higher-level{' '}
          <code>fsspec</code>/<code>s3fs</code> libraries let you stream a remote file
          the same way you&rsquo;d stream a local one, without downloading the whole thing
          first.
        </Para>

        <CodeBox label="orders_s3.py — streaming a remote file in chunks">{`import boto3
import pandas as pd

s3 = boto3.client('s3')

def stream_orders_from_s3(bucket: str, key: str, chunk_size: int = 100_000):
    """Stream a CSV directly from S3 without downloading it to local disk first."""
    response = s3.get_object(Bucket=bucket, Key=key)
    body = response['Body']   # a botocore StreamingBody — file-like, reads lazily
    try:
        with pd.read_csv(body, chunksize=chunk_size) as chunks:
            yield from chunks
    finally:
        body.close()         # close the generator if stopping early

# Same pattern with fsspec — works across S3, ADLS, and GCS with one API:
import pandas as pd
df_iter = pd.read_csv('s3://freshcart-orders/store_014_2026-03-21.csv', chunksize=100_000)`}</CodeBox>

        <TryThis>
          Take any CSV file you have locally and run <code>pd.read_csv(path,
          chunksize=1000)</code> in a loop, printing <code>len(chunk)</code> each time.
          Then remove <code>chunksize</code> entirely and compare — for a small file
          there&rsquo;s no visible difference, which is exactly why this bug doesn&rsquo;t show up
          until the file that matters is big enough to break it.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 03 — REST API Calls (light touch) ───────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — REST API Calls" />
        <SectionTitle>Calling APIs From a Pipeline — The Short Version</SectionTitle>

        <Para>
          FreshCart&rsquo;s orders file tells you what was sold. It doesn&rsquo;t tell you which
          of those orders were later refunded — that lives in a separate payments API
          your pipeline needs to call for enrichment. This section covers just enough
          to make that call correctly. Auth, pagination, and rate limiting each get a
          full, much deeper treatment in{' '}
          <Link href="/learn/data-engineering/working-with-apis" style={{ color: 'var(--accent)' }}>
            Lesson 18 — Working with APIs
          </Link>{' '}
          — this is the light version you need before you get there.
        </Para>

        <SubSubTitle>Authenticating the request</SubSubTitle>

        <CodeBox label="refunds_api.py — reading credentials from the environment, never hardcoded">{`import os
import requests

def fetch_refund(order_id: int) -> dict:
    response = requests.get(
        f'https://payments.freshcart.internal/v1/refunds/{order_id}',
        headers={'Authorization': f'Bearer {os.environ["PAYMENTS_API_TOKEN"]}'},
        timeout=15,
    )
    response.raise_for_status()
    return response.json()`}</CodeBox>

        <Output>{`>>> fetch_refund(9284751)
{'order_id': 9284751, 'refunded': False, 'refund_amount': None}`}</Output>

        <SubSubTitle>Paging through results</SubSubTitle>

        <CodeBox label="refunds_api.py — following a cursor until the API stops giving you one">{`def fetch_all_refunds(store_id: int, max_pages: int = 100) -> list[dict]:
    """Fetch a bounded, small result or fail explicitly when paging cannot finish."""
    if max_pages < 1:
        raise ValueError("max_pages must be at least one")
    refunds, cursor, seen_cursors = [], None, set()

    for _ in range(max_pages):
        params = {'store_id': store_id, 'limit': 200}
        if cursor:
            params['cursor'] = cursor

        resp = requests.get(
            'https://payments.freshcart.internal/v1/refunds',
            headers={'Authorization': f'Bearer {os.environ["PAYMENTS_API_TOKEN"]}'},
            params=params, timeout=15,
        )
        resp.raise_for_status()
        page = resp.json()

        refunds.extend(page['items'])
        cursor = page.get('next_cursor')
        if not cursor:
            return refunds
        if cursor in seen_cursors:
            raise RuntimeError("API returned a repeated cursor")
        seen_cursors.add(cursor)

    raise RuntimeError("API pagination exceeded max_pages")`}</CodeBox>

        <Output>{`>>> len(fetch_all_refunds(store_id=14))
340
# fetched across 1 page of 200 + 1 page of 140 — the loop above followed
# next_cursor automatically until the API returned None`}</Output>

        <SubSubTitle>Respecting rate limits</SubSubTitle>

        <CodeBox label="refunds_api.py — backing off when the API says slow down">{`import time
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

def retry_after_seconds(value: str | None, fallback: float) -> float:
    if value is None:
        return fallback
    if value.isascii() and value.isdigit():
        return float(value)
    try:
        date = parsedate_to_datetime(value)
        if date.tzinfo is None:
            raise ValueError("Retry-After date must include a timezone")
        return max(0.0, (date - datetime.now(timezone.utc)).total_seconds())
    except (TypeError, ValueError, OverflowError) as exc:
        raise ValueError("Invalid Retry-After header") from exc

def fetch_refund_with_retry(order_id: int, max_attempts: int = 4,
                            max_wait: float = 60.0) -> dict:
    if max_attempts < 1:
        raise ValueError("max_attempts must be at least one")
    if max_wait < 0:
        raise ValueError("max_wait must not be negative")
    for attempt in range(1, max_attempts + 1):
        resp = requests.get(f'https://payments.freshcart.internal/v1/refunds/{order_id}',
                             headers={'Authorization': f'Bearer {os.environ["PAYMENTS_API_TOKEN"]}'},
                             timeout=15)
        if resp.status_code == 429:
            if attempt == max_attempts:
                resp.raise_for_status()
            wait = retry_after_seconds(resp.headers.get('Retry-After'), 2 ** attempt)
            resp.close()
            if wait > max_wait:
                raise RuntimeError("Retry-After exceeds wait budget; reschedule")
            time.sleep(wait)
            continue
        resp.raise_for_status()
        return resp.json()

    raise RuntimeError("unreachable")`}</CodeBox>

        <Para>
          This example retries only HTTP 429; a timeout still propagates. The server
          may supply seconds or an HTTP date in <code>Retry-After</code>. The example
          fails rather than retrying sooner than requested when the wait exceeds its
          per-delay budget; request timeout is not a total run deadline. Pagination
          has a page cap and repeated-cursor detection, but still needs a source-specific
          stability contract and durable checkpoints for a completeness claim. The
          list retains all pages in memory and is intended only for a small result.
          The endpoint and output are fictional; network access is optional.
        </Para>

        <Callout type="tip">
          Everything above is the minimum viable version. Lesson 18 builds a real
          OAuth2 client-credentials flow with token caching, four different
          pagination styles (offset, cursor, next-URL, checkpointed), and a
          production-grade token-bucket rate limiter. Come back to it once this
          pipeline is working end to end and you want to make the API layer
          production-hardened.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 04 — Error Handling and Retries ─────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Error Handling and Retries" />
        <SectionTitle>Error Handling and Retries — Not Every Failure Deserves a Retry</SectionTitle>

        <Para>
          The refunds API call from Part 03 will fail sometimes — a timeout, a
          dropped connection, a 503 while the payments team deploys. The instinct
          is to wrap every API call in a retry loop. That instinct is half right:
          some failures should be retried, and some should never be retried at all.
        </Para>

        <SubSubTitle>Transient vs permanent — the classification that matters</SubSubTitle>

        <CodeBox label="errors.py — deciding what's worth retrying">{`import requests

# These failures may be transient; retry only safe, idempotent operations.
TRANSIENT_ERRORS = (requests.exceptions.ConnectionError,
                    requests.exceptions.Timeout,
                    requests.exceptions.ChunkedEncodingError)
TRANSIENT_STATUS_CODES = {429, 500, 502, 503, 504}

# Permanent: retrying the identical request produces the identical failure
PERMANENT_STATUS_CODES = {400, 401, 403, 404, 422}

def is_retryable(exc: Exception | None, status_code: int | None) -> bool:
    if status_code in PERMANENT_STATUS_CODES:
        return False
    if status_code in TRANSIENT_STATUS_CODES:
        return True
    return isinstance(exc, TRANSIENT_ERRORS)`}</CodeBox>

        <Output>{`>>> is_retryable(None, 401)     # bad token — retrying changes nothing
False
>>> is_retryable(None, 503)     # payments API mid-deploy — will recover
True`}</Output>

        <SubSubTitle>Exponential backoff with jitter</SubSubTitle>

        <Para>
          A retry that fires immediately after a failure usually hits the same
          overloaded system and fails again. Waiting progressively longer between
          attempts — and adding a small random offset (jitter) — gives the system
          time to recover and stops every failing pipeline from retrying at exactly
          the same instant.
        </Para>

        <CodeBox label="retry.py — a reusable retry decorator">{`import time
import random
import functools
import logging
import os
import requests

logger = logging.getLogger('freshcart_pipeline')

def with_retry(max_attempts: int = 5, base_delay: float = 1.0, max_delay: float = 60.0):
    if max_attempts < 1 or base_delay < 0 or max_delay < 0:
        raise ValueError("invalid retry configuration")
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except requests.exceptions.RequestException as e:
                    response = e.response
                    status = response.status_code if response is not None else None
                    if not is_retryable(e, status):
                        raise
                    if attempt == max_attempts:
                        logger.error("Giving up after %d attempts; status=%s", max_attempts, status)
                        raise
                    ceiling = min(base_delay * (2 ** (attempt - 1)), max_delay)
                    delay = random.uniform(0, ceiling)  # full jitter, capped
                    if response is not None and status in (429, 503):
                        required = retry_after_seconds(response.headers.get('Retry-After'), 0)
                        if required > max_delay:
                            raise  # reschedule instead of retrying before the server allows
                        delay = max(delay, required)
                    logger.warning("Attempt %d/%d failed; status=%s; retrying in %.1fs",
                                   attempt, max_attempts, status, delay)
                    if response is not None:
                        response.close()
                    time.sleep(delay)
        return wrapper
    return decorator


@with_retry(max_attempts=4)
def fetch_refund(order_id: int) -> dict:
    resp = requests.get(
        f'https://payments.freshcart.internal/v1/refunds/{order_id}',
        headers={'Authorization': f'Bearer {os.environ["PAYMENTS_API_TOKEN"]}'},
        timeout=15,
    )
    resp.raise_for_status()
    return resp.json()`}</CodeBox>

        <Output>{`WARNING Attempt 1/4 failed; status=503; retrying in 0.8s
WARNING Attempt 2/4 failed; status=503; retrying in 1.4s
# Illustrative delays; full jitter chooses a new value for each retry.`}</Output>

        <Para>
          This decorator uses <code>is_retryable</code> and <code>retry_after_seconds</code>{' '}
          from the preceding examples. It is for an idempotent HTTP GET, not a
          blanket retry wrapper for writes. A 503 or connection failure is only
          potentially transient; an authentication error, validation error, or
          programming error propagates immediately. Respect a server&rsquo;s requested
          delay or fail the run when the wait exceeds the local budget.
        </Para>

        <SubSubTitle>Dead letter queue — what happens after the last retry</SubSubTitle>

        <Para>
          A known invalid record can be quarantined so that other valid records can
          still be processed, if the data contract permits partial processing.
          Whether the overall run succeeds, fails, or is marked partial is a separate
          explicit policy. A storage outage, programming bug, or failed quarantine
          write must not be treated as an ordinary bad row.
        </Para>

        <CodeBox label="dlq.py — a minimal dead letter queue">{`import json
from datetime import datetime, timezone
from pathlib import Path

class DeadLetterQueue:
    def __init__(self, path: str):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)

    def write(self, record: dict, error: Exception) -> None:
        entry = {
            'ts': datetime.now(timezone.utc).isoformat(),
            'error_type': type(error).__name__,
            # Keep raw records and exception messages out of this minimal log.
            # Add an approved, non-sensitive source reference where available.
        }
        with open(self.path, 'a', encoding='utf-8') as f:
            f.write(json.dumps(entry) + '\\n')   # NDJSON — one failure per line

def process_with_quarantine(orders, process_order):
    dlq = DeadLetterQueue('/data/dlq/freshcart_orders.ndjson')
    for order in orders:
        try:
            process_order(order)
        except ValueError as e:   # expected record validation failure only
            dlq.write(order, e)
            continue   # the rest of the batch still gets processed`}</CodeBox>

        <Para>
          This local file is a teaching example, not a durable multi-worker queue:
          access control, encryption, retention, concurrent writes, monitoring,
          replay, and storage durability require a deliberate design. Store only
          approved identifiers and sanitized error details; this minimal entry alone
          is not sufficient to replay a record. If the DLQ write fails, let the
          failure stop the pipeline. Track rejected counts and reconcile them.
        </Para>

        <TryThis>
          Wrap a function that raises <code>requests.exceptions.Timeout</code> with{' '}
          <code>@with_retry(max_attempts=3)</code>. Observe the logged, randomized
          delays; then raise <code>ValueError</code> instead and verify that it
          propagates immediately without a retry.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 05 — Structured Logging ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Structured Logging" />
        <SectionTitle>Structured Logging — Writing Logs You Can Actually Search at 3 AM</SectionTitle>

        <Para>
          A scheduler may capture standard output, including <code>print()</code>,
          but retention and search depend on its configuration. Structured logging
          gives FreshCart&rsquo;s unattended nightly job consistent levels and context
          that can make finding one failed store among forty much easier.
        </Para>

        <SubSubTitle>Structured JSON logging — one setup, used everywhere</SubSubTitle>

        <CodeBox label="logging_setup.py — every log line is a parseable JSON object">{`import logging
import json
import uuid
from datetime import datetime, timezone

class StructuredFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        payload = {
            'ts':      datetime.now(timezone.utc).isoformat(),
            'level':   record.levelname,
            'logger':  record.name,
            'msg':     record.getMessage(),
            'run_id':  getattr(record, 'run_id', None),
        }
        if record.exc_info:
            payload['exception'] = self.formatException(record.exc_info)
        return json.dumps(payload)

def setup_pipeline_logging(run_id: str) -> logging.Logger:
    logger = logging.getLogger('freshcart_pipeline')
    logger.setLevel(logging.INFO)

    # Replace only the handler installed by this setup on a previous call.
    for existing in logger.handlers[:]:
        if getattr(existing, '_freshcart_handler', False):
            logger.removeHandler(existing)
            existing.close()
    handler = logging.StreamHandler()
    handler._freshcart_handler = True
    handler.setFormatter(StructuredFormatter())
    handler.addFilter(lambda record: setattr(record, 'run_id', run_id) or True)
    logger.addHandler(handler)
    logger.propagate = False
    return logger

if __name__ == '__main__':
    RUN_ID = str(uuid.uuid4())
    logger = setup_pipeline_logging(RUN_ID)
    logger.info("Pipeline started")`}</CodeBox>

        <Output>{`{"ts": "2026-08-22T03:00:04.112Z", "level": "INFO", "logger": "freshcart_pipeline", "msg": "Pipeline started", "run_id": "a1f9-..."}
{"ts": "2026-08-22T03:00:06.884Z", "level": "INFO", "logger": "freshcart_pipeline", "msg": "store_014: 48,200,000 rows read", "run_id": "a1f9-..."}
{"ts": "2026-08-22T03:00:41.203Z", "level": "WARNING", "logger": "freshcart_pipeline", "msg": "store_027: 12 rows sent to DLQ (invalid status)", "run_id": "a1f9-..."}`}</Output>

        <Para>
          Every line is now one JSON object — filterable by <code>run_id</code> in
          any log platform, greppable with <code>jq</code> on the command line, and
          alertable on when the log collection system is configured accordingly.
          Plain text can also be searched, but consistent fields reduce parsing work.
          Exception traces and messages must be sanitized before being sent to logs.
        </Para>

        <SubSubTitle>What to log at each level</SubSubTitle>

        <Table
          head={['Level', 'When to use it', 'FreshCart example']}
          rows={[
            ['DEBUG', 'Verbose internal state, disabled in production', '"Row 40219: raw amount field = \'$12.50\'"'],
            ['INFO', 'Normal operation, confirms progress', '"store_014: batch 3 of 12 loaded, 300,000 rows"'],
            ['WARNING', 'Recovered automatically, but worth a look', '"store_027: 12 rows sent to DLQ"'],
            ['ERROR', 'Requires a human — pipeline failed or aborted', '"store_009: connection to warehouse lost after 5 retries"'],
          ]}
        />

        <Callout type="warning">
          Never log the raw request body of the refunds API call, a customer&rsquo;s full
          card number, or the <code>PAYMENTS_API_TOKEN</code> itself — even at DEBUG
          level. Logs get shipped to third-party platforms and kept for months;
          treat them as no more private than a public support ticket.
        </Callout>

        <TryThis>
          Run the <code>StructuredFormatter</code> above with a deliberately raised
          exception inside a <code>try/except</code>, calling{' '}
          <code>logger.error(&quot;failed&quot;, exc_info=True)</code>. Confirm the full
          traceback shows up inside the JSON <code>exception</code> field, not as
          separate unstructured lines.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 06 — Generators ─────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Generators" />
        <SectionTitle>Generators — Chaining the Whole Pipeline With Bounded Buffers</SectionTitle>

        <Para>
          Part 02 solved memory for reading one file. But a real pipeline is read
          &rarr; validate &rarr; transform &rarr; write, and if any one of those steps
          builds a full list before passing it to the next, you&rsquo;re back to holding
          the entire file in memory — just one step later than before. Generators
          can avoid materializing each entire stage, provided sources, transformations,
          sinks, and any batches also use bounded buffers.
        </Para>

        <SubSubTitle>List vs generator — the memory difference, made visible</SubSubTitle>

        <CodeBox label="generators_demo.py">{`import sys

def orders_as_list(n: int) -> list[dict]:
    return [{'order_id': i, 'amount': i * 1.5} for i in range(n)]

def orders_as_generator(n: int):
    for i in range(n):
        yield {'order_id': i, 'amount': i * 1.5}

big_list = orders_as_list(1_000_000)
big_gen  = orders_as_generator(1_000_000)

print(f"list:      {sys.getsizeof(big_list):,} bytes")
print(f"generator: {sys.getsizeof(big_gen):,} bytes")`}</CodeBox>

        <Output>{`list:      8,448,728 bytes
generator: 200 bytes`}</Output>

        <Para>
          The values shown are illustrative and vary by Python version and platform.
          <code>sys.getsizeof</code> measures the shallow object only: the list figure
          excludes its dictionaries and their contents. A generator retains its
          frame, local variables, and references, so its total retained memory depends
          on what those refer to. The list retains every generated item.
        </Para>

        <SubSubTitle>Chaining generators into one lazy pipeline</SubSubTitle>

        <CodeBox label="pipeline_chain.py — each stage pulls one record at a time from the last">{`import json
from decimal import Decimal

# dlq, logger, and write_batch_to_warehouse are supplied by the application.
VALID_STATUSES = {'placed', 'confirmed', 'delivered', 'cancelled'}

def read_ndjson(filepath: str):
    with open(filepath, encoding='utf-8') as f:
        for line in f:
            yield json.loads(line)

def validate_orders(records):
    for r in records:
        if (isinstance(r.get('amount'), str) and isinstance(r.get('status'), str) and
                r['status'].strip().lower() in VALID_STATUSES):
            yield r
        else:
            dlq.write(r, ValueError('failed validation'))

def transform_orders(records):
    for r in records:
        # This abbreviated stage expects a valid decimal string from its source.
        yield {**r, 'amount': Decimal(r['amount']),
               'status': r['status'].strip().lower()}

def batch_records(records, batch_size: int = 5_000):
    batch = []
    for r in records:
        batch.append(r)
        if len(batch) >= batch_size:
            yield batch
            batch = []
    if batch:
        yield batch

def run_pipeline(filepath: str):
    raw       = read_ndjson(filepath)
    valid     = validate_orders(raw)
    clean     = transform_orders(valid)
    for batch in batch_records(clean):
        write_batch_to_warehouse(batch)
        logger.info("Batch written: %d rows", len(batch))`}</CodeBox>

        <Output>{`INFO Batch written: 5000 rows
INFO Batch written: 5000 rows
INFO Batch written: 3120 rows
# Illustrative output; the current batch, reader buffers and sink allocations
# all contribute to peak memory.`}</Output>

        <Para>
          Nothing runs until <code>write_batch_to_warehouse</code> actually pulls a
          batch — at that point, one record flows through <code>read_ndjson</code>{' '}
          &rarr; <code>validate_orders</code> &rarr; <code>transform_orders</code> &rarr;
          into the current batch, then the next record does the same. The chain is
          lazy until the sink consumes it. This simplified validator only checks the
          amount&rsquo;s type; invalid decimal strings still fail the run. A complete
          record contract should validate value, precision, and status before loading.
        </Para>

        <SubSubTitle>Generator expressions — the same idea, inline</SubSubTitle>

        <CodeBox label="generator_expressions.py">{`# List comprehension — builds the whole list immediately
amounts_list = [o['amount'] for o in orders]

# Generator expression — identical syntax, but lazy (note: no brackets)
amounts_gen = (o['amount'] for o in orders)

total = sum(o['amount'] for o in orders if o['status'] == 'delivered')
# sum() pulls one amount at a time — the filtered sequence never fully materialises`}</CodeBox>

        <TryThis>
          Take the <code>run_pipeline</code> function above and add a{' '}
          <code>print()</code> inside <code>validate_orders</code> right before each{' '}
          <code>yield</code>. Run it against a small file and watch the print
          statements interleave with the &quot;Batch written&quot; logs — proof that
          validation, transformation, and writing are all happening one record at a
          time, not in separate complete passes.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 07 — Environment Variables and Config ───────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — Environment Variables and Config" />
        <SectionTitle>Configuration — Never Hardcode a Secret Into a Pipeline File</SectionTitle>

        <Para>
          The <code>PAYMENTS_API_TOKEN</code> used back in Part 03 has to come from
          somewhere. Hardcoding it directly in the script means it ends up in Git
          history the moment the file is committed — recoverable forever, even after
          you delete the line. Every credential and every environment-specific value
          belongs outside the code.
        </Para>

        <SubSubTitle>The manual way — and why it fails quietly</SubSubTitle>

        <CodeBox label="config_manual.py — works, but fails silently on typos">{`import os

db_url = os.environ.get('DB_URL')          # returns None if missing — no error!
batch_size = int(os.environ.get('BATCH_SIZE', '5000'))

# A typo like DB_URl instead of DB_URL doesn't raise anything —
# db_url is just None, and the failure shows up much later, confusingly,
# wherever db_url is first used.`}</CodeBox>

        <Output>{`>>> db_url
None
# no error here — the crash happens minutes later inside psycopg2.connect(None),
# far from where the actual mistake was made`}</Output>

        <SubSubTitle>Pydantic settings — fail loudly, at startup, with a clear message</SubSubTitle>

        <CodeBox label="config.py — validated configuration">{`from pydantic_settings import BaseSettings, SettingsConfigDict

class Config(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env')

    db_url:            str
    payments_api_token: str
    batch_size:        int = 5_000
    max_retries:       int = 5
    dlq_path:          str = '/data/dlq/freshcart_orders.ndjson'

config = Config()   # raises immediately if a required field is missing`}</CodeBox>

        <Output>{`pydantic_core._pydantic_core.ValidationError: 1 validation error for Config
db_url
          Field required [type=missing, ...]
# fails in the first line of the script, with the exact missing field named —
# not three functions deep at 3 AM`}</Output>

        <SubSubTitle>Secrets managers — one step further for production</SubSubTitle>

        <Para>
          Environment variables are a useful mechanism, but secrets may be exposed
          through process configuration or an unprotected <code>.env</code> file.
          Cloud secret managers support encryption and access auditing; actual audit
          coverage depends on the provider and configuration:
        </Para>

        <CodeBox label="secrets.py — AWS Secrets Manager and Azure Key Vault">{`import boto3
import json

def get_secret_aws(secret_name: str) -> dict:
    client = boto3.client('secretsmanager')
    response = client.get_secret_value(SecretId=secret_name)
    return json.loads(response['SecretString'])

from azure.identity import DefaultAzureCredential
from azure.keyvault.secrets import SecretClient

def get_secret_azure(vault_url: str, secret_name: str) -> str:
    credential = DefaultAzureCredential()
    client = SecretClient(vault_url=vault_url, credential=credential)
    return client.get_secret(secret_name).value`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 08 — Writing Testable Pipeline Code ─────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Writing Testable Pipeline Code" />
        <SectionTitle>Testable Code — Separating Business Logic From I/O</SectionTitle>

        <Para>
          Pipeline code that can&rsquo;t be unit tested is pipeline code that gets deployed
          with bugs. The usual reason it can&rsquo;t be tested is that the business
          logic — the actual rules about what makes an order valid — is entangled
          with the I/O: the database connection, the file read, the API call.
        </Para>

        <SubSubTitle>Untestable vs testable — the same logic, restructured</SubSubTitle>

        <CodeBox label="orders_clean.py — untestable version">{`def process_orders():                           # no inputs — depends on external state
    conn = psycopg2.connect(os.environ['DB'])   # I/O
    df = pd.read_csv('orders.csv')              # I/O

    df = df[df['amount'] > 0]
    df['status'] = df['status'].str.lower()

    df.to_sql('orders', conn, if_exists='append')  # I/O

# Cannot test this without: a real database, a file on disk, env vars set.
# Cannot test edge cases without touching all three.`}</CodeBox>

        <CodeBox label="orders_clean.py — testable version: pure function, thin I/O wrappers">{`def clean_orders(df: pd.DataFrame) -> pd.DataFrame:
    """Pure function: DataFrame in, DataFrame out. No I/O, no side effects."""
    df = df.copy()
    df = df[df['amount'] > 0]
    df['status'] = df['status'].str.lower().str.strip()

    valid_statuses = {'placed', 'confirmed', 'delivered', 'cancelled'}
    df = df[df['status'].isin(valid_statuses)]
    return df

def load_orders_from_csv(filepath: str) -> pd.DataFrame:      # I/O only
    return pd.read_csv(filepath)

def write_orders_to_db(df: pd.DataFrame, engine) -> None:     # I/O only
    df.to_sql('silver_orders', engine, if_exists='append', index=False)

def run_orders_pipeline(filepath: str, engine) -> None:        # orchestration only
    raw   = load_orders_from_csv(filepath)
    clean = clean_orders(raw)      # the one line that matters, and it's testable
    write_orders_to_db(clean, engine)`}</CodeBox>

        <Para>
          The database wrapper expects a configured SQLAlchemy engine for PostgreSQL.
          Appending alone is not replay-safe; select explicit transaction and
          idempotency semantics for the destination.
        </Para>

        <SubSubTitle>Unit tests — no database, no file, just Python</SubSubTitle>

        <CodeBox label="test_orders_clean.py">{`import pandas as pd
from orders_clean import clean_orders

def test_clean_orders_removes_negative_amounts():
    input_df = pd.DataFrame({
        'order_id': [1, 2, 3], 'amount': [380.0, -50.0, 0.0],
        'status':   ['delivered', 'placed', 'cancelled'],
    })
    result = clean_orders(input_df)
    assert len(result) == 1
    assert result.iloc[0]['order_id'] == 1

def test_clean_orders_removes_invalid_status():
    input_df = pd.DataFrame({
        'order_id': [1, 2], 'amount': [380.0, 220.0],
        'status':   ['delivered', 'deliverd'],   # typo in second row
    })
    result = clean_orders(input_df)
    assert len(result) == 1`}</CodeBox>

        <Output>{`$ pytest test_orders_clean.py -v
test_orders_clean.py::test_clean_orders_removes_negative_amounts PASSED
test_orders_clean.py::test_clean_orders_removes_invalid_status PASSED
============================== 2 passed in 0.04s ==============================`}</Output>

        <SubSubTitle>Mocking — testing the I/O layer without a real API or database</SubSubTitle>

        <CodeBox label="test_refunds_api.py — mocking requests.get">{`import pytest
import requests
from unittest.mock import patch, MagicMock
from refunds_api import fetch_refund

@patch('requests.get')
def test_fetch_refund_success(mock_get, monkeypatch):
    monkeypatch.setenv('PAYMENTS_API_TOKEN', 'test-token')
    mock_response = MagicMock()
    mock_response.json.return_value = {'order_id': 9284751, 'refunded': False}
    mock_get.return_value = mock_response

    result = fetch_refund(9284751)

    assert result['order_id'] == 9284751
    mock_get.assert_called_once()

@patch('requests.get')
def test_fetch_refund_handles_timeout(mock_get, monkeypatch):
    monkeypatch.setenv('PAYMENTS_API_TOKEN', 'test-token')
    mock_get.side_effect = requests.exceptions.Timeout("Connection timed out")
    with pytest.raises(requests.exceptions.Timeout):
        fetch_refund(9284751)`}</CodeBox>

        <TryThis>
          Take the untestable <code>process_orders()</code> above and split it into
          a pure function plus two thin I/O wrappers yourself, before scrolling back
          up to see how this lesson did it. The exercise is in noticing which lines
          are &ldquo;business rule&rdquo; and which are &ldquo;talks to something external&rdquo;.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 09 — Type Hints and Pydantic ────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 09 — Type Hints and Data Validation" />
        <SectionTitle>Type Hints and Pydantic — Catching Bad Data at the Boundary</SectionTitle>

        <Para>
          Python is dynamically typed — a function that expects an integer and
          receives a string does not fail immediately, it fails later, wherever that
          string first gets used in a way integers behave differently. Type hints
          document intent; Pydantic actually enforces it, at the exact point data
          enters your pipeline.
        </Para>

        <SubSubTitle>Type hints — documentation a reader (and a linter) can check</SubSubTitle>

        <CodeBox label="types_example.py">{`from typing import Iterator

def process_batch(records: list[dict], batch_size: int = 10_000) -> Iterator[list[dict]]:
    ...

def fetch_page(cursor: str | None, start_date: str) -> tuple[list[dict], str | None]:
    ...`}</CodeBox>

        <SubSubTitle>Pydantic — validated models that reject bad data on the way in</SubSubTitle>

        <CodeBox label="models.py — Pydantic v2 Order model with validation">{`from decimal import Decimal, InvalidOperation
from datetime import datetime
from enum import Enum
from pydantic import BaseModel, field_validator, Field

class OrderStatus(str, Enum):
    PLACED = 'placed'; CONFIRMED = 'confirmed'
    DELIVERED = 'delivered'; CANCELLED = 'cancelled'

class Order(BaseModel):
    order_id:   int      = Field(..., gt=0)
    store_id:   int      = Field(..., gt=0)
    amount:     Decimal  = Field(..., gt=0, decimal_places=2)
    status:     OrderStatus
    created_at: datetime

    @field_validator('amount', mode='before')
    @classmethod
    def coerce_amount(cls, v):
        if isinstance(v, str):
            v = v.replace('$', '').replace(',', '').strip()
        try:
            return Decimal(str(v))
        except (InvalidOperation, ValueError) as exc:
            raise ValueError('invalid amount') from exc`}</CodeBox>

        <Output>{`>>> Order(order_id=9284751, store_id=14, amount='$380.00',
...       status='delivered', created_at='2026-03-21T20:14:32-04:00')
Order(order_id=9284751, store_id=14, amount=Decimal('380.00'),
      status=<OrderStatus.DELIVERED: 'delivered'>, created_at=datetime(...))

>>> Order(order_id=-5, store_id=14, amount='380.00', status='delivered', created_at='2026-03-21T00:00:00Z')
pydantic_core.ValidationError: 1 validation error for Order
order_id
  Input should be greater than 0 [type=greater_than, ...]`}</Output>

        <CodeBox label="models.py — validating a whole batch, splitting valid from failed">{`from pydantic import ValidationError

def parse_orders(raw_records: list[dict]) -> tuple[list[Order], list[dict]]:
    valid, failed = [], []
    for raw in raw_records:
        try:
            valid.append(Order(**raw))
        except ValidationError as e:
            failed.append({'record': raw, 'error': str(e)})
    return valid, failed`}</CodeBox>

        <Para>
          These examples use Pydantic v2 and the separate <code>pydantic-settings</code>{' '}
          package. Default validation may coerce inputs; use strict fields when the
          source contract requires exact types. The currency cleanup assumes a known
          dollar-formatted source and is not a general international money parser.
          Do not log or persist the raw failed list without appropriate privacy controls.
        </Para>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Python for Data Engineering</SectionTitle>

        {[
          {
            wrong: '"pd.read_csv() is always the right way to read a CSV in a pipeline"',
            right: 'Without chunksize, pandas normally materializes the full result in memory. Whether that fits depends on the available RAM, data types, and downstream work, not a universal file-size threshold. Measure a representative input, and consider chunking or a columnar format when needed.',
          },
          {
            wrong: '"More retries always means a more reliable pipeline"',
            right: 'Retrying a permanent failure (a 401, a malformed request) just delays the inevitable failure while wasting time and API quota. Part 04’s classification step — deciding what is actually retryable before entering the retry loop — matters more than how many attempts you configure.',
          },
          {
            wrong: '"print() debugging is fine because I’ll delete it before deploying"',
            right: 'A scheduler can capture standard output, including print(), but that depends on its configuration. Structured logging adds consistent severity and context; configure collection and retention and verify they actually work.',
          },
          {
            wrong: '"Type hints enforce types at runtime, the same way a compiled language would"',
            right: 'Python does not check type hints when the code runs — they are read by editors, linters, and tools like mypy for static analysis, but a function hinted to take an int will still happily run if you pass it a string. Pydantic is what actually enforces types at runtime, by validating and coercing data as it enters your models.',
          },
          {
            wrong: '"Generators only matter for really huge files"',
            right: 'The memory benefit is the most visible reason to use them, but the bigger one is composability: chaining small generator functions (Part 06) is how you build a pipeline that’s easy to test and extend one stage at a time, regardless of file size. A 10 MB file processed as a generator chain is just as maintainable as a 10 GB one.',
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

      {/* ── Real World ────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Real World" />
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.12em',
          textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12,
          fontFamily: 'var(--font-mono)',
        }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>Assembling the Complete FreshCart Nightly Orders Pipeline</SectionTitle>

        <Para>
          Every part of this lesson built one piece. Here is an illustrative
          assembly for FreshCart&rsquo;s 10 stores — config and logging from Parts 05
          and 07, the chunked reader from Part 02, the generator chain from Part 06,
          validation from Part 09, and DLQ handling from Part 04. FreshCart, its
          paths, endpoint, output and counts are fictional, not live company data.
          This is a teaching starting point, not a deployed or production-ready system.
        </Para>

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
            Step 1 of 4 — config and logging
          </div>

          <CodeBox label="freshcart_pipeline.py — setup">{`import glob, time, uuid
from contextlib import closing
import pandas as pd
import psycopg2
from psycopg2.extras import execute_values
from pydantic import Field, ValidationError
from pydantic_settings import BaseSettings, SettingsConfigDict

# Import these from the earlier examples, saved as modules:
from logging_setup import setup_pipeline_logging
from dlq import DeadLetterQueue
from models import Order

class Config(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env')

    db_url:      str
    batch_size:  int = Field(default=5_000, gt=0)
    dlq_path:    str = '/data/dlq/freshcart_orders.ndjson'

config = Config()          # fails loudly here if anything required is missing
RUN_ID = str(uuid.uuid4())
logger = setup_pipeline_logging(RUN_ID)   # from Part 05`}</CodeBox>

          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--accent)',
            background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)',
            display: 'inline-block', margin: '28px 0 20px', letterSpacing: '.1em',
            textTransform: 'uppercase',
          }}>
            Step 2 of 4 — the generator chain (read → validate → transform)
          </div>

          <CodeBox label="freshcart_pipeline.py — the lazy chain from Part 06, validating with Part 09's model">{`dlq = DeadLetterQueue(config.dlq_path)   # from Part 04
counts = {'read': 0, 'rejected': 0}

def read_store_export(filepath: str):
    # Preserve decimal text; do not infer a binary float before validation.
    with pd.read_csv(filepath, chunksize=100_000, dtype=str,
                     keep_default_na=False, on_bad_lines='error') as chunks:
        for chunk in chunks:
            for record in chunk.to_dict('records'):
                counts['read'] += 1
                yield record

def validate_and_parse(records):
    for r in records:
        try:
            yield Order(**r)     # Pydantic model from Part 09
        except ValidationError as e:
            dlq.write(r, e)     # if quarantine fails, the whole run fails
            counts['rejected'] += 1`}</CodeBox>

          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--accent)',
            background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)',
            display: 'inline-block', margin: '28px 0 20px', letterSpacing: '.1em',
            textTransform: 'uppercase',
          }}>
            Step 3 of 4 — batching and transactional load
          </div>

          <CodeBox label="freshcart_pipeline.py — batch + transactional load">{`def write_batch(batch: list[Order], conn) -> None:
    rows = [(o.order_id, o.store_id, o.amount, o.status.value, o.created_at) for o in batch]
    with conn:                  # commit on success; rollback on exception
        with conn.cursor() as cur:
            execute_values(cur, """
                INSERT INTO silver.orders (order_id, store_id, amount, status, created_at)
                VALUES %s ON CONFLICT (order_id) DO UPDATE SET
                    store_id = EXCLUDED.store_id, amount = EXCLUDED.amount,
                    status = EXCLUDED.status, created_at = EXCLUDED.created_at
            """, rows)

def batch_and_load(orders, conn) -> int:
    batch, loaded = [], 0
    for order in orders:
        batch.append(order)
        if len(batch) >= config.batch_size:
            write_batch(batch, conn)
            loaded += len(batch)
            logger.info("Batch loaded: %d total rows written", loaded)
            batch = []
    if batch:
        write_batch(batch, conn)
        loaded += len(batch)
    return loaded`}</CodeBox>

          <div style={{
            fontSize: 11, fontWeight: 700, color: 'var(--accent)',
            background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)',
            display: 'inline-block', margin: '28px 0 20px', letterSpacing: '.1em',
            textTransform: 'uppercase',
          }}>
            Step 4 of 4 — main, run against all 10 stores
          </div>

          <CodeBox label="freshcart_pipeline.py — entry point">{`def run(store_files: list[str]) -> None:
    if not store_files:
        raise ValueError("No store exports found")
    counts.update(read=0, rejected=0)
    logger.info("Pipeline started for %d store files", len(store_files))
    start = time.monotonic()
    total_loaded = 0

    with closing(psycopg2.connect(config.db_url)) as conn:
        for filepath in store_files:
            raw     = read_store_export(filepath)
            valid   = validate_and_parse(raw)
            loaded  = batch_and_load(valid, conn)
            total_loaded += loaded
            logger.info("%s: %d rows loaded", filepath, loaded)

    duration = time.monotonic() - start
    logger.info("Pipeline processed | read=%d loaded=%d rejected=%d duration=%.1fs",
                counts['read'], total_loaded, counts['rejected'], duration)
    if counts['read'] != total_loaded + counts['rejected']:
        raise RuntimeError("Record counts do not reconcile")
    if counts['rejected']:
        raise RuntimeError("Run incomplete: rejected records require review")

if __name__ == '__main__':
    run(store_files=glob.glob('/data/freshcart/store_*.csv'))`}</CodeBox>

          <Output>{`# Illustrative run with a rejected record:
{"level": "INFO", "msg": "Pipeline started for 10 store files", "run_id": "a1f9-..."}
...
{"level": "INFO", "msg": "Pipeline processed | read=101 loaded=100 rejected=1 duration=1.2s", "run_id": "a1f9-..."}
RuntimeError: Run incomplete: rejected records require review`}</Output>
        </div>
        <Para>
          The database must already contain <code>silver.orders</code>, an exact
          numeric amount column, and a unique constraint on <code>order_id</code>.
          These examples assume a stable globally unique ID and an authoritative,
          consistently ordered source; concurrent or stale updates require version
          checks. Duplicate IDs in a single insert page can fail. The upsert makes
          replay of identical rows converge under those assumptions, but it does not
          make triggers, downstream effects, or the whole run exactly once.
        </Para>
        <Para>
          Each batch is independently committed; a later failure does not undo
          earlier batches. The code deliberately does not retry database writes: a
          lost connection near commit can have an unknown outcome. Reconnect and
          reconcile or safely replay under an explicit idempotency contract before
          retrying. Durable checkpoints, file discovery and completeness checks,
          protected replayable quarantine, monitoring, schema migrations, and
          concurrency control must be designed and tested for a real deployment.
        </Para>
      </section>

      <Divider />

      {/* ── Interview Prep ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. How would you process a 50 GB CSV file in Python without running out of memory?',
            a: `The key is to never load the entire file into memory at once. Instead, read and process the file in chunks.

Pandas provides a chunksize parameter to read_csv that returns a TextFileReader iterator. When you iterate over it, each iteration yields a DataFrame containing at most chunk_size rows — the file is read lazily, page by page, rather than all at once. The memory usage at any point is proportional to one chunk, not the total file size.

For a 50 GB file, I might start measuring with a chunk_size of 100,000 rows. A 50–200 MB chunk is illustrative, not guaranteed: width, parsing, transformations, and buffers affect peak memory. Within each chunk, I apply transformations and write the results to the destination before loading the next chunk, without accumulating previous chunks.

For repeated reads, I would consider a bounded-memory CSV-to-Parquet conversion, then use PyArrow's dataset API for columnar projection and predicate pushdown. The conversion itself needs streaming APIs and bounded writes; materializing the entire dataset first would defeat the objective. Actual pruning depends on the layout and statistics.

The deeper principle is the generator pattern: rather than building a complete in-memory collection and then processing it, use lazy iterators that produce one item at a time. Bound every stage's buffers and account for unusually large individual records, parser allocations, and sink behavior; generators alone do not guarantee constant memory.`,
          },
          {
            q: 'Q2. What is exponential backoff with jitter and why does data engineering use it for retries?',
            a: `Exponential backoff is a retry strategy where each successive retry waits longer than the previous one, with the wait time growing exponentially — typically doubling each time. If the first retry waits 1 second, the second waits 2 seconds, the third waits 4 seconds, and so on up to a configured maximum.

The rationale is that if a request failed, the failure is likely due to the remote system being overloaded or temporarily unavailable. Retrying immediately often hits the same overloaded system and fails again. Waiting progressively longer gives the remote system time to recover before the next attempt.

Jitter adds random variation to each retry delay. Without jitter, if 10 pipeline instances — one per FreshCart store — all fail at the same moment during a payments API deploy, they all enter exponential backoff simultaneously. When the deploy finishes, all 10 retry at exactly the same time, creating a thundering herd that immediately re-overloads the system. With jitter, each instance waits a slightly different amount, spreading the retry load over time.

In data engineering, exponential backoff with jitter is important because pipeline failures are often correlated — many pipeline instances run on the same schedule, connect to the same source systems, and fail for the same reasons simultaneously. Jitter prevents the retry storm that would otherwise follow a shared failure.`,
          },
          {
            q: 'Q3. Why should business logic be separated from I/O in pipeline code?',
            a: `Separating business logic from I/O is the single change that makes pipeline code testable. The problem with mixing them is that I/O operations — database connections, file reads, API calls — require external systems to be running in order to test anything. You cannot run a unit test for a transformation function if it also reads from a database, because you need the database to be available, populated with test data, and accessible from the test environment.

When business logic is in pure functions — functions that take input data and return output data with no side effects — testing is trivial. You create a small DataFrame with known values, call the function, and assert the output. No database, no files, no network. The test runs in milliseconds and can be run by any developer on any machine.

The practical pattern is three layers. Pure transformation functions contain all business logic: filter out invalid records, normalise text fields, calculate derived values, apply business rules. These are unit-tested exhaustively. I/O functions are thin wrappers that read from sources and write to destinations — they contain no logic, just the mechanics of the I/O operation. These are integration-tested separately. Orchestration functions wire the I/O and transformation layers together — they call the reader, pass the result to the transformer, and pass the transformed result to the writer.

This pattern also makes it easy to swap out the I/O layer without changing the business logic. When you need to change from reading a CSV file to reading from an API, only the reader function changes — the transformation logic is untouched.`,
          },
          {
            q: 'Q4. What is the difference between logging at DEBUG, INFO, WARNING, and ERROR levels? Give an example of each from a pipeline.',
            a: `Log levels represent the severity and intended audience of each log message.

DEBUG is the most detailed level — messages about the internal state of the program that are useful when diagnosing a specific problem but would be too verbose to log in production. Examples: "Fetching page 3 of refunds for store 014", "Row data: {order_id: 9284751, amount: 380.00}". Debug logs are typically disabled in production (set log level to INFO) and enabled temporarily when investigating an issue.

INFO confirms that normal operations are proceeding as expected. These messages should be meaningful and not too frequent. Examples: "Pipeline started for 10 stores", "store_014: 812,400 rows loaded", "Pipeline complete: 31,840,220 total rows in 642.8 seconds". INFO logs are what you read to understand what a pipeline did during a run.

WARNING signals something unexpected happened but the pipeline recovered and continued. Examples: "store_027: 12 rows sent to DLQ (invalid status)", "Rate limited by refunds API, waiting 15 seconds before retry", "Retry attempt 2 of 4 after connection timeout". Warnings should be investigated — they often indicate data quality issues or system instability that will eventually cause failures.

ERROR indicates a failure that requires attention. The pipeline may have continued by writing the failed record to a dead letter queue, or it may have aborted. Examples: "store_009: connection to warehouse lost after 5 retries", "Database constraint violation on silver.orders". Errors must be investigated and resolved.`,
          },
          {
            q: 'Q5. How would you handle an API that returns a different number of records on the same request when retried? How do you ensure your data is complete?',
            a: `            Different counts may reflect changing live data, eventual consistency, unstable pagination, filtering, incomplete responses, or another source-specific condition. Investigate the API contract rather than assuming a single cause.

For a data ingestion pipeline, a simple "retry if count does not match" strategy may never terminate on a changing API. Instead, I would use a different approach based on the nature of the data.

If the source contract supports it, use a fixed half-open UTC window [start, next-day start), avoiding gaps in sub-second timestamps. A window closing does not guarantee late or eventually consistent records have arrived. Choose a delay and overlapping reprocessing window from observed lateness and the provider's guarantees, and monitor for later arrivals.

If the API supports cursor-based pagination, check whether cursors provide snapshot consistency, expire, or permit resume. Fetch until no cursor remains, detect repeated cursors, and checkpoint only after the corresponding data is durably written. A cursor alone does not guarantee completeness or eliminate duplicates.

For completeness verification, reconcile against an authoritative total when available, ensuring both sides refer to the same window and snapshot. Investigate mismatches and re-fetch under a documented policy. A UNIQUE constraint on a stable external ID can suppress duplicate inserts, but DO NOTHING can hide legitimate updates; choose version-aware upsert or other semantics appropriate to the source. When there is no authoritative total or stable snapshot, state the remaining completeness uncertainty.`,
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
            q: 'Using a bare except: that swallows every exception, including the ones you need to see',
            a: 'A bare except: catches KeyboardInterrupt and SystemExit along with real bugs. Catch expected, specific exception types. At a top-level boundary, an except Exception can report a sanitized error and re-raise; continue only when an explicit recovery policy makes it safe.',
          },
          {
            q: 'Using a mutable default argument like def add_record(record, cache={})',
            a: 'The dict literal is created once, when the function is defined, and reused across every call — so cache silently accumulates records from unrelated calls instead of starting empty each time. Use cache: dict | None = None and create the dict inside the function body when it is None.',
          },
          {
            q: 'Opening files without a context manager and forgetting to close them',
            a: 'f = open(path); data = f.read() leaves the file handle open if an exception happens before f.close() runs, and a pipeline that opens thousands of files a night will eventually hit "too many open files". Always use with open(path) as f: — the file is closed automatically even if the block raises.',
          },
          {
            q: 'Comparing money values with float equality (amount == 380.00)',
            a: 'Floats cannot represent most decimal fractions exactly, so a computed amount can come out as 379.99999999999994 and silently fail an equality check that should have passed. Use the decimal.Decimal type for any monetary value, as Part 09’s Order model does, and never compare floats with ==.',
          },
          {
            q: 'Catching an exception and doing nothing with it (except Exception: pass)',
            a: 'This makes a real failure invisible — the pipeline appears to succeed while quietly dropping data. Re-raise unexpected failures; quarantine expected invalid records only when the data contract permits it, and track their count. A log message alone does not make an incomplete run successful.',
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

      {/* ── Error Library ─────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Error Library" />
        <SectionTitle>Errors You Will Hit — And Exactly Why They Happen</SectionTitle>

        {[
          {
            error: `MemoryError: Unable to allocate 5.8 GiB for array — pd.read_csv('store_014.csv') on a 6 GB file`,
            cause: 'Without chunksize, pandas materializes the result in memory; its footprint can be larger or smaller than the file. An allocation can fail due to process limits, available memory, or other resource constraints; swapping may also cause slowdowns.',
            fix: 'Use pd.read_csv(filepath, chunksize=100_000) to iterate over chunks, process them, and avoid retaining earlier chunks. Measure peak usage including parser and sink buffers. A bounded conversion to Parquet can improve repeated selective reads through projection and, when supported by the layout and statistics, predicate pushdown.',
          },
          {
            error: `requests.exceptions.JSONDecodeError: Expecting value: line 1 column 1 (char 0) — response.json() after a requests.get() call`,
            cause: 'The response body is not valid JSON — for example, an HTML error page, plain text, or an empty 204 response. A timeout generally raises a requests timeout exception instead of producing an empty response to parse.',
            fix: 'Check the expected status and response contract before parsing; raise_for_status() raises for HTTP 4xx and 5xx. Handle an expected empty response separately, and catch JSON decoding errors when appropriate. Avoid logging response bodies by default: they may contain credentials or personal data.',
          },
          {
            error: `StopIteration: generator raised StopIteration inside a generator function`,
            cause: 'A generator function contains a call to next() on another iterator without a default value, and that iterator is exhausted. In Python 3.7+, a StopIteration raised inside a generator is converted to a RuntimeError. This often happens when manually calling next() inside generator code instead of using a for loop.',
            fix: 'Replace manual next() calls inside generators with for loops: instead of value = next(some_iterator), use for value in some_iterator. If you genuinely need to get the next item once and stop, use: value = next(some_iterator, None) with a sentinel default, then check if value is None. Alternatively, wrap the next() call in a try/except StopIteration block.',
          },
          {
            error: `json.decoder.JSONDecodeError: Extra data: line 2 column 1 (char 47) — when parsing a JSON file`,
            cause: 'The file contains multiple JSON objects written one after another without a containing array — this is valid NDJSON (one object per line) but not valid JSON. json.loads() expects a single complete JSON document. Trying to parse an NDJSON file as a single JSON document fails because there is "extra data" after the first complete object.',
            fix: 'NDJSON files must be parsed line by line: with open(filepath) as f: for line in f: record = json.loads(line.strip()). Do not use json.load(f) or json.loads(f.read()) on NDJSON files. Alternatively, use pandas: pd.read_json(filepath, lines=True) reads NDJSON files correctly. Always clarify whether a .json file is a single JSON document or NDJSON before choosing the parsing approach.',
          },
          {
            error: `Expected log messages do not appear in the configured destination`,
            cause: 'Logger and handler levels, propagation, missing handlers, or the collection system can filter or redirect messages. Python may use its lastResort handler for WARNING and higher when no handler handles a record; messages are not invariably silently discarded.',
            fix: 'Configure setup_pipeline_logging() early, inspect logger and handler levels and propagation, and verify both local emission and collection/retention. Avoid duplicate handlers when setup runs more than once, and do not send secrets or raw sensitive records to logs.',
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

      <DEWorkshop title="Build a transform you can test without the network"
        objective="Separate parsing, validation and business transformation from I/O, then account for rejected records."
        prerequisites="Python functions, dictionaries, exceptions and iterators. Review the Python track first if these are unfamiliar.">
        <p>
          If those foundations are new, review <a href="/learn/python/functions">Python functions</a>,
          <a href="/learn/python/dictionaries"> dictionaries</a>,
          <a href="/learn/python/exception-handling"> exception handling</a>, and
          <a href="/learn/python/iterators-iterables"> iterators</a> before working
          through this exercise.
        </p>
        <p>Start with a pure function: the same input produces the same output and no external write. That lets you test the difficult rules without depending on an API, database or scheduler. Keep rejected records observable rather than silently ignoring exceptions.</p>
        <WorkshopCode language="python" expectedOutput={"accepted=2 rejected=1 total_minor=1250"}>{`def normalize(raw):
    if not isinstance(raw.get("id"), str) or not raw["id"]:
        raise ValueError("missing id")
    amount = raw.get("amount_minor")
    if type(amount) is not int or amount < 0:
        raise ValueError("invalid amount_minor")
    return {"id": raw["id"], "amount_minor": amount}

raw_rows = [{"id": "a", "amount_minor": 1000},
            {"id": "b", "amount_minor": 250},
            {"id": "c", "amount_minor": "unknown"}]
accepted, rejected = [], []
for raw in raw_rows:
    try:
        accepted.append(normalize(raw))
    except ValueError as error:
        rejected.append({"record": raw, "reason": str(error)})
assert len(raw_rows) == len(accepted) + len(rejected)
print(f"accepted={len(accepted)} rejected={len(rejected)} "
      f"total_minor={sum(row['amount_minor'] for row in accepted)}")`}</WorkshopCode>
        <p>Using type(amount) is int deliberately rejects booleans, which Python otherwise treats as integers. The example fixes one source contract: amounts are integer minor units in one known currency. It does not infer units from value size. For a real stream, yield normalized rows and write rejected records to bounded durable storage instead of keeping both lists forever.</p>
        <h3>Practice: extend the contract</h3>
        <p>Add a required currency, a maximum amount and a test for each failure. Decide whether a negative amount is invalid or represents a refund in your chosen domain.</p>
        <WorkshopAnswer>
          <p>Use separate payment and refund semantics or an explicitly signed amount contract. Tests should cover zero, the maximum, one value above it, missing fields and an unexpected type. A broad except Exception that continues silently would hide programming defects and source failures. Catch expected validation failures at the record boundary; fail the run on unavailable storage or corrupted shared configuration.</p>
          <p>Completion evidence: show the conservation check, rejection reasons and repeatable tests. Keep credentials and live network calls out of unit tests.</p>
        </WorkshopAnswer>
        <p>Reference: <a href="https://docs.python.org/3/library/unittest.html">Python unittest</a>. Continue to <a href="/learn/data-engineering/batch-pipeline-from-scratch">a complete batch pipeline</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Use pd.read_csv(chunksize=100_000) when the full data does not fit comfortably, or use PyArrow datasets for selective reads. Measure actual peak memory, including parsing, transformation and sink buffers; chunking alone is not a fixed memory guarantee.',
        'API calls need three things beyond a simple GET: authentication read from environment variables (never hardcoded), pagination that follows the API’s cursor or next-URL, and rate-limit handling that respects 429 responses. This lesson covers the minimum version — Lesson 18 covers all three in much more depth.',
        'Distinguish transient from permanent errors before deciding whether to retry. Transient errors (timeouts, 503, connection reset) should be retried with exponential backoff and jitter. Permanent errors (validation failures, 401, 404) should fail immediately — retrying wastes time and can cause harm.',
        'Exponential backoff with jitter prevents thundering herds: multiple pipeline instances that fail simultaneously retry at slightly different times, spreading load instead of all hitting the recovered system at once.',
        'Structured logging (JSON output with defined fields) makes logs easier to search and alert on when collection is configured. Include a run_id and relevant metrics where appropriate. Protect sensitive data and secrets; print output may be captured but lacks structured context.',
        'Generators (functions using yield) can avoid materializing whole collections. Chain them into lazy pipelines, but bound reader, batch and sink buffers and measure peak memory; retained objects and individual records can still be large.',
        'Read secrets from environment variables or cloud secret managers, validated through a settings class like Pydantic’s BaseSettings. Fail loudly on missing required config at startup, rather than failing mysteriously deep inside the pipeline later.',
        'Separate business logic from I/O. Pure transformation functions take data in, return data out, with no file reads or database connections. These are trivially unit-testable. I/O functions are thin wrappers. Orchestration wires them together.',
        'Pydantic models validate and parse data at the boundary between external systems and your pipeline. Type hints alone document intent but do not enforce it at runtime — Pydantic (or an equivalent) is what actually rejects bad data on the way in.',
        'A quarantine or dead letter queue can isolate expected bad records when the data contract permits partial processing. Count and reconcile rejections, protect stored data, make the run outcome explicit, and fail on shared-system or quarantine failures rather than silently discarding data.',
      ]} />

      <HighlightBox>
        <SubSubTitle>Official references for further study</SubSubTitle>
        <Para>
          Review <a href="https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html">pandas CSV reading</a>,{' '}
          <a href="https://arrow.apache.org/docs/python/dataset.html">PyArrow datasets</a>,{' '}
          <a href="https://requests.readthedocs.io/en/latest/user/quickstart/">Requests response handling</a>,{' '}
          <a href="https://docs.python.org/3/library/logging.html">Python logging</a>,{' '}
          <a href="https://docs.pydantic.dev/latest/concepts/validators/">Pydantic validators</a>, and{' '}
          <a href="https://www.psycopg.org/docs/usage.html#with-statement">Psycopg transactions</a>.
          Consult the documentation for the versions actually installed in your environment.
        </Para>
      </HighlightBox>


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 15 covers SQL at the data engineering level — window functions, complex CTEs, deduplication patterns, and the advanced queries that every real DE interview actually tests.
        </p>
        <Link href="/learn/data-engineering/sql-for-de" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 15 → SQL for Data Engineers — Beyond the Basics
        </Link>
      </div>
    </LearnLayout>
  )
}
