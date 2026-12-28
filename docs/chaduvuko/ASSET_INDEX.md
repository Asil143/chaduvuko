# Chaduvuko — Asset Index

_Last consolidated: December 5, 2026_

## Branding
1. **Chaduvuko Learning Growth Logo.png**
   - Official source-of-truth logo.
   - Open book + rising bars + upward arrow.
   - Navy/green color system.
   - Tagline: LEARN. BUILD. GROW.

2. **Chaduvuko Logo Concept Grid.png**
   - Earlier visual concepts and variants.
   - Keep as reference only; official logo above has priority.

## Hiring / social media
3. **Chaduvuko Agentic AI Engineer Hiring Poster.png**
   - Initial Agentic AI hiring infographic.

4. **Chaduvuko Agentic AI Hiring Poster.png**
   - Revised hiring infographic using the user's original Chaduvuko branding.

5. **Chaduvuko Agentic AI Hiring Poster(1).png**
   - Updated version including careers-page CTA/link.

## Product / practice
6. **Pipeline Prep — Chaduvuko.txt**
   - Recovered product copy and challenge-library structure for Pipeline Prep.
   - Includes SQL, Pipelines and System Design practice content.
   - Includes Free/Pro positioning and $19 Pro pack concept.

7. **SITE_MAP.md / SITE_INVENTORY.csv / site-inventory.json** (`docs/chaduvuko/`)
   - Generated organizational map and page inventory. Regenerate after a build with `npx tsx scripts/site-inventory.ts`.
   - Public version: `/learn/all-courses`. Interactive VS Code canvas: `.github/extensions/chaduvuko-site-map/`.

8. **LEARNING_ARCHITECTURE.md** (`docs/chaduvuko/`)
   - Approved master structure: AI-Era Core, six Schools, ten Career Paths, lesson anatomy, engagement system, phased rollout. Phase 1 (schools and career paths) implemented.
9. **Schools and career paths** (`lib/catalog/schools.ts`, `data/career-paths.ts`, `lib/catalog/paths.ts`)
   - Source data for `/learn/schools` and `/learn/paths`. Career-path module names must match catalog sections; `validate-catalog` checks them.

10. **User-provided learning and career infographic references** (December 5, 2026)
    - The originals remain in `/Users/asil/Downloads/` and are indexed here by their supplied filenames. They are reference material, not approved website assets. Do not copy the screenshots or their third-party branding into the site; adapt useful ideas into original, accessible Chaduvuko content and visual design.
    - `WhatsApp Image 2026-12-05 at 18.52.34 (1).jpeg` — SQL cheat sheet covering queries, joins, grouping, CTEs, transactions, window functions, indexes, and related topics. Relevant to the existing `/learn/sql/cheatsheet` reference page.
    - `WhatsApp Image 2026-12-05 at 18.52.34 (2).jpeg` and `WhatsApp Image 2026-12-05 at 18.52.34 (3).jpeg` — two WhatsApp captures of the same AI Engineering roadmap graphic. Its broad progression can inform navigation across `/learn/python`, `/learn/ai-ml`, `/learn/generative-ai`, `/learn/agentic-ai`, and `/learn/devops-mlops`; derive order from Chaduvuko prerequisites rather than its fixed sequence.
    - `WhatsApp Image 2026-12-05 at 18.52.34.jpeg` — Data Science roadmap graphic, from programming and math through SQL, analysis, modeling, deployment, projects, and interviews. Potential context for `/learn/ai-ml` and `/learn/analytics-engineering-data-analytics`.
    - `WhatsApp Image 2026-12-05 at 18.52.35.jpeg` and `WhatsApp Image 2026-12-05 at 18.52.35 (1).jpeg` — broad “high-demand skills” career exploration graphics. Treat demand claims as time-sensitive and verify them before publishing; some listed fields sit outside Chaduvuko’s current learning scope.
    - `WhatsApp Image 2026-12-05 at 18.52.35 (2).jpeg` — programming languages grouped by career area. May inform learner discovery in `/learn/paths` and `/learn/find-your-path`; avoid presenting one language as universally best for a career.
    - `WhatsApp Image 2026-12-05 at 18.52.35 (3).jpeg` — SQL command-family diagram (DDL, DML, DCL, TCL, DQL). Treat command classification and syntax as database/dialect-dependent; check the relevant database documentation before teaching specifics.
    - General use: the graphics suggest compact visual summaries and clear progression cues. Validate technical details and current claims independently, and apply Chaduvuko's existing navy, green, and teal identity. They do not by themselves authorize changes to course scope, curriculum order, or publication claims.

## Asset rule
For all future Chaduvuko posters, presentations, thumbnails and hiring graphics, use the official original logo unless the user explicitly requests a new logo concept.
