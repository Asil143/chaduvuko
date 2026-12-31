import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Data Vault 2.0 — Data Engineering | Chaduvuko',
  description: 'Data Vault 2.0 from first principles — hubs, links, and satellites, hash keys, loading patterns, Business Vault, PIT tables, and when Data Vault beats dimensional modelling.',
}

const SectionTag = ({ text }: { text: string }) => (
  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 10 }}>{text}</div>
)
const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ fontSize: 'clamp(20px,2.5vw,28px)', fontWeight: 900, letterSpacing: '-1px', color: 'var(--text)', marginBottom: 18, fontFamily: 'var(--font-display)', lineHeight: 1.2 }}>{children}</h2>
)
const SubTitle = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{ fontSize: 'clamp(16px,1.8vw,20px)', fontWeight: 700, letterSpacing: '-0.3px', color: 'var(--text)', marginBottom: 12, fontFamily: 'var(--font-display)' }}>{children}</h3>
)
const SubSubTitle = ({ children }: { children: React.ReactNode }) => (
  <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>{children}</h4>
)
const Para = ({ children }: { children: React.ReactNode }) => (
  <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.9, marginBottom: 20 }}>{children}</p>
)
const CodeBox = ({ children, label }: { children: string; label?: string }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 6, fontFamily: 'var(--font-mono)' }}>{label}</div>}
    <pre style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '18px 22px', overflowX: 'auto', fontSize: 13, lineHeight: 1.9, color: 'var(--text)', fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap' }}>
      <code>{children}</code>
    </pre>
  </div>
)
const Output = ({ children }: { children: string }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--muted)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 6, fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ opacity: 0.6 }}>▸</span> output
    </div>
    <pre style={{ background: 'transparent', border: '1px dashed var(--border)', borderRadius: 10, padding: '14px 22px', overflowX: 'auto', fontSize: 13, lineHeight: 1.8, color: 'var(--muted)', fontFamily: 'var(--font-mono)', margin: 0, whiteSpace: 'pre-wrap' }}>
      <code>{children}</code>
    </pre>
  </div>
)
const Divider = () => <div style={{ borderTop: '1px solid var(--border)', margin: '52px 0' }} />
const HighlightBox = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 24 }}>{children}</div>
)
const TryThis = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'rgba(123,97,255,0.06)', border: '1px solid rgba(123,97,255,0.25)', borderRadius: 10, padding: '16px 20px', marginBottom: 24, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
    <span style={{ fontSize: 16, flexShrink: 0, lineHeight: 1.5 }}>⌨️</span>
    <div>
      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent2)', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 6, fontFamily: 'var(--font-mono)' }}>Try this yourself</div>
      <div style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.75 }}>{children}</div>
    </div>
  </div>
)

interface TableRow { [key: string]: string }
interface CompareTableProps { headers: { label: string; color?: string }[]; rows: TableRow[]; keys: string[] }
const CompareTable = ({ headers, rows, keys }: CompareTableProps) => (
  <div style={{ overflowX: 'auto', marginBottom: 28 }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, lineHeight: 1.6 }}>
      <thead><tr>{headers.map((h, i) => (
        <th key={h.label} style={{ padding: '10px 16px', textAlign: 'left', fontSize: i === 0 ? 10 : 11, fontWeight: 700, letterSpacing: i === 0 ? '.12em' : '.06em', textTransform: 'uppercase', color: h.color ?? 'var(--muted)', fontFamily: 'var(--font-mono)', borderBottom: h.color ? `2px solid ${h.color}` : '1px solid var(--border)', background: h.color ? `${h.color}08` : 'var(--bg2)', minWidth: i === 0 ? 120 : 140 }}>{h.label}</th>
      ))}</tr></thead>
      <tbody>{rows.map((row, i) => (
        <tr key={i} style={{ background: i % 2 === 0 ? 'var(--surface)' : 'var(--bg2)' }}>{keys.map((k, ki) => (
          <td key={k} style={{ padding: '10px 16px', color: ki === 0 ? 'var(--muted)' : 'var(--text)', fontSize: ki === 0 ? 11 : 13, fontFamily: ki === 0 ? 'var(--font-mono)' : 'inherit', fontWeight: ki === 0 ? 700 : 400, textTransform: ki === 0 ? 'uppercase' : 'none', letterSpacing: ki === 0 ? '.06em' : 'normal', borderBottom: '1px solid var(--border)', borderLeft: ki > 0 && headers[ki]?.color ? `2px solid ${headers[ki].color}40` : ki > 0 ? '1px solid var(--border)' : 'none', verticalAlign: 'top' }}>{row[k]}</td>
        ))}</tr>
      ))}</tbody>
    </table>
  </div>
)

