# Data Engineering current curriculum topic review

This is the current-curriculum review, separate from the historical
`DATA_ENGINEERING_TOPIC_AUDIT.csv`. On December 30, 2026 the curriculum contained
seven phases, 56 live lessons, and 361 advertised tags. A topic disposition
means the cited teaching exists; it does not certify every sentence or any
external integration. Only reviewed lessons are listed below.

## Lesson 01: What is Data? How Computers Store Information

Source: [`what-is-data.tsx`](../../content/data-engineering/what-is-data.tsx).
The following locators are named lesson sections, not keyword-only matches.

| Current advertised tag | Disposition | Teaching evidence and limits |
| --- | --- | --- |
| Bits & bytes | Substantive | Parts 02–04 explain binary place values, the 256 byte patterns, decimal/binary storage units, and representations. “Investigate the bytes behind an order” runs a UTF-8/decimal example. |
| Files vs databases | Substantive | Part 07 compares unindexed files with transactional databases for lookup, coordination, transactions and validation, including file-based systems' possible guarantees. |
| How memory works | Substantive | Part 05 contrasts volatile RAM, persistent storage, illustrative latency, working sets and bounded processing. It is an introductory comparison, not a complete hardware architecture. |
| Why data needs engineers | Substantive | Part 08 discusses workload isolation, event volume, different source formats and conflicting records; Part 09 applies the idea to a fictional startup. |

Review and fixes, December 30, 2026: corrected the CSV description and added a
local quoted-multiline-record example to the runnable workshop; clarified data
versus verified facts, source encodings, exact money and rounding, object-store
performance, point-in-time history, and generated integer limits. Relabeled
uncited company-specific scale figures and the startup as fictional scenarios.
The quick answer and takeaway now distinguish recorded representations from
verified facts. Existing lesson detail and examples were retained.

The DoorDash Q4 2025 total of 903 million orders was checked against its
[February 18, 2026 financial release](https://ir.doordash.com/news/news-details/2026/DoorDash-Releases-Fourth-Quarter-and-Full-Year-2025-Financial-Results/);
the fetched release confirms the quarterly figure, but a separate direct HTTP
request returned 403, so accessibility may depend on the reader's client.
CSV quoting and dialect behavior were checked against
[Python's CSV documentation](https://docs.python.org/3/library/csv.html) and
[RFC 4180](https://www.rfc-editor.org/rfc/rfc4180). Decimal precision and
rounding were checked against
[Python's decimal documentation](https://docs.python.org/3/library/decimal.html).
The lesson's remaining existing Python, Unicode, MDN and SQLite links returned
HTTP 200 on this review.

The 55-minute label is an unmeasured estimate. The workshop uses local Python
only; no cloud object store or provider integration was exercised. The source
review and examples do not establish that all remaining broad claims are
independently verified.

Validation: `npm run validate:de` passed (56 workshops, 46 executable Python
examples including this workshop, and 266 Python syntax blocks); `npm run lint`
passed with three existing warnings in unrelated components. `npm run build`
and its catalog, SEO, lesson-date, quick-results and Data Engineering checks
passed. A local production-build preview returned the updated lesson content.

## Next

Review lesson 02 (`what-is-data-engineering`) against its five current tags,
its quick answer, examples, references, prerequisites and course-card promises.
Then continue sequentially. The remaining 55 lessons and 357 tags have not yet
received a disposition in this current-curriculum ledger.