export default function DataVaultModule() {
  return (
    <LearnLayout
      title="Data Vault 2.0"
      description="Hubs, links, and satellites from first principles — hash keys, loading patterns, Business Vault, PIT tables, and when to choose Data Vault over dimensional modelling."
      section="Data Engineering — Lesson 39"
      readTime="60 min"
    >

      {/* ── Part 01 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — What Data Vault Is and Why It Exists" />
        <SectionTitle>Data Vault 2.0 — Designed for Multi-Source Integration and Traceability</SectionTitle>

        <Para>
          Data Vault is a data modelling methodology invented by Dan Linstedt in
          the early 2000s and formalised as version 2.0 in 2013. It was designed
          for           enterprise integration — loading data from multiple heterogeneous
          source systems, adapting the integration model to source change, and
          retaining traceable history under explicit capture, correction,
          access, and retention policies. A Data Vault design can support
          auditability; it cannot prove that every source event was captured,
          retained, or legally available.
        </Para>

        <Para>
          Data Vault is not a replacement for dimensional modelling. It occupies
          an integration approach commonly arranged in layers: a Raw Vault
          records source-aligned keys, relationships, and descriptive payload;
          a Business Vault may apply governed derivations; and information marts
          shape data for consumers, often using dimensional models. The exact
          layers, persistence choices, and append-only guarantees are design
          decisions. Staging coverage, source retention, privacy controls, and
          replayability determine what history can actually be reconstructed.
        </Para>

        <HighlightBox>
          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font-display)', marginBottom: 16 }}>
            The three problems Data Vault solves that dimensional modelling handles poorly
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {[
              { problem: 'Multiple sources with conflicting keys', color: '#4285f4', detail: 'Source-qualified business keys can distinguish identical identifiers from different systems. A dimensional model can also support this with an explicit source-key mapping; the chosen identity rules must be documented.' },
              { problem: 'Frequent source schema changes', color: '#7b61ff', detail: 'A new source attribute can be modeled in a satellite, but source contracts, transformations, and consumers still need coordinated schema changes and tests.' },
              { problem: 'Historical traceability', color: '#f97316', detail: 'Load timestamps, source identifiers, and business keys can support auditability when captured and retained according to an approved policy. Data Vault does not preserve every value forever by itself.' },
            ].map((item) => (
              <div key={item.problem} style={{ background: 'var(--bg2)', border: `1px solid ${item.color}25`, borderLeft: `3px solid ${item.color}`, borderRadius: 8, padding: '14px 16px' }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: item.color, fontFamily: 'var(--font-display)', marginBottom: 6 }}>{item.problem}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>{item.detail}</div>
              </div>
            ))}
          </div>
        </HighlightBox>

        <Callout type="info">
          Data Vault is used in some large, multi-source and governance-heavy
          environments, but adoption varies by organization and implementation.
          It is not a regulatory-compliance control by itself, and a startup or
          single-source platform is not automatically a poor fit if its
          requirements justify the model. Compare integration, query, delivery,
          team, retention, and audit needs rather than assuming industry or
          company size determines the answer.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 02 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — The Three Table Types" />
        <SectionTitle>Hubs, Links, and Satellites — The Building Blocks</SectionTitle>

        <Para>
          The core Raw Vault structures are Hubs, Links, and Satellites. Each
          has a distinct modeling role, while specialized satellite patterns
          (including effectivity and multi-active designs) add key and time
          semantics for particular data shapes. Physical columns, constraints,
          and loading behavior vary by platform and chosen standard.
        </Para>

        <Para>
          The three-way split is not arbitrary — it follows directly from the
          fact that a business entity has three parts that change at
          different rates. The identifier itself (a customer ID,
          an order ID) is usually treated as stable within its declared
          source/business-key contract, but source corrections, reuse, and
          namespace changes must be considered. Which other entities that identifier is
          connected to may change as business rules evolve — an order can be
          reassigned to a different store, or an employee can move department.
          Descriptive detail attached to that identifier — a customer's city,
          tier, or phone number — can change too. Whether to retain every
          captured version, and for how long, is a history and governance
          policy rather than an automatic guarantee of the model.
          Data Vault gives each of those three change rates its own table
          type, so an attribute change need not rewrite the key or relationship
          structures; correction, deletion, and identity-resolution workflows
          still need explicit treatment.
        </Para>

        <Para>
          Hubs isolate the identifier: a hub row records only that a business
          key exists, when it was first seen, and which source reported it —
          nothing about the entity itself. Links record the relationships
          between business keys, kept separate because relationships can
          change while declared key identity remains stable under its
          contract. Source corrections, reuse, and identity resolution can
          still require explicit handling. Satellites commonly absorb
          descriptive, contextual attributes that change over time. The three
          structures below describe common roles; implementations vary. Each
          structure should be designed to load independently where possible,
          with shared keys, checks, and operational constraints made explicit.
        </Para>

        <SubSubTitle>Hub — records that a business key exists, nothing more</SubSubTitle>

        <Para>
          The hub below is deliberately sparse, and that sparseness is the
          entire point. It shows two rows that might represent the very same
          real customer, arriving under two different identifiers. Whether
          those identifiers are source-local or enterprise-wide is an identity
          contract, not something the hash can decide. The hub doesn't resolve
          that identity by itself: it records the declared business key and
          metadata; a governed mapping or same-as relationship can reconcile
          '4201938' with 'USR-42019' later (Part 05).
        </Para>

        <CodeBox label="Table type 1: HUB — rules and structure">{`        Purpose:  Records the existence of a declared business-key identity.
        Rule:     Commonly stores a hash key, business key and load metadata; no
                  descriptive payload belongs in the Hub.
        Columns:  hub_[entity]_hk   BINARY or text  ← deterministic hash per contract
                  [entity]_bk       VARCHAR         ← declared business key
                  load_dts          TIMESTAMPTZ     ← when first loaded
                  record_source     VARCHAR         ← source/capture provenance

HUB_CUSTOMER:
  hub_customer_hk       customer_bk  load_dts                  record_source
  SHA256(encode(...))   '4201938'    2026-03-17 06:00 UTC      freshcart_orders_db
  SHA256(encode(...))   'USR-42019'  2026-03-17 07:00 UTC      loyalty_app

The encoded input must follow one documented contract. For source-local keys,
include the source namespace; for a governed enterprise key, use that key and
reconcile source identifiers explicitly. Hashing alone cannot tell whether
these rows identify one real customer.`}</CodeBox>

        <Para>
          Notice what's missing: no name, no email, no city. That absence is
          those are payload attributes, normally placed in Satellites so they
          can be captured and governed independently from identity. A
          particular implementation may add technical metadata or specialized
          structures, but putting mutable descriptive payload in a Hub changes
          its purpose and update contract.
        </Para>

        <SubSubTitle>Link — records a relationship between two or more hubs</SubSubTitle>

        <Para>
          A link models a relationship between two or more business keys as
          its own concept, distinct from either key. If a relationship ends
          or is replaced, an effectivity satellite or another explicit
          lifecycle model can record that fact without pretending the link
          hash itself carries a business-valid interval. The link below records
          a source-observed relationship and its load metadata, independent
          of payload satellites attached to its hubs.
        </Para>

        <CodeBox label="Table type 2: LINK — rules and structure">{`Purpose:  Records the relationship between two or more entities.
Rule:     ONLY hub hash keys + metadata. No descriptive attributes.
Columns:  lnk_[rel]_hk       CHAR(32) PK   ← hash of combined hub HKs
          hub_[entity_1]_hk  CHAR(32)      ← FK to hub 1
          hub_[entity_2]_hk  CHAR(32)      ← FK to hub 2
          load_dts           TIMESTAMPTZ
          record_source      VARCHAR

LNK_ORDER_CUSTOMER:
  lnk_hk              hub_order_hk        hub_customer_hk      load_dts
  HASH(encode(...))   HK_freshcart_order HK_freshcart_customer 2026-03-17 ...`}</CodeBox>

        <Para>
          Structurally a link resembles a hub in its separation from descriptive
          payload, but its
          hash key is a composite, built from the hub keys it connects rather
          than a single business key. That composite is computable the
          instant both business keys are known, which is exactly what lets a
          link load in parallel with the hubs it references instead of
          waiting for sequence allocation. This does not remove the need for
          referential checks, uniqueness/concurrency controls, source
          deduplication, or a load order where the chosen platform requires it.
        </Para>

        <SubSubTitle>Satellite — payload history under a defined capture contract</SubSubTitle>

        <Para>
          Everything left over — everything that actually describes an
          entity rather than merely identifying it or connecting it to
          something else — is commonly modeled in a satellite. A common
          pattern keeps source-specific payloads separate so each source's
          captured changes remain distinguishable. Other splits may follow
          rate of change, security, ownership, or payload shape. Simultaneous
          valid values require a multi-active pattern with child-dependent
          key columns.
        </Para>

        <CodeBox label="Table type 3: SATELLITE — rules and structure">{`        Purpose:  Stores payload related to a Hub or Link under a defined history contract.
        Pattern:  Often source-aligned; may also split payload by rate, security,
                  ownership or other modeling needs. Use a child-dependent key for
                  multi-active records.
        Columns:  parent_hk          BINARY/text    ← parent Hub or Link key
                  load_dts           TIMESTAMPTZ    ← when this version was loaded
                  effective_from     TIMESTAMPTZ    ← optional business-effective time
                  hashdiff           BINARY/text    ← deterministic payload fingerprint
                  record_source      VARCHAR        ← source/capture provenance
                  [payload attributes]
                  end/current state may be stored or derived by the implementation

        SAT_CUSTOMER_ORDERS_DB (source-aligned illustrative satellite):
          parent_hk  load_dts           effective_from  city     tier  record_source
          HK...      2024-01-15 06:00   2024-01-15      Seattle  silver orders_db
          HK...      2026-02-02 06:00   2026-02-01      Austin   silver orders_db

SAT_CUSTOMER_LOYALTY_APP (from loyalty app — separate satellite):
          parent_hk  load_dts           effective_from  city     loyalty_points record_source
          HK...      2024-03-01 09:00   NULL            Seattle  4200           loyalty_app

        Load time and optional business-effective time answer different questions.
        This sample does not imply the warehouse observed each source state on its
        business-effective date.`}</CodeBox>
                <Output>{`Source-aligned satellites can preserve captured source states.
        They do not automatically reconcile identity, resolve conflicts, or guarantee
        complete history unless capture and retention contracts provide it.`}</Output>

        <Para>
          Keeping competing source payloads distinct can make later comparison
          and lineage clearer. It does not by itself establish which source is
          authoritative, prove that the two keys describe the same entity, or
          preserve a value the ingestion process never captured. Define
          reconciliation, source ownership, correction, and retention rules
          explicitly in downstream models and governance.
        </Para>
      </section>

      <Divider />

      {/* ── Part 03 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Hash Keys" />
        <SectionTitle>Hash Keys — Deterministic Identity and Parallel-Load Trade-offs</SectionTitle>

        <Para>
          Hash keys are deterministic when every load uses the same canonical
          inputs, encoding, algorithm, and output representation. They remove
          sequence allocation as a dependency between processes, but do not
          make every table load independent: source deduplication, uniqueness
          enforcement, parent-key validation, transaction isolation, and
          platform constraints still matter. A hash is a compact identifier,
          not proof of identity, uniqueness, privacy, or collision impossibility.
        </Para>

        <SubSubTitle>The algorithm, normalisation, and NULL-handling rules</SubSubTitle>
        <CodeBox label="Hash key standard — algorithm, normalisation, NULL handling">{`        ALGORITHM AND OUTPUT:
          MD5 (128-bit), SHA-1 (160-bit), and SHA-256 (256-bit) are supported
          by common implementations. Choose an algorithm and byte/text encoding
          as part of the vault contract; changing them is a migration.
          MD5/SHA-1 are not cryptographically collision-resistant. SHA-256 lowers
          collision risk, but no hash proves that two inputs are the same entity.
          A hash of a predictable ID is not anonymization; low-entropy values can
          be guessed. Apply access, retention, and privacy controls to source keys.

        CANONICALIZATION (business decision, not a universal rule):
          Do not uppercase or trim by default. Apply only transformations the source
          key contract says preserve identity. If case or whitespace is meaningful,
          normalizing it merges distinct keys. Document Unicode normalization,
          locale/case rules, type conversion, whitespace, and null semantics.

        UNAMBIGUOUS COMPOSITE ENCODING:
          Naive concatenation can collide before hashing:
            ('ab', 'c') and ('a', 'bc') both become 'abc'.
          A delimiter alone is unsafe if it can occur in values or NULL is ambiguous.
          Use a specified length-prefix, escaped encoding, or canonical typed format.
          Hash only after the tuple has an unambiguous canonical representation.

        IDENTITY SCOPE:
          Source-local key: encode both source namespace and business key.
          Enterprise-wide key: encode the governed enterprise key consistently.
          Do not assume two sources' equal-looking values represent the same entity.
          Hashing cannot perform entity resolution; model mappings/same-as relations.

        NULL AND EMPTY:
          Preserve distinctions required by the data contract. Do not silently map
          NULL, empty string, 'N/A', or a literal sentinel to the same input.
          Encode a presence/type marker or use a canonical typed serialization.

        HASHDIFF (payload change detection):
          Hash the ordered, versioned set of payload columns using the same safe
          canonical encoding. NULL, empty, type, and normalization rules are explicit.
          If the payload hash changes: load a new version according to the satellite
          contract. If unchanged: a new version may be skipped.
          Exclude load timestamps; include business-effective values only when they
          are payload and the chosen change-detection semantics require them.
          Version the hashdiff definition when columns or canonicalization change.`}</CodeBox>

        <SubSubTitle>The Python reference implementation</SubSubTitle>
        <CodeBox label="Python reference — typed canonical encoding and namespaced identity">{`import hashlib
import json

def canonical_bytes(value):
    # JSON distinguishes null from "", uses an explicit array order, and
    # escapes embedded delimiters. Production contracts must also fix types,
    # Unicode policy, numeric representation, and serializer compatibility.
    return json.dumps(
        value, ensure_ascii=False, separators=(",", ":"), allow_nan=False
    ).encode("utf-8")

def hub_hk(source_namespace, business_key):
    # Source-local identity: equal IDs from different systems stay distinct.
    payload = canonical_bytes(["hub-v1", source_namespace, business_key])
    return hashlib.sha256(payload).hexdigest()

def link_hk(*hub_hks):
    # Preserve endpoint order according to the relationship definition.
    payload = canonical_bytes(["link-v1", *hub_hks])
    return hashlib.sha256(payload).hexdigest()

def sat_hashdiff(**attrs):
    # Explicit field ordering makes a changed schema/contract reviewable.
    payload = canonical_bytes(["sat-v1", [
        [name, attrs[name]] for name in sorted(attrs)
    ]])
    return hashlib.sha256(payload).hexdigest()

assert hub_hk("crm", "42") == hub_hk("crm", "42")
assert hub_hk("crm", "42") != hub_hk("erp", "42")
assert hub_hk("crm", None) != hub_hk("crm", "")`}</CodeBox>
        <Para>
          This is a teaching reference, not a universal Data Vault hashing
          standard. Production implementations must pin serializer behavior,
          supported value types, Unicode and numeric normalization, field
          ordering, source namespace, and algorithm. Keep the original business
          key and provenance where policy allows; the hash alone is not
          reversible and cannot explain the identity decision.
        </Para>

        <SubSubTitle>How deterministic keys can reduce load dependencies</SubSubTitle>
        <CodeBox label="Independent key computation and remaining load constraints">{`Hub, Link, and Satellite writers can compute keys from a shared,
versioned canonicalization contract. No centralized sequence is required.

Simultaneously (all from stg_orders):
  hub_customer:      hub_hk = HASH(encode(['hub-v1', source, customer_id]))
  lnk_order_cust:    lnk_hk = HASH(encode(['link-v1', order_hk, customer_hk]))
  sat_order_details: parent_hk = order_hk; hashdiff = HASH(encode(payload))
Hashes remove sequence assignment as a dependency.
Still coordinate or validate:
  - duplicate source rows and retry/idempotency behavior
  - unique-key races and transaction isolation
  - hub/link/satellite referential integrity
  - platform-specific FK enforcement and load constraints
Independent computation enables parallelism; it does not guarantee
unconstrained parallel writes or correct identity.`}</CodeBox>

        <TryThis>
          Define whether case, whitespace, source namespace, NULL, and empty
          string are meaningful for a business key before hashing it. Then test
          representative pairs: values that must match should encode equally;
          values that must remain distinct should produce different encodings.
          Do not normalize merely to make hashes match.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 04 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — Loading Patterns" />
        <SectionTitle>Loading Hubs, Links, and Satellites — The Exact Patterns</SectionTitle>

        <SubSubTitle>Hub loading — idempotent insert under an explicit identity contract</SubSubTitle>
        <Para>
          The following examples use PostgreSQL syntax and JSONB array
          serialization to make tuple boundaries and NULL explicit. Production
          systems must pin their serializer and hash configuration across all
          writers. This `md5(text)` is illustrative, not a recommendation for
          security; hashing business identifiers does not anonymize them.
        </Para>
        <CodeBox label="PostgreSQL illustration — idempotent source-qualified Hub load">{`HUB LOADING (illustrative PostgreSQL):
  1. Keep the declared identity and source namespace stable.
  2. Enforce uniqueness for the chosen hash key in the database.
  3. Keep first-observed load metadata; do not update it on a retry.

  INSERT INTO raw_vault.hub_customer
      (hub_customer_hk, customer_bk, load_dts, record_source)
  SELECT DISTINCT
      MD5(jsonb_build_array(
          'hub-v1', 'freshcart_orders_db', customer_id::text
      )::text),
      customer_id::VARCHAR,
      CURRENT_TIMESTAMP,
      'freshcart_orders_db'
  FROM staging.stg_orders
  WHERE customer_id IS NOT NULL
  ON CONFLICT (hub_customer_hk) DO NOTHING;

The conflict action is appropriate only after defining how to handle
same-hash/different-business-key anomalies; monitor and report those instead
of treating every conflict as harmless.`}</CodeBox>

        <SubSubTitle>Link loading — relationship identity and separate lifecycle semantics</SubSubTitle>
        <CodeBox label="PostgreSQL illustration — source-qualified Link identities">{`LINK LOADING (illustrative PostgreSQL):
  1. Hash the relationship endpoints in their defined order.
  2. Apply the same Hub-key contract used by Hub loads.
  3. Validate parent existence as required by platform constraints.

  INSERT INTO raw_vault.lnk_order_customer
      (lnk_order_customer_hk, hub_order_hk, hub_customer_hk, load_dts, record_source)
  SELECT DISTINCT
      MD5(jsonb_build_array(
          'link-v1',
          MD5(jsonb_build_array('hub-v1', 'freshcart_orders_db', order_id::text)::text),
          MD5(jsonb_build_array('hub-v1', 'freshcart_orders_db', customer_id::text)::text)
      )::text),
      MD5(jsonb_build_array('hub-v1', 'freshcart_orders_db', order_id::text)::text),
      MD5(jsonb_build_array('hub-v1', 'freshcart_orders_db', customer_id::text)::text),
      CURRENT_TIMESTAMP,
      'freshcart_orders_db'
  FROM staging.stg_orders
  WHERE order_id IS NOT NULL AND customer_id IS NOT NULL
  ON CONFLICT (lnk_order_customer_hk) DO NOTHING;

EFFECTIVITY SATELLITE (for relationship end dates):
  A Link's hash identifies its endpoint combination; it does not encode when
  the relationship is business-effective. When source evidence says an
  assignment ended, capture that state with the selected effectivity design:

  SAT_EMP_DEPT_EFFECTIVITY:
    lnk_hk   load_dts      effective_from   is_active
    HK_1     2024-01-01    2024-01-01       TRUE
    HK_1     2026-03-02    2026-02-28       FALSE

  Load time and business-effective time are separate. A later source
  correction may change the interpreted interval without deleting the Link.
  Exact handling depends on the source's change/deletion signals and
  correction policy.`}</CodeBox>

        <SubSubTitle>Satellite loading, step 1-2 — compare a canonical payload fingerprint</SubSubTitle>
        <CodeBox label="PostgreSQL illustration — begin transaction and stage changed payloads">{`-- Run this block and the following block on the SAME connection.
-- Step 1: compute hashdiff from a fixed, typed payload tuple.
-- jsonb_build_array preserves NULL vs empty and avoids delimiter ambiguity.
BEGIN;
        -- This example accepts at most one observation per parent in a batch.
        -- Do not collapse multiple meaningful changes without an explicit policy.
        DO $$
        BEGIN
            IF EXISTS (
                SELECT customer_id::text FROM staging.stg_customers
                WHERE customer_id IS NOT NULL
                GROUP BY customer_id::text HAVING COUNT(*) > 1
            ) THEN
                RAISE EXCEPTION 'Multiple observations for a customer need ordered processing';
            END IF;
            IF EXISTS (
                SELECT hub_customer_hk FROM raw_vault.sat_customer_orders_db
                WHERE load_end_dts IS NULL
                GROUP BY hub_customer_hk HAVING COUNT(*) > 1
            ) THEN
                RAISE EXCEPTION 'Multiple current satellite rows need repair';
            END IF;
        END $$;
CREATE TEMP TABLE changed_rows ON COMMIT DROP AS
WITH staged AS (
    SELECT
        MD5(jsonb_build_array(
            'hub-v1', 'freshcart_orders_db', customer_id::text
        )::text)                                AS hub_customer_hk,
        city, tier, phone_masked,
        MD5(
            jsonb_build_array(
                'sat-customer-orders-v1', city, tier, phone_masked
            )::text
        )                                       AS hashdiff,
        CURRENT_TIMESTAMP                       AS load_dts,
        'freshcart_orders_db'                   AS record_source
    FROM staging.stg_customers
    WHERE customer_id IS NOT NULL
),
-- Step 2: illustration assumes one serialized writer per parent key and
-- an end-dated satellite. Production concurrency control is platform-specific.
changed AS (
    SELECT s.*
    FROM staged s
    LEFT JOIN (
        SELECT DISTINCT ON (hub_customer_hk) hub_customer_hk, hashdiff
        FROM raw_vault.sat_customer_orders_db
        WHERE load_end_dts IS NULL
        ORDER BY hub_customer_hk, load_dts DESC
    ) cur ON s.hub_customer_hk = cur.hub_customer_hk
    WHERE cur.hub_customer_hk IS NULL      -- new entity
       OR s.hashdiff <> cur.hashdiff       -- payload changed
)
SELECT * FROM changed;`}</CodeBox>

        <SubSubTitle>Satellite loading, step 3-4 — choose append-only or end-dated history</SubSubTitle>
        <Para>
          These two choices must not be conflated. The next SQL demonstrates an
          end-dated convenience design: it updates the prior row's
          <code> load_end_dts</code> and inserts a successor. The payload
          history is retained, but the table is not physically insert-only.
          If strict append-only storage is required, insert observations only
          and derive intervals/current rows in a view or downstream model.
          Corrections, late arrivals, and concurrent loads need explicit,
          tested policy in either design. The two SQL blocks below are one
          illustrative transaction and must run on the same connection.
        </Para>
        <CodeBox label="End-dated satellite illustration — update interval metadata and insert successor">{`-- End-dated variant: perform steps atomically and serialize writes per
-- parent key (or use an equivalent platform-safe concurrency strategy).
-- CURRENT_TIMESTAMP is the transaction start time in PostgreSQL. If it is
-- not strictly later than the current version, fail instead of creating an
-- invalid interval. Reconcile or retry under the agreed timestamp policy.
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM changed_rows s
        JOIN raw_vault.sat_customer_orders_db cur
          ON s.hub_customer_hk = cur.hub_customer_hk
         AND cur.load_end_dts IS NULL
        WHERE s.load_dts <= cur.load_dts
    ) THEN
        RAISE EXCEPTION 'Non-increasing load time needs reconciliation';
    END IF;
END $$;
-- Step 3: expire the prior current row for changed parent keys.
UPDATE raw_vault.sat_customer_orders_db
SET load_end_dts = CURRENT_TIMESTAMP
WHERE hub_customer_hk IN (SELECT DISTINCT hub_customer_hk FROM changed_rows)
  AND load_end_dts IS NULL;

-- Step 4: insert a new version. Business-effective time, if supplied,
-- belongs in a separate column and is not inferred from load_dts.
INSERT INTO raw_vault.sat_customer_orders_db
    (hub_customer_hk, load_dts, load_end_dts, hashdiff, record_source,
     city, tier, phone_masked)
SELECT hub_customer_hk, load_dts, NULL, hashdiff, record_source,
       city, tier, phone_masked
FROM changed_rows;

COMMIT;

STRICT APPEND-ONLY ALTERNATIVE:
  Insert each captured observation with load_dts and hashdiff.
  Derive the next load timestamp with LEAD(load_dts) OVER
    (PARTITION BY parent_hk ORDER BY load_dts) for as-loaded intervals.
  A late-arriving correction changes the derived timeline; preserve its
  arrival metadata and document whether consumers see corrected or as-known
  history. Use a separate bitemporal model when both timelines are required.`}</CodeBox>
        <Output>{`SATELLITE LOADING RULES (recap):
1. Define source, parent key, payload columns and canonical hashdiff rules.
2. Keep load time separate from optional business-effective time.
3. Choose immutable append-only rows or an explicitly end-dated variant.
4. Handle duplicate, late, corrected and concurrent input intentionally.
5. Source-aligned satellites are common, not the only valid split.`}</Output>
      </section>

      <Divider />

      {/* ── Part 05 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — The Full Architecture" />
        <SectionTitle>From Source to Information Mart — Integration and Delivery Layers</SectionTitle>

        <SubSubTitle>Source through Raw Vault — captured integration history with explicit limits</SubSubTitle>
        <CodeBox label="Source, Staging, and Raw Vault layers">{`SOURCE SYSTEMS
  FreshCart Orders DB    Loyalty App    Finance System    Logistics Partner

▼ Extract → Stage (typed landing, canonical keys, provenance and capture metadata)

STAGING AREA (persistence/replay policy is implementation-specific)
  stg_orders_db    stg_loyalty_app    stg_finance    stg_logistics

▼ Load in parallel where constraints and orchestration permit

RAW VAULT (persistent integration history)
  Hubs:        HUB_CUSTOMER, HUB_ORDER, HUB_STORE, HUB_PRODUCT
  Links:       LNK_ORDER_CUSTOMER, LNK_ORDER_STORE, LNK_ORDER_PRODUCT
  Satellites:  SAT_CUSTOMER_ORDERS_DB, SAT_CUSTOMER_LOYALTY_APP
               SAT_ORDER_ORDERS_DB, SAT_STORE_LOGISTICS

  Typical intent: preserve source-aligned observations and technical lineage.
  Payload rows may be append-only, or interval metadata may be maintained by
  updates, depending on the chosen standard and implementation.
  Coverage depends on source capture, replay, correction, access and retention.
  This is an integration record, not necessarily the legal or operational
  source of truth for every business fact.`}</CodeBox>

        <SubSubTitle>Business Vault and Information Mart — where rules get applied and analysts get served</SubSubTitle>
        <CodeBox label="Business Vault and Information Mart layers">{`▼ Business rules applied

BUSINESS VAULT (derived; persistence and history policy vary)
  Point-in-time (PIT) tables:   pre-join snapshots of satellites
  Bridge tables:                traversal helpers for complex paths
  Computed satellites (CSAT):   business-derived attributes
  Same-as-links (SAL):          governed mapping between related Hub identities

  Rules: governed derivations reconcile sources with explicit ownership,
         precedence and temporal semantics. Persisted history is optional and
         must be designed; not every Business Vault object is append-only.

▼ Dimensional transform

INFORMATION MART (consumer-specific; refresh strategy varies)
  Standard dimensional model: fct_orders, dim_customer, dim_store, etc.
  Rules: built from governed integration history and delivered to consumers.
         The system of record depends on the domain and governance contract;
         no layer is automatically authoritative for every question.`}</CodeBox>

        <SubTitle>Point-in-time (PIT) tables — an optional as-of query structure</SubTitle>

        <SubSubTitle>Evaluating PIT structures for repeated as-of queries</SubSubTitle>
        <CodeBox label="PIT tables — one option for simplifying repeated as-of row selection">{`QUERY PATTERN TO EVALUATE:
  To select a customer's attributes from the Raw Vault you may need:
    JOIN hub → satellite with complex date range filters → repeat for each satellite
  On large or highly historized models, repeated temporal selection can
  add joins and range logic; measure the target query plan and workload.

OPTIONAL PIT STRUCTURE:
  One possible query-assistant structure records, for each entity and
  configured as-of date, the load timestamp of the relevant satellite
  row under the chosen temporal rules. A PIT is optional; date table,
  snapshot grain, late-arrival handling, and business-effective versus
  load-time semantics determine what the result means.

  PIT_CUSTOMER (daily snapshots; assume both satellites share the same
  governed entity key). For source-local Hubs, first resolve the identities
  through an approved mapping and retain each satellite's actual parent key.
  hub_customer_hk   snapshot_dts          sat_ord_ldts           sat_loy_ldts
  HK_freshcart_42  2026-03-17 23:59:59   2026-02-02 06:00:00    2024-03-01 09:00:00
  HK_freshcart_42  2026-01-31 23:59:59   2024-01-15 06:00:00    2024-03-01 09:00:00

  QUERY with PIT (equality join; benchmark on the target platform):
  SELECT sc.city, sc.tier, sl.loyalty_points
  FROM pit_customer p
  JOIN sat_customer_orders_db sc
       ON p.hub_customer_hk = sc.hub_customer_hk
      AND p.sat_ord_ldts    = sc.load_dts        -- equality join via PIT
  JOIN sat_customer_loyalty_app sl
       ON p.hub_customer_hk = sl.hub_customer_hk
      AND p.sat_loy_ldts    = sl.load_dts
  WHERE p.snapshot_dts = '2026-03-17 23:59:59'
    AND p.hub_customer_hk = 'HK_freshcart_42';`}</CodeBox>
        <Output>{`A PIT can replace repeated range selection with equality joins for
workloads it was designed for. It adds storage and maintenance; benchmark the
result against direct temporal joins on the target platform and data shape.`}</Output>

        <Para>
          PITs do not guarantee faster queries: performance depends on row
          volume, snapshot frequency, clustering/indexing, the warehouse
          optimizer, and the number of satellites. A PIT's date spine and
          timestamp references must be rebuilt or corrected according to the
          chosen late-arrival and restatement policy.
        </Para>

        <SubSubTitle>Same-as-links — recording that two hub records are really one entity</SubSubTitle>
        <CodeBox label="Same-as-link (SAL) — identity resolution across sources">{`SAME-AS-LINK (SAL):
  Two hub records represent the same real entity:
    customer_bk='4201938' (orders_db) = customer_bk='USR-42019' (loyalty_app)
          A governed mapping or same-as relationship may record an approved match:
            hub_customer_hk_1   hub_customer_hk_2   match_status   load_dts
            HK_freshcart        HK_loyalty           reviewed       2026-01-01 ...
          Confidence scores and approval workflows are organization-specific; a score
          is not proof. Store match evidence, effective/recorded time, reviewer or
          rule provenance, and reversal policy where the use case requires them.
          The Business Vault can expose a chosen reporting identity without rewriting
          either source's original key.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — Data Vault vs Dimensional Modelling" />
        <SectionTitle>Choosing Between Data Vault and Dimensional Modelling</SectionTitle>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'Data Vault 2.0', color: '#4285f4' },
            { label: 'Dimensional (Kimball)', color: '#7b61ff' },
          ]}
          keys={['dim', 'dv', 'kimball']}
          rows={[
            { dim: 'Primary use case', dv: 'Integration history when multi-source, change and lineage requirements justify it', kimball: 'Analytical reporting, BI dashboards, and consumer-facing dimensional models' },
            { dim: 'Schema change impact', dv: 'Can isolate some source changes; downstream contracts and remodelling still require work', kimball: 'May require dimension/fact and pipeline changes, depending on the change' },
            { dim: 'Source system count', dv: 'No universal minimum; fit depends on source heterogeneity and requirements', kimball: 'Works with few or many sources when dimensional integration fits the use case' },
            { dim: 'Auditability', dv: 'Can retain lineage and captured history when capture, correction and retention are designed', kimball: 'Can retain history and source lineage when the model and ETL implement them' },
            { dim: 'Analyst query complexity', dv: 'Raw Vault is SQL-queryable but often not consumer-ready; marts or semantic models may simplify access', kimball: 'A star schema can provide familiar analytical access; actual query complexity depends on model and workload' },
            { dim: 'Load performance', dv: 'Deterministic keys can enable concurrent work; constraints and platform behavior still govern throughput', kimball: 'Depends on incremental strategy, dependencies, platform and workload' },
            { dim: 'Business rule handling', dv: 'Separated into Business Vault — raw vault contains no rules', kimball: 'Applied in ETL — mixed with transformation' },
            { dim: 'Regulatory compliance', dv: 'Not a compliance control by itself; map design to applicable controls and evidence needs', kimball: 'Not inherently less compliant; implement required lineage, access, retention and audit controls' },
            { dim: 'Implementation complexity', dv: 'High — more table types, hash standards, PIT tables, SALs', kimball: 'Medium — widely understood, standard SQL' },
            { dim: 'Best for', dv: 'Teams whose integration and history requirements justify its modeling and operating costs', kimball: 'Teams prioritizing direct analytical usability and an appropriate delivery model' },
          ]}
        />

        <Callout type="tip">
          One possible architecture uses a Data Vault for integration and a
          dimensional model for delivery. It is not automatically superior:
          compare data capture, lineage, temporal semantics, query needs,
          operating cost, team capability, privacy and retention requirements.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 07 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — dbt for Data Vault" />
        <SectionTitle>Implementing Data Vault in dbt — AutomateDV</SectionTitle>

        <SubSubTitle>The staging model — every hash key pre-computed in one place</SubSubTitle>
        <Para>
          AutomateDV v0.12.0 generates hash keys and hashdiffs through the <code>stage</code> macro's
          <code>hashed_columns</code> configuration. A hashdiff is marked with
          <code>is_hashdiff: true</code>; the macro generates the output aliases, so do not append
          a second <code>AS</code>. The hash algorithm and normalization settings are project-level
          variables, not arguments passed in place of a column alias.
        </Para>
        <CodeBox label="AutomateDV — staging model with hashed_columns metadata">{`{# STAGING MODEL: stg_orders.sql #}
{% set yaml_metadata %}
source_model:
  staging: orders
derived_columns:
  LOAD_DTS: INGESTED_AT  # stable ingestion timestamp supplied by the source
  RECORD_SOURCE: "!freshcart_orders_db"
  EFFECTIVE_FROM: EFFECTIVE_FROM  # optional source business-effective timestamp
hashed_columns:
  # Include RECORD_SOURCE when the identity contract is source-local.
  HUB_CUSTOMER_HK:
    - RECORD_SOURCE
    - CUSTOMER_ID
  HUB_ORDER_HK:
    - RECORD_SOURCE
    - ORDER_ID
  # Hash definitions in the same stage cannot reference each other's aliases.
  LNK_ORDER_CUSTOMER_HK:
    - RECORD_SOURCE
    - ORDER_ID
    - CUSTOMER_ID
  ORDER_HASHDIFF:
    is_hashdiff: true
    columns:
      - ORDER_ID
      - STATUS
      - AMOUNT
      - DELIVERY_FEE
{% endset %}

{% set metadata_dict = fromyaml(yaml_metadata) %}
{{ automate_dv.stage(
    include_source_columns=true,
    source_model=metadata_dict['source_model'],
    derived_columns=metadata_dict['derived_columns'],
    hashed_columns=metadata_dict['hashed_columns']
) }}`}</CodeBox>
        <CodeBox label="dbt_project.yml — example project configuration">{`# Supported options depend on the pinned AutomateDV version and adapter.
vars:
  hash: MD5`}</CodeBox>
        <Para>
          The link hash here uses the source-qualified business keys directly:
          AutomateDV's documented stage scoping does not make one newly hashed
          alias available to another hash in the same stage. This link-key
          contract differs from the earlier PostgreSQL example that hashes Hub
          keys; do not mix the two without a planned key migration. The
          <code> INGESTED_AT</code> source field must be stable across retries;
          a view's evaluation-time timestamp is not a durable load timestamp.
          The hashdiff includes the business key with payload columns. AutomateDV
          normalization and serialization are not automatically identical to
          the earlier Python or PostgreSQL examples; define and test one contract
          for every cooperating writer. Check the installed AutomateDV version and
          its hash configuration before adopting this example. Pin AutomateDV, dbt Core, and the adapter
          together, then compile and test generated SQL against the target
          warehouse; macro options and compatibility evolve by release.
        </Para>
        <p>
          References: <a href="https://automate-dv.readthedocs.io/en/latest/macros/stage_macro_configurations/">AutomateDV stage macro configurations</a>, <a href="https://automate-dv.readthedocs.io/en/latest/tutorial/tut_satellites/">AutomateDV Satellite load/effective-time guidance</a>, and the <a href="https://github.com/Datavault-UK/automate-dv/releases/tag/v0.12.0">AutomateDV v0.12.0 release notes</a>. That release requires dbt 1.9 or later and reports testing against dbt Core 1.12; pin the actual adapter and package versions used.
        </p>

        <SubSubTitle>The hub, link, and satellite models — each just configuration over an AutomateDV macro</SubSubTitle>
        <CodeBox label="AutomateDV — hub, link, and satellite model configs">{`{# HUB MODEL: hub_customer.sql #}
{{ config(materialized='incremental', unique_key='hub_customer_hk') }}
{{- automate_dv.hub(
    src_pk       = 'hub_customer_hk',
    src_nk       = 'customer_id',
    src_ldts     = 'load_dts',
    src_source   = 'record_source',
    source_model = 'stg_orders',
) -}}

{# LINK MODEL: lnk_order_customer.sql #}
{{ config(materialized='incremental', unique_key='lnk_order_customer_hk') }}
{{- automate_dv.link(
    src_pk       = 'lnk_order_customer_hk',
    src_fk       = ['hub_order_hk', 'hub_customer_hk'],
    src_ldts     = 'load_dts',
    src_source   = 'record_source',
    source_model = 'stg_orders',
) -}}

{# SATELLITE MODEL: sat_order_details.sql #}
{{ config(materialized='incremental', unique_key=['hub_order_hk','load_dts']) }}
{{- automate_dv.sat(
    src_pk       = 'hub_order_hk',
    src_hashdiff = 'order_hashdiff',
    src_payload  = ['status', 'amount', 'delivery_fee'],
    src_ldts     = 'load_dts',
    src_eff      = 'effective_from',
    src_source   = 'record_source',
    source_model = 'stg_orders',
) -}}`}</CodeBox>
        <Para>
          <code>src_eff</code> refers to optional business-effective time
          (commonly staged as <code>EFFECTIVE_FROM</code>), not the warehouse
          interval end. <code>LOAD_DTS</code> records when the warehouse
          observed the row; it must not be substituted for an effective date.
          If the source does not supply effective time, omit the option as
          supported by the pinned release. Check the v0.12.0 docs and compile
          this model for the adapter before deployment.
        </Para>
        <Para>
          AutomateDV includes specialized patterns such as effectivity and
          multi-active satellites. Those patterns have distinct source
          metadata and key requirements; they are not interchangeable with
          the basic satellite call above. PIT and Bridge macros have release-
          specific support/deprecation status, so do not equate their current
          macro availability with whether PIT/Bridge modeling concepts remain
          useful.
        </Para>

        <SubSubTitle>How the project folders map to Raw Vault, Business Vault, and marts</SubSubTitle>
        <CodeBox label="dbt project structure for a Data Vault build">{`freshcart_vault/
├── models/
│   ├── staging/         ← hash key pre-computation (views)
│   ├── raw_vault/
│   │   ├── hubs/        ← hub_customer.sql, hub_order.sql ...
│   │   ├── links/       ← lnk_order_customer.sql ...
│   │   └── sats/        ← sat_customer_orders_db.sql ...
│   ├── business_vault/
│   │   ├── pit/         ← pit_customer.sql ...
│   │   └── bridges/
│   └── marts/
│       ├── dims/        ← dim_customer.sql (from PIT + SAT joins)
│       └── facts/       ← fct_orders.sql`}</CodeBox>

        <TryThis>
          If you have access to a dbt project (or the sample above), compare how much
          configuration a single AutomateDV hub() call needs versus the raw SQL in
          Part 04's hub-loading pattern. Inspect the compiled SQL and compare
          its deduplication, incremental and concurrency behavior; do not
          assume it is identical to the hand-written PostgreSQL example.
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 08 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — When NOT to Use Data Vault" />
        <SectionTitle>When Data Vault Is Overkill — The Honest Assessment</SectionTitle>

        {[
          { avoid: 'A simple, single-source case with no material integration-history requirement', reason: 'A single source can still have history, audit, or identity needs, but if those requirements are modest, a separate Raw/Business Vault may add more modeling and operational cost than value. Reassess if the source, governance, or history requirements change.', better: 'A source-aligned or dimensional model with the required history and lineage controls.' },
          { avoid: 'A stable, well-understood schema when other requirements do not justify a separate vault', reason: 'Schema-change resilience matters when change frequency and source heterogeneity create real integration costs. A history of stability is evidence to consider, not a guarantee of future stability; test likely changes and consumer impact.', better: 'A dimensional model or other fit-for-purpose integration layer.' },
          { avoid: 'Small team without Data Vault expertise', reason: 'Data Vault requires understanding of hub/link/satellite patterns, hashing, temporal semantics, and operational practices. Ramp-up time varies with experience, scope, tooling and mentorship; estimate it from a pilot rather than assuming a fixed duration.', better: 'dbt + dimensional modelling — may offer a shallower learning curve for a team already familiar with those patterns.' },
          { avoid: 'An analytics-first team that needs a direct consumer model and has no separate integration-history requirement', reason: 'Analysts can query a Raw Vault with SQL, but its normalized structures may require joins and temporal logic that are inconvenient for routine analysis. The benefit of an additional integration layer must justify its build and maintenance cost for this team and workload.', better: 'A direct Medallion or dimensional serving model, with the required lineage and history controls.' },
          { avoid: 'When the required query path cannot tolerate the extra modeling and join work', reason: 'Raw Vault queries can require multiple joins and temporal selection. PITs, clustering, caching, materialization, and platform-specific optimization may help, but performance is workload-dependent and should be benchmarked against the service objective.', better: 'A workload-shaped dimensional or serving model with measured latency and freshness.' },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid rgba(255,71,87,0.2)', borderLeft: '3px solid #ff4757', borderRadius: 10, padding: '16px 20px', marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#ff4757', fontFamily: 'var(--font-display)', marginBottom: 6 }}>⚠ Avoid Data Vault when: {item.avoid}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 8 }}>{item.reason}</div>
            <div style={{ fontSize: 12, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>Better: {item.better}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Misconceptions ───────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Data Vault</SectionTitle>

        {[
          {
            wrong: '"Data Vault replaces dimensional modelling — you pick one or the other"',
            right: 'Part 01 is explicit that Data Vault is an integration layer, not a delivery layer — the Information Mart on top is typically still a dimensional model. Part 06\'s Callout describes the common enterprise pattern: Data Vault for integration, dimensional modelling for the layer analysts actually query.',
          },
          {
            wrong: '"Hash keys are just a modern substitute for auto-increment surrogate keys — pick whichever is convenient"',
            right: 'Deterministic hashes can remove sequence allocation as a dependency and support consistent key computation across writers. The business-key scope and canonical encoding must be defined first; equal-looking IDs from different systems may need distinct keys. Hashes do not eliminate uniqueness races, referential checks, or all orchestration dependencies.',
          },
          {
            wrong: '"A satellite should combine attributes from every source that describes the same entity, for a single clean view"',
            right: 'Part 02 presents source-aligned satellites as one common pattern, not a universal rule. Keep source payload distinctions when needed for lineage and conflict analysis; other satellite boundaries can follow rate, security, ownership or payload shape. Reconcile only under an explicit governed rule.',
          },
          {
            wrong: '"Since Raw Vault is INSERT-only and fully auditable, you don\'t need PIT tables — just query the satellites directly"',
            right: 'Raw Vault implementations vary: some maintain end-date metadata, and strict append-only designs derive intervals. A PIT is optional and can help specific temporal query workloads; its benefit, maintenance cost and correctness under late data must be measured and tested.',
          },
          {
            wrong: '"Data Vault is strictly more capable than dimensional modelling, so it\'s always the safer choice"',
            right: 'Part 08 is direct about this: for a single source, a stable schema, a small team, or an analytics-first company, Data Vault\'s complexity cost buys nothing. Part 08\'s closing line calls out choosing Data Vault "because it sounds more enterprise-grade" as the critical mistake to avoid.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--red)', marginBottom: 8, fontFamily: 'var(--font-mono)' }}>✕ &quot;{item.wrong}&quot;</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.7 }}>{item.right}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Part 09 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="story">
        <SectionTag text="// Part 09 — Real World" />
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 12, fontFamily: 'var(--font-mono)' }}>
          💼 What This Looks Like at Work
        </div>
        <SectionTitle>FreshCart + QuickBasket — Designing a Multi-Source Integration</SectionTitle>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', background: 'rgba(0,230,118,0.1)', border: '1px solid rgba(0,230,118,0.2)', borderRadius: 6, padding: '4px 10px', fontFamily: 'var(--font-mono)', display: 'inline-block', marginBottom: 20, letterSpacing: '.1em', textTransform: 'uppercase' }}>
            FICTIONAL SCENARIO — FreshCart acquires QuickBasket and plans integration
          </div>

          <Para>
            QuickBasket has customer_id range 1–500,000 (overlapping with FreshCart),
            different customer attributes (preferred_store), and a different order schema
            (basket_value not order_amount). For this teaching scenario, the team
            targets a six-week phased rollout without disrupting existing analytics.
            The schedule and outcome are planning assumptions, not an industry
            benchmark or a guarantee; actual delivery depends on discovery,
            data quality, approvals, lineage needs, and compatibility testing.
          </Para>

          <CodeBox label="Multi-source integration — Data Vault vs dimensional model">{`          DIMENSIONAL MODEL APPROACH (one possible migration plan; estimates vary):
            1. Define collision-safe identity mapping for QuickBasket customer_ids
            2. Add preferred_store or a related structure; assess affected contracts
  3. Map basket_value → order_amount in ETL (business rule decision)
  4. Reload all QuickBasket history into existing fact tables
            Schedule and risk depend on discovery, source quality, testing, scope and
            compatibility requirements; no fixed duration is implied.

          DATA VAULT APPROACH (potentially additive, subject to model fit and testing):

  Illustrative rollout sequence (dates are estimates, not a promised schedule):
  Phase 1: New staging area for QuickBasket
    stg_quickbasket_customers, stg_quickbasket_orders
    record_source = 'quickbasket_orders_db'
    Source-local identity: hash an unambiguous tuple containing
      ['hub-v1', 'quickbasket_orders_db', customer_id]

  Phase 2: Load source-qualified QuickBasket keys into HUB_CUSTOMER
    INSERT INTO hub_customer (hub_customer_hk, customer_bk, load_dts, record_source)
    SELECT MD5(jsonb_build_array('hub-v1', 'quickbasket_orders_db',
                                 customer_id::text)::text),
           customer_id, CURRENT_TIMESTAMP, 'quickbasket_orders_db'
    FROM stg_quickbasket_customers
    ON CONFLICT DO NOTHING;
    ← Existing FreshCart hub rows: UNTOUCHED

  Phase 3: Satellite design for QuickBasket-specific attributes
    SAT_CUSTOMER_QUICKBASKET — new table, never touches SAT_CUSTOMER_ORDERS_DB
    Columns: hub_customer_hk, load_dts, preferred_store, loyalty_tier, ...
    ← Existing satellites remain unchanged; consumer contracts still need tests.

  Phase 4: Add order relationships using the same declared endpoint contracts.
    A shared Link model is possible when entity scopes and semantics align;
    otherwise model separate relationship types. record_source preserves lineage.

  Phase 5: Governed identity resolution
    Match only under approved evidence, privacy rules, confidence thresholds,
    and review/reversal policies. Do not equate name/email similarity with
    certain identity; minimize sensitive match data and control access.
    A same-as relation records the approved mapping and its provenance.

  Phase 6: Update and validate information marts
    Apply documented attribute precedence and metric definitions.
    Include QuickBasket orders only after reconciliation and quality checks.
    Preserve FreshCart-only metrics through tested source filters/contracts.

GOAL: additive integration with backward-compatible consumer contracts.
  Validate schemas, row counts, identity matches, late-arriving data, access,
  freshness, query plans, and rollback before declaring the rollout complete.
  Data Vault patterns can help isolate source changes; they do not guarantee
  zero breaking changes or a specific delivery duration.`}</CodeBox>
        </div>
      </section>

      <Divider />

      {/* ── Part 10 ───────────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="prep">
        <SectionTag text="// Part 10 — Interview Prep" />
        <SectionTitle>5 Interview Questions — With Complete Answers</SectionTitle>

        {[
          {
            q: 'Q1. What is Data Vault 2.0? What are the three table types and what does each store?',
            a: `Data Vault 2.0 is a data modelling methodology for integrating data from sources under explicit key, relationship, history and governance contracts. It commonly separates business-key identities, relationships and descriptive payload into Hubs, Links and Satellites. Deterministic key computation can support parallel work, and the pattern can retain lineage and history when capture and retention are designed; neither outcome is automatic.

Hubs record declared business-key identity. The key may be source-local or enterprise-wide; its scope must be decided before hashing. A hub commonly includes a hash key, the original business key, load timestamp and source metadata. A customer Hub generally does not store mutable payload such as city or phone. Source provenance does not by itself resolve whether two source keys identify the same person.

Links model relationships among Hubs, such as an order associated with a customer. They commonly hold a link key, participating Hub keys and load/source metadata. A Link's endpoint hash identifies the relationship key; it does not alone describe when the relationship was business-effective or whether it later ended. Effectivity Satellites or other lifecycle models can capture those semantics.

Satellites store descriptive payload associated with Hubs or Links under a defined change-history contract. Source-aligned Satellites are a common pattern, not an absolute requirement: teams may also split payload by rate of change, security, ownership or shape. A multi-active Satellite needs child-dependent key columns to distinguish simultaneous valid records. Warehouse load time and optional business-effective time answer different questions.

Choose whether rows are strictly append-only, or whether interval metadata such as an end timestamp is updated. In the latter design the payload versions remain, but the table is not physically insert-only. The model preserves only what source capture, replay, correction and retention policies make available. Hashes do not prove identity, guarantee collision-free keys, or anonymize personal data.`,
          },
          {
            q: 'Q2. Why does Data Vault use hash keys instead of sequence-generated surrogate keys?',
            a: `Deterministic hash keys can enable independent key computation and avoid a centralized sequence-allocation dependency. This can support concurrent loading, but realized throughput depends on source preparation, platform constraints, uniqueness enforcement, referential checks, transaction isolation and orchestration. Hashing does not itself guarantee that every table can be written at the same instant.

Sequence generators do not universally require finding a maximum value or taking the specific read lock described in some simplified examples; databases provide sequence mechanisms with different concurrency behavior. The modeling trade-off is whether downstream loads must wait to look up newly assigned warehouse keys or can independently compute the same declared hash contract.

Before hashing, define identity scope and a canonical, unambiguous encoding. Source-local identifiers normally include a namespace; an approved enterprise key may intentionally span systems. Do not universally uppercase/trim: those transformations can collapse distinct keys. Distinguish NULL from empty and literal sentinel values, and version changes to the encoding or algorithm.

Hash functions map inputs to fixed-size outputs, so collisions are theoretically possible; choose and implement a hash under the platform's documented standard and monitor key conflicts. A hash of predictable business IDs is not anonymization. Keep source keys and provenance according to privacy and retention policy, and perform entity resolution through governed mappings rather than assuming equal IDs are the same person.`,
          },
          {
            q: 'Q3. What is a Point-in-Time (PIT) table and why is it needed?',
            a: `A Point-in-Time (PIT) table is an optional Business Vault structure that can record, for each entity and configured as-of date, the Satellite row timestamps selected under the design's temporal rules. It can simplify repeated as-of queries by allowing equality joins from a PIT timestamp to a Satellite load timestamp.

Without a PIT, a query may select the applicable row in each Satellite using temporal predicates or window functions. With end-dated rows, an as-of filter may use load_dts <= timestamp and (load_end_dts > timestamp OR load_end_dts IS NULL); an append-only design can derive the next interval with a window function. These examples describe load-time history. If the question is business-effective state, use effective time and late-correction semantics explicitly.

A PIT can precompute "which row did this policy select at this snapshot?" The snapshot grain, date spine, missing values, late arrivals, corrections and source-effective time all affect that answer. Its equality joins may help a measured workload, but performance is not guaranteed; compare query plans, storage and maintenance costs on the target platform.

PIT tables can be persisted or computed, and refreshed on a chosen cadence. They are one query-assistance option, not a prerequisite for Data Vault or a substitute for a correct temporal model. AutomateDV macro availability/deprecation is release-specific; the conceptual PIT model remains separable from any macro implementation.`,
          },
          {
            q: 'Q4. How does Data Vault handle a new source system being added? What changes and what does not?',
            a: `A new source can often be introduced additively in a Data Vault, but the amount of change depends on whether its entities, relationships, key scopes and payload semantics align with the existing model. Treat the rollout as an integration project, not as a guaranteed no-change operation.

For QuickBasket added to a vault with FreshCart data, start with source discovery and staging, document business-key scope and transformations, then decide whether its keys belong in existing Hubs or require a distinct identity. Source-local keys can be namespaced to avoid accidental collisions. Add relationships to an existing Link only when endpoint meanings and grain match; otherwise model the distinct relationship. Source-aligned Satellites may capture attributes that differ.

Previously captured FreshCart rows and pipelines need not be rewritten merely because QuickBasket is added, but schema changes, key-contract changes, source corrections, or shared model constraints may require migration and coordinated deployment. Do not assume a record_source filter is implicit or sufficient to preserve existing consumer results; test explicit model contracts.

Update governed identity mappings, source-precedence rules and marts where required. Validate data quality, privacy/access controls, late-arriving records, performance and backfill behavior. Stage changes behind versioned consumer contracts or compatibility tests when existing analytics must remain stable.

Dimensional models may require new mappings, attributes, facts or historical reloads; Data Vault can isolate some integration changes but does not prevent all downstream changes. The six-week FreshCart/QuickBasket timeline in this lesson is a fictional planning scenario, not a benchmark.`,
          },
          {
            q: 'Q5. When would you recommend a dimensional model over Data Vault, and vice versa?',
            a: `Choose by requirements and operating constraints, not a fixed source-count threshold or industry label. Compare source heterogeneity, identity resolution, history and lineage needs, temporal semantics, consumer query patterns, delivery deadlines, cost, privacy/retention duties, platform capabilities and team expertise.

Dimensional modelling can be a strong fit when consumers need a direct analytical schema and source-to-target transformations are understood and manageable. It can also retain history and provenance when designed to do so. A small or stable source set may reduce the need for a separate integration-history layer, but is not by itself decisive.

Data Vault may fit when multiple changing sources, explicit provenance, identity separation and historized integration justify its model and operating cost. It does not automatically fulfill regulatory obligations, guarantee immutable complete history, or prevent downstream schema changes; map actual controls and evidence requirements to the implementation and applicable law.

One architecture uses Data Vault for integration and dimensional models for delivery. This is a design option, not a universal enterprise rule. Benchmarks and a bounded pilot can reveal the trade-offs in join cost, delivery speed, operational complexity and usability.

The critical mistake is choosing a model because it sounds more enterprise-grade or assuming a methodology alone delivers governance. Estimate training and implementation effort for the actual team and scope. Data Vault often needs marts or semantic models for convenient analyst access; that extra layer is an explicit cost to weigh.`,
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '24px 28px', marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--text)', marginBottom: 14, lineHeight: 1.4 }}>{item.q}</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.85, whiteSpace: 'pre-line' }}>{item.a}</div>
          </div>
        ))}
      </section>

      <Divider />

      {/* ── Common Mistakes ──────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="plain">
        <SectionTag text="// Common Mistakes" />
        <SectionTitle>Mistakes Beginners Make Constantly</SectionTitle>

        {[
          {
            q: 'Implementing key canonicalization independently in every model instead of using a shared contract',
            a: 'This lesson\'s Error Library shows the direct consequence of inconsistent key contracts: distinct canonicalization or source namespaces can split or accidentally merge keys. Define and version an explicit encoding, then implement it once in a reusable macro/library and test cross-model consistency. Do not normalize case or whitespace unless the business-key contract permits it.',
          },
          {
            q: 'Letting a pipeline-generated timestamp leak into a satellite\'s hash_diff calculation',
            a: 'Part 03\'s hash_diff rule and this lesson\'s Error Library both flag this: including ingested_at or any load-time timestamp in hash_diff means it changes on every run, so a satellite inserts a new "version" every load even when nothing about the actual business attributes changed.',
          },
          {
            q: 'Loading a link by joining to the hub table to "look up" the hash key instead of computing it from source data',
            a: 'This lesson\'s Error Library shows the failure mode directly: an INNER JOIN to hub_customer silently drops link rows for customers not yet in the hub. Part 04 is explicit that links must compute hub hash keys directly from source business keys — the same computation the hub itself uses — which is also what makes parallel loading possible in the first place.',
          },
          {
            q: 'Skipping composite indexes on satellite tables because "the joins are just equality joins, they should be fast"',
            a: 'An equality join can still scan substantial data when storage layout, statistics, clustering or indexes do not fit the query. There is no universal 10× penalty or index prescription. Inspect the target platform\'s query plan and benchmark representative data before adding an index, clustering key or materialized structure.',
          },
          {
            q: 'Letting an Information Mart combine conflicting source payloads without a governed rule',
            a: 'When source payloads conflict, make the precedence or reconciliation rule explicit and governed. A Business Vault computed Satellite is one option; a tested mart-level transformation may also fit. Do not silently let join order or NULL fallback choose the business answer, and document ownership, effective time and lineage.',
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
            error: `Hub has duplicate rows — same business key produces two different hash keys from different loading processes, splitting entity across two hub records`,
            cause: 'Writers used different source namespaces, type conversions, Unicode/case rules, NULL encodings, field ordering or serializers. Depending on the business-key contract, this can split one identity or collapse distinct identities.',
            fix: 'Define and version the full key contract: identity scope, typed tuple encoding, canonicalization, algorithm and output encoding. Implement it centrally and test known equal and distinct cases. Profile collisions and mapping anomalies before any migration; do not blindly consolidate rows or rewrite Link foreign keys without governed identity decisions and a rollback plan.',
          },
          {
            error: `Satellite creates a new version row on every pipeline run — thousands of versions per entity with seconds between them`,
            cause: 'The hash_diff computation includes a pipeline-generated timestamp column (processing_timestamp, ingested_at) that changes on every run. Since this column always has a new value, hash_diff always differs from the previous row, and a new version is inserted every run even when actual business attributes are unchanged.',
            fix: 'Exclude pipeline-generated load metadata from the payload hash_diff unless an explicit contract requires it. Include the intended business attributes, version the definition, and test unchanged versus changed payloads. Preserve the existing history and assess a governed repair before changing it: collapsing all rows with the same payload can erase a legitimate A → B → A transition. Reconcile dependent as-of results and retain required audit evidence.',
          },
          {
            error: `Link table is missing rows — some order-customer relationships never loaded even though both entities exist in their hubs`,
            cause: 'The link load process used an INNER JOIN to hub_customer to resolve customer hash keys, rather than computing them directly from source data. New customers not yet in hub_customer when the link ran caused the JOIN to silently drop those order rows.',
            fix: 'Compute endpoint keys from source data using the same canonical contract as Hub loads, which can avoid a lookup dependency. Then validate that each endpoint exists or is scheduled in the same atomic/load protocol, and inspect FK/constraint behavior. If using a join for a legitimate mapping step, make missing mappings observable and fail or quarantine them rather than silently dropping rows.',
          },
          {
            error: `PIT table query is unexpectedly slow — inspect the plan before changing physical design`,
            cause: 'A PIT equality join does not guarantee a seek or prune. The platform may scan due to table size, low selectivity, clustering, stale statistics, join cardinality, or a mismatch between snapshot and query grain.',
            fix: 'Capture the query plan and measure representative workload. Check statistics, row counts, clustering or indexes, join cardinality and snapshot-date filtering. Benchmark direct temporal queries against PIT-based queries, including PIT refresh and storage cost; apply platform-appropriate physical design only when measurement supports it.',
          },
          {
            error: `Information Mart gives different results for the same customer metric depending on which satellite is joined — source conflict not resolved`,
            cause: 'The information mart SQL joins directly to SAT_CUSTOMER_ORDERS_DB but the business team considers the loyalty app tier as authoritative. When the two satellites disagree on tier, the mart picks the wrong source — silently showing incorrect customer segmentation.',
            fix: 'Agree on source ownership, precedence, NULL behavior, time semantics and approval with domain owners. Implement the rule in a shared Business Vault model or another tested transformation layer; record its owner, effective date and lineage. Validate that downstream consumers use the governed result rather than relying on arbitrary join order.',
          },
        ].map((item, i) => (
          <div key={i} style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: '20px 24px', marginBottom: 16 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--red)', marginBottom: 12, background: 'rgba(255,71,87,0.08)', border: '1px solid rgba(255,71,87,0.2)', borderRadius: 6, padding: '8px 12px', lineHeight: 1.5 }}>{item.error}</div>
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

      <DEWorkshop title="Hash an unambiguous business key"
        objective="Define a canonical key encoding that survives source overlap and preserves meaningful distinctions."
        prerequisites="Business keys, historical modeling and deterministic transformations. Python standard-library JSON and hashing are sufficient.">
        <p>Customer 42 exists in two acquired systems. Hashing the bare value 42 merges unrelated people. Also, concatenating fields without a safe encoding can make different tuples look identical. Key definition comes before key hashing.</p>
        <WorkshopCode language="python" expectedOutput={"same_source_same_key=True\ndifferent_sources_differ=True\nnull_differs_from_empty=True"}>{`import hashlib
import json

def hub_key(source_namespace, business_key):
    payload = json.dumps([source_namespace, business_key],
                         ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()

print(f"same_source_same_key={hub_key('crm', '42') == hub_key('crm', '42')}")
print(f"different_sources_differ={hub_key('crm', '42') != hub_key('erp', '42')}")
print(f"null_differs_from_empty={hub_key('crm', None) != hub_key('crm', '')}")`}</WorkshopCode>
        <p>This example deliberately includes the source namespace. A real vault may define an enterprise business key that spans sources; make that rule explicit and reconcile identities deliberately. Canonicalization must specify field order, types, Unicode handling, whitespace and case. Never normalize away distinctions the source says are meaningful.</p>
        <h3>Practice: evolve a satellite without rewriting the past</h3>
        <p>A source adds a field and corrects yesterday's customer tier. Decide how to preserve arrival time, business-effective time, record source and the hash-diff rule.</p>
        <WorkshopAnswer>
          <p>Preserve both the previously received record and the correction with their load metadata. Track effective time separately when supplied. Version the hash-diff contract when its columns or normalization change; otherwise every historical row can appear changed merely because the hashing rule changed. Build consumer-ready dimensional marts from the integration history.</p>
          <p>Assessment: explain why a deterministic hash is not guaranteed collision-free and is not anonymization. Low-entropy business IDs can be guessed; use appropriate privacy controls independently of warehouse key design.</p>
        </WorkshopAnswer>
        <p>Reference: <a href="https://docs.python.org/3/library/hashlib.html">Python hashing</a> and <a href="/learn/data-engineering/data-governance">identity and governance ownership</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'The core Raw Vault structures are Hubs (declared business-key identities), Links (relationships), and Satellites (Hub- or Link-related payload history). Specialized structures and physical columns vary by modeling standard and implementation.',
        'Deterministic hashes can remove sequence allocation as a dependency, but identity scope, typed encoding, canonicalization, null handling, algorithm and output format must be consistent. Hashes can collide, do not prove entity identity, and are not anonymization.',
        'Source-local keys often include a source namespace; enterprise-wide keys require an explicit identity contract. Equal-looking keys from different systems should not be merged unless that is the governed business rule.',
        'Satellite boundaries may be source-aligned or reflect rate, security, ownership or payload shape. Multi-active satellites require child-dependent keys when multiple values are valid simultaneously.',
        'Load time records warehouse arrival; optional business-effective time records when the source says a fact applies. Do not substitute interval end metadata for an effective-from timestamp.',
        'An end-dated satellite updates interval metadata; it is not physically insert-only. A strict append-only design can derive intervals, but late arrivals and corrections still need an explicit history policy.',
        'Parallel hash computation can support concurrent work, but uniqueness races, source deduplication, referential checks, transactions, orchestration and platform constraints still govern safe loading.',
        'PIT tables are optional structures for particular as-of workloads. Equality joins may help, but performance and maintenance costs depend on platform, data volume, snapshot grain and late-arrival handling.',
        'AutomateDV behavior is release- and adapter-specific. Pin compatible versions, distinguish LOAD_DTS from optional EFFECTIVE_FROM, and compile/test generated SQL before deployment.',
        'A Data Vault plus dimensional delivery layer is one architectural option, not a universal enterprise rule. Choose based on integration, lineage, temporal, query, privacy, retention, team and cost requirements; verify downstream compatibility rather than assuming it.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 40 covers data quality — the six dimensions (completeness, accuracy, consistency, uniqueness, timeliness, validity), how to test for each in dbt, and what breaks downstream when quality is skipped.
        </p>
        <Link href="/learn/data-engineering/data-quality" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 40 → Data Quality — Dimensions, Testing and Validation
        </Link>
      </div>
    </LearnLayout>
  )
}
