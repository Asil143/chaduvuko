import type { Metadata } from 'next'
import { LearnLayout } from '@/components/content/LearnLayout'
import Link from 'next/link'
import { Callout } from '@/components/content/Callout'
import { KeyTakeaways } from '@/components/content/KeyTakeaways'
import { DEWorkshop, WorkshopCode, WorkshopAnswer } from '@/components/content/DEWorkshop'

export const metadata: Metadata = {
  title: 'Git and Version Control for Data Projects — Data Engineering | Chaduvuko',
  description:
    'Git for data engineers — branching strategies, handling large files, dbt project workflows, CI/CD triggers, undoing mistakes safely, and the git commands every DE uses daily.',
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

export default function GitForDataModule() {
  return (
    <LearnLayout
      title="Git and Version Control for Data Projects"
      description="Branching strategies, large file handling, dbt workflows, CI/CD, and undoing mistakes safely."
      section="Data Engineering — Lesson 17"
      readTime="55 min"
    >

      {/* ── Part 01 — Why Git for Data Engineers ─────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 01 — Git Is Not Optional" />
        <SectionTitle>Git for Data Engineers — More Than Just Committing Code</SectionTitle>

        <Para>
          Many data engineers use Git to manage pipeline code —
          for managing dbt model changes that affect production dashboards, for
          triggering CI/CD pipelines that deploy Airflow DAGs, for reviewing SQL
          transformations before they hit the Gold layer (Bronze/Silver/Gold refers
          to the medallion architecture pattern — you&rsquo;ll learn this fully in Module
          30; for now, just know Gold is the final, most-refined layer), and for
          rolling back a bad deployment that broke a morning report.
        </Para>

        <Para>
          The Git knowledge most tutorials cover — add, commit, push — is the tip
          of what a data engineer needs. This lesson covers the patterns that
          actually appear in professional data engineering workflows: branching
          strategies for data projects, what to never commit, handling large data
          files, collaborative dbt workflows, and recovering safely from mistakes
          that happen in production.
        </Para>

        <HighlightBox>
          <div style={{
            fontSize: 14, fontWeight: 800, color: 'var(--text)',
            fontFamily: 'var(--font-display)', marginBottom: 14,
          }}>
            Seven skills this lesson builds
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            {[
              { num: '01', name: 'Core workflow', desc: 'The daily git commands every DE runs — staging, committing, branching, merging.' },
              { num: '02', name: 'Branching strategy', desc: 'GitHub Flow and trunk-based development for data projects.' },
              { num: '03', name: '.gitignore for data', desc: 'What to never commit — secrets, data files, generated outputs.' },
              { num: '04', name: 'Large files', desc: 'Git LFS for binary and large data assets.' },
              { num: '05', name: 'dbt workflows', desc: 'How dbt projects use git — model changes, PR reviews, CI runs.' },
              { num: '06', name: 'CI/CD triggers', desc: 'GitHub Actions that test and deploy on push.' },
              { num: '07', name: 'Undoing mistakes', desc: 'revert, reset, restore — which to use when.' },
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
          Open a repo you work in and run <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>git log --oneline -10</code>.
          For each commit, ask whether the message alone tells you why the change
          was made, not just what changed. Part 03&rsquo;s branching strategy exists
          specifically to make that answer consistently &ldquo;yes.&rdquo;
        </TryThis>
      </section>

      <Divider />

      {/* ── Part 02 — Core Git Workflow ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 02 — Core Workflow" />
        <SectionTitle>The Core Git Workflow — What You Run Every Day</SectionTitle>

        <Para>
          Git&rsquo;s daily workflow is small — maybe ten commands used regularly. The
          key is understanding what each one actually does to your repository&rsquo;s
          state, not just memorising the syntax. Knowing the internal model
          prevents the mistakes that send people running to StackOverflow.
        </Para>

        <SubSubTitle>The three areas: working directory, staging, and repository</SubSubTitle>

        <CodeBox label="Git's three-area model — the mental model that explains everything">{`WORKING DIRECTORY          STAGING AREA             REPOSITORY
(what you edit)            (what will be committed)  (committed history)

orders_pipeline.py ──────── git add ──────────────► [staged snapshot]
                                                            │
                                                       git commit
                                                            │
                                                            ▼
                                                     [commit object]
                                                     in .git/objects/

git status         → shows difference between working dir and staging
git diff            → shows changes in working dir NOT yet staged
git diff --staged   → shows changes staged but NOT yet committed

The staging area (index) lets you craft commits precisely: you can stage
parts of a file, or stage some files but not others, choosing exactly
what goes into each commit.`}</CodeBox>

        <SubSubTitle>Setup, starting a project, and checking state</SubSubTitle>

        <CodeBox label="One-time config, cloning, and reading repository state">{`# SETUP (once per machine):
git config --global user.name "Sarah Mitchell"
git config --global user.email "sarah@company.com"
git config --global init.defaultBranch main

# STARTING A PROJECT:
git init                                       # initialise new repo
git clone git@github.com:org/repo.git          # clone via SSH (preferred)
git clone https://github.com/org/repo.git      # clone via HTTPS

# CHECKING STATE:
git status                        # what has changed? what is staged?
git status -s                     # short format: M=modified, A=added, ?=untracked
git diff                          # unstaged changes (working dir vs staging)
git diff --staged                 # staged changes (staging vs last commit)
git diff main..feature-branch     # difference between two branches
git log --oneline -20             # last 20 commits, one line each
git log --oneline --graph --all   # visual branch graph
git show abc1234                  # show a specific commit's changes`}</CodeBox>

        <SubSubTitle>Staging, committing, and remote operations</SubSubTitle>

        <CodeBox label="Getting changes into a commit, and moving commits to/from the remote">{`# STAGING AND COMMITTING:
git add models/silver/orders.sql       # stage specific file
git add -p                             # interactive staging: choose hunks to stage
                                       # (the most powerful add option)
git commit -m "feat: add orders deduplication in Silver layer"
git commit --amend -m "fix: correct commit message"
# --amend: modify the LAST commit (only before pushing!)

# Conventional commit prefixes (industry standard):
# feat: new feature   fix: bug fix   refactor: no behaviour change
# test: test changes  docs: docs only   chore: maintenance   ci: CI config

# REMOTE OPERATIONS:
git remote -v                          # show configured remotes
git fetch origin                       # download remote changes, do NOT merge
git pull origin main                   # fetch + merge (or rebase if configured)
git pull --rebase origin main          # fetch + rebase (cleaner history)
git push origin feature/orders-dedup   # push branch to remote
git push -u origin feature/orders-dedup  # push and set upstream tracking`}</CodeBox>

        <SubSubTitle>Creating, switching, and merging branches</SubSubTitle>

        <CodeBox label="The daily branch operations">{`# CREATING AND SWITCHING:
git branch                             # list local branches (* = current)
git switch -c feature/customer-metrics # create AND switch (most common)

# Always branch from the latest main:
git switch main
git pull origin main
git switch -c feature/orders-backfill

# MERGING:
git switch main
git merge feature/orders-backfill          # merge feature into main
git merge --no-ff feature/orders-backfill  # force a merge commit (preserves history)
git merge --squash feature/orders-backfill # squash all commits into one`}</CodeBox>

        <SubSubTitle>Rebasing, deleting branches, and stashing</SubSubTitle>

        <CodeBox label="Replaying commits, cleanup, and saving work in progress without committing">{`# REBASING — replays your commits on top of another branch (linear history):
git switch feature/orders-backfill
git rebase main          # replay feature commits on top of latest main
                         # if conflicts: fix, then git rebase --continue
                         # to abort:     git rebase --abort

# RULE: never rebase commits that have been pushed to a shared branch.
# Rebasing rewrites history — safe on your local feature branch, dangerous
# on main or any branch others have pulled.

# DELETING BRANCHES:
git branch -d feature/orders-backfill     # delete (safe — refuses if unmerged)
git push origin --delete feature/orders-backfill  # delete remote branch

# STASHING — save work in progress without committing:
git stash push -m "WIP: orders backfill logic"   # stash with a name
git stash list                    # list all stashes
git stash pop                     # apply most recent stash and remove it`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 03 — Branching Strategy ─────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 03 — Branching Strategy" />
        <SectionTitle>Branching Strategies — What Works for Data Projects</SectionTitle>

        <Para>
          Software engineering teams have well-established branching strategies —
          Git Flow, GitHub Flow, trunk-based development. Data engineering projects
          have specific needs that influence which strategy works best: dbt model
          changes that affect multiple downstream consumers, pipelines that must not
          break overnight runs, and data quality that cannot be &ldquo;rolled back&rdquo; the
          way application code can.
        </Para>

        <SubTitle>GitHub Flow — one option for data teams</SubTitle>

        <Para>
          GitHub Flow is one approach: a main branch, short-lived feature branches,
          and pull requests for review. Teams can configure branch protection and
          required checks; deployment after merge depends on their release process.
        </Para>

        <SubSubTitle>Steps 1-4 — branch, commit small, push, open the PR</SubSubTitle>

        <CodeBox label="GitHub Flow for a dbt data project — the first half of the workflow">{`1. KEEP MAIN DEPLOYABLE
   Aim to keep main ready to release; production may be on an earlier commit.
   Configure branch protection and require reviewed pull requests.
   Deployment after merge may be automatic or require approval.

2. CREATE A FEATURE BRANCH FOR EVERY CHANGE
   git switch main && git pull origin main
   git switch -c feat/add-customer-ltv-model
   # Branch naming: feat/..., fix/..., refactor/..., hotfix/...

3. MAKE SMALL, FOCUSED COMMITS
   git add models/gold/customer_ltv.sql
   git commit -m "feat: add customer lifetime value Gold model"
   git add tests/gold/customer_ltv.yml
   git commit -m "test: add not_null and positive_value tests for LTV"
   # Why small commits? Easier to review, easier to revert, easier to bisect.

4. PUSH AND OPEN A PULL REQUEST
   git push -u origin feat/add-customer-ltv-model
   # PR description should include: what changed and why, tests added,
   # how to verify the output, and any downstream impact.`}</CodeBox>

        <SubSubTitle>Steps 5-8 — CI, review, merge, deploy</SubSubTitle>

        <CodeBox label="GitHub Flow — the second half of the workflow">{`5. CI RUNS AUTOMATICALLY ON PUSH
   # dbt compile renders SQL; configured CI builds and tests models
   # (data quality checks pass), sqlfluff lint (SQL style)
   # If CI fails, fix before requesting review

6. CODE REVIEW
   # At least one other data engineer checks: is the SQL logic correct?
   # Are edge cases (NULLs, duplicates) handled? Are tests comprehensive?
   # Is naming consistent with existing conventions?

7. SQUASH AND MERGE (or merge commit)
   # One option is squashing feature branch commits into one:
   # "feat: add customer lifetime value Gold model (#47)"

8. DEPLOY
   # If configured, merge to main can trigger dbt run + test in production.
   # If production tests fail, assess rollback and data repair under the incident plan.`}</CodeBox>

        <SubTitle>Trunk-based development — for experienced teams</SubTitle>

        <Para>
          Trunk-based development is an even simpler strategy: everyone commits
          directly to main (or short-lived branches merged within a day). It
          requires strong CI that catches problems before they reach production,
          and feature flags for work-in-progress that should not yet be visible.
          Short-lived changes reduce branch divergence, although the resulting
          history and conflict rate depend on the team's practices.
        </Para>

        <CompareTable
          headers={[
            { label: 'Dimension' },
            { label: 'GitHub Flow', color: '#00e676' },
            { label: 'Trunk-Based', color: '#7b61ff' },
            { label: 'Git Flow', color: '#f97316' },
          ]}
          keys={['dim', 'github', 'trunk', 'gitflow']}
          rows={[
            { dim: 'Branch lifetime', github: 'Days to a week', trunk: 'Hours to a day', gitflow: 'Weeks (feature branches)' },
            { dim: 'Complexity', github: 'Low — easy to learn', trunk: 'Very low', gitflow: 'High — many branch types' },
            { dim: 'CI requirement', github: 'Strong CI needed', trunk: 'Very strong CI needed', gitflow: 'Moderate' },
            { dim: 'Release control', github: 'Continuous deployment', trunk: 'Continuous deployment', gitflow: 'Scheduled releases' },
            { dim: 'Potential fit', github: 'Review-focused teams', trunk: 'Strong automation', gitflow: 'Versioned releases' },
            { dim: 'Merge conflicts', github: 'Depends on overlap', trunk: 'Short divergence', gitflow: 'Long divergence can increase risk' },
          ]}
        />

        <Callout type="tip">
          <strong>Choosing a strategy:</strong> GitHub Flow is a useful starting
          point for reviewed changes. Trunk-based development benefits from strong
          automation; Git Flow may suit release-oriented teams. Protection depends
          on configuration and review, not the branch names alone.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 04 — .gitignore for Data Projects ────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 04 — .gitignore" />
        <SectionTitle>.gitignore — What Never Goes Into a Data Repository</SectionTitle>

        <Para>
          The .gitignore file lists patterns for intentionally untracked files that
          Git should ignore. It does not stop tracking files already in the index,
          remove historical copies, or prevent an explicit forced add.
          For data projects, the consequences of committing the wrong things range
          from annoying (large binary files that bloat the repository forever) to
          catastrophic (secrets that give attackers access to production databases).
        </Para>

        <SubSubTitle>Secrets and raw data files</SubSubTitle>

        <CodeBox label="The two highest-stakes categories">{`# ── SECRETS — never commit real credentials ───────────────────────────────
# Local environment variables and credential files
.env
.env.*
*.pem
*.key
*_credentials.json
# Ignore local dbt profiles; a secret-free profiles.yml.example is separate.
profiles.yml

# ── DATA FILES — keep sensitive and production exports out of Git ─────────
*.csv
*.parquet
*.json.gz
data/
raw/
output/
# EXCEPTION: reviewed, synthetic, non-sensitive fixtures and dbt seeds.
!tests/fixtures/small_sample.csv
!tests/fixtures/sample_orders.parquet
!seeds/*.csv`}</CodeBox>
        <Para>
          These are real <code>.gitignore</code> patterns: comments belong on their
          own lines, not after a pattern. Git cannot re-include a file if its parent
          directory is ignored; adjust parent patterns first. The fixture exceptions
          assume <code>tests/fixtures</code> and <code>seeds</code> are not ignored.
          Check patterns before adding files and review staged changes.
        </Para>

        <SubSubTitle>Generated outputs, Python, and notebooks</SubSubTitle>

        <CodeBox label="Everything that gets rebuilt automatically">{`# ── GENERATED OUTPUTS — rebuilt by running the pipeline ───────────────────
target/
dbt_packages/
logs/
*.log

# ── PYTHON ──────────────────────────────────────────────────────────────
__pycache__/
*.py[cod]
.venv/
venv/
.pytest_cache/
.coverage
.mypy_cache/
.ruff_cache/

# ── JUPYTER NOTEBOOKS — output cells can contain data ─────────────────────
# Option 1: ignore all notebooks (*.ipynb)
# Option 2: commit notebooks but strip outputs first:
#   pip install nbstripout && nbstripout --install
.ipynb_checkpoints/`}</CodeBox>

        <SubSubTitle>OS/editor files, Airflow, Terraform, and checking your work</SubSubTitle>

        <CodeBox label="The remaining categories — .gitignore patterns">{`.DS_Store
Thumbs.db
.idea/
.vscode/settings.json

# ── AIRFLOW ──────────────────────────────────────────────────────────────
airflow.db
airflow-webserver.pid

# ── TERRAFORM ────────────────────────────────────────────────────────────
*.tfstate
.terraform/
*.tfvars`}</CodeBox>

        <CodeBox label="Check ignore behavior from a terminal">{`# CHECKING WHAT WOULD BE IGNORED:
git check-ignore -v filename                 # why is this file being ignored?
git ls-files --others --ignored --exclude-standard  # ignored untracked files
git ls-files --cached --ignored --exclude-standard  # tracked files matching rules`}</CodeBox>
        <Para>
          To stop tracking a non-secret local configuration file, review the path
          and use <code>git rm --cached -- path</code>; this removes it from the
          index while keeping the local file. Commit the change and verify the
          ignore rule. This does not remove older commits. For a leaked secret,
          revoke or rotate it first and follow the incident process below.
        </Para>

        <SubTitle>What happens when you accidentally commit a secret</SubTitle>

        <Para>
          Committing a secret to a git repository — even briefly, even to a private
          repo — is a serious security incident. A later deletion does not remove the
          file from previous commits, and clones or caches may retain it. Secret
          scanning coverage depends on configuration and provider support. If the
          repo is ever made public, the secret is exposed.
        </Para>

        <SubSubTitle>Step 1-2 — rotate the secret, then assess history cleanup</SubSubTitle>

        <CodeBox label="Immediate rotation, then a coordinated cleanup assessment">{`# SITUATION: you committed a .env file with a real API key

# STEP 1: Immediately rotate/revoke the secret
# Go to Stripe/AWS/GCP console and revoke the leaked key RIGHT NOW.
# Record the incident and follow your incident-response process.

# STEP 2: Coordinate a scoped history-cleanup plan with repository owners.
# A history rewrite can remove a path from selected refs but cannot revoke a key,
# clean every clone, or guarantee removal from cached artifacts or provider views.
# Practice on a disposable mirror and follow GitHub's sensitive-data guidance.`}</CodeBox>

        <SubSubTitle>Step 3-4 — coordinate cleanup, notify, and prevent recurrence</SubSubTitle>

        <CodeBox label="Completing the cleanup and closing the gap for next time">{`# STEP 3: Repository owners review affected refs, protected branches, tags,
# forks, caches, artifacts, and the approved publication procedure.
# Never force-push every branch or tag as a routine incident response.

# STEP 4: Notify collaborators and coordinate their clone cleanup or re-clone.
# Contact the hosting provider about cached views when appropriate.

# PREVENT RECURRENCE:
# 1. Add .env and credential files to .gitignore.
# 2. Add this repository-root .pre-commit-config.yaml:
#
# repos:
#   - repo: https://github.com/gitleaks/gitleaks
#     rev: v8.24.2
#     hooks:
#       - id: gitleaks
#
# 3. Install and run the hook:
python -m pip install pre-commit
# Install Go if the selected hook environment requires it.
pre-commit install
pre-commit run --all-files
#
# Also enable server-side secret scanning in the repository.`}</CodeBox>
        <Callout type="warning">
          Client-side hooks can be bypassed and do not remove a secret already committed.
          Enforce scanning in CI or on the server as well. If a credential is exposed, revoke
          or rotate it with its issuer immediately; history cleanup is a separate, coordinated step.
        </Callout>
      </section>

      <Divider />

      {/* ── Part 05 — Large Files and Git LFS ───────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 05 — Large Files" />
        <SectionTitle>Large Files — Git LFS and What Belongs in Object Storage</SectionTitle>

        <Para>
          Git is designed for text files — code, SQL, YAML, Markdown. It handles
          binary and large files differently from text; repeated versions can make
          history and transfers expensive. Deleting a 100 MB Parquet file in a later
          commit does not remove the earlier version from reachable history. Exact
          storage and transfer depend on compression, history, and clone options.
        </Para>

        <Para>
          Production datasets and sensitive exports generally belong in controlled
          storage (S3, ADLS, GCS), not Git. Small reviewed synthetic fixtures and
          reference data may appropriately live alongside the code.
        </Para>

        <SubTitle>Git LFS — for the large binary files that do belong in the repo</SubTitle>

        <Para>
          Some large files legitimately belong in a repository — ML model weights
          checked in alongside the code that uses them, reference datasets used in
          tests, documentation assets. Git Large File Storage (LFS) handles these
          by replacing the large file in git history with a small pointer file,
          while storing the actual content on an LFS server.
        </Para>

        <SubSubTitle>Setup, tracking, and using LFS</SubSubTitle>

        <CodeBox label="Enabling LFS and tracking file types">{`git lfs install                      # enable LFS (once per machine)

git lfs track "*.parquet"            # track all .parquet files with LFS
git lfs track "*.pkl"                # track model pickle files

# The above commands update .gitattributes:
cat .gitattributes
# *.parquet filter=lfs diff=lfs merge=lfs -text

# IMPORTANT: commit .gitattributes to the repo
git add .gitattributes
git commit -m "chore: configure Git LFS for binary files"

# After tracking is configured, git add/commit works normally:
git add tests/fixtures/sample_orders.parquet
git commit -m "test: add 50k row sample fixture for integration tests"
git push origin main
# → LFS stores the large file on the LFS server
# → The new commit contains an LFS pointer, not the file contents
# → Existing commits are not migrated automatically by git lfs track`}</CodeBox>
        <Para>
          If <code>*.parquet</code> is ignored as shown above, the fixture needs the
          explicit exception shown there before <code>git add</code>. LFS does not
          make sensitive data safe to commit; check repository access and policies.
        </Para>

        <SubSubTitle>Checking LFS status, and where LFS stops being the right tool</SubSubTitle>

        <CodeBox label="LFS limits, and what belongs in object storage instead">{`git lfs ls-files           # list files currently managed by LFS
git lfs status             # LFS status of working directory

# LFS limits and allowances vary by host, plan, billing policy and date.
# Check the provider's current documentation; each new version consumes storage.
# Choose LFS or object storage based on size, access, cost and reproducibility.

# WHAT NEVER USES LFS (goes to object storage instead):
# Production data files (terabytes of Parquet), pipeline outputs,
# archived historical data, ML training datasets.
# → Reference these in your pipeline config as S3/ADLS paths —
#   never check the files themselves into git.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 06 — dbt Git Workflows ──────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 06 — dbt Git Workflows" />
        <SectionTitle>dbt Project Git Workflows — How the Industry Does It</SectionTitle>

        <Para>
          dbt (data build tool) is the most widely adopted transformation layer
          in modern data stacks. A dbt project is a git repository. Every model
          change is a code change that can be reviewed, tested, and deployed
          through git. The dbt + git workflow is one of the things that transformed
          data engineering from ad-hoc SQL scripts to professional software
          engineering practice.
        </Para>

        <SubSubTitle>The dbt project structure in git</SubSubTitle>

        <CodeBox label="dbt project git structure — what goes where">{`freshcart_dbt/                    # git repository root
├── .gitignore                    # includes target/, dbt_packages/, logs/
├── .github/workflows/
│   ├── ci.yml                    # run dbt compile + test on PR
│   └── deploy.yml                # run dbt run + test on merge to main
├── dbt_project.yml               # project config (committed)
├── profiles.yml.example          # TEMPLATE — no real credentials (committed)
│                                 # actual profiles.yml is gitignored
├── models/
│   ├── staging/                  # stg_ models: raw → typed
│   ├── intermediate/             # int_ models: business logic
│   ├── marts/                     # fct_/dim_ prefixes follow dimensional modeling
│   │                              # conventions (covered fully in Lesson 37)
│   │   ├── core/dim_customers.sql       # dim_ = dimension/lookup table
│   │   └── finance/fct_orders.sql       # fct_ = fact/transaction table
│   └── _schema.yml               # model documentation + tests (committed)
├── seeds/                        # small reference CSVs (committed — these are code)
│   └── store_mapping.csv         # 10-row mapping table, fine in git
└── snapshots/                    # SCD2 snapshot definitions

# WHAT IS gitignored: target/, dbt_packages/, logs/, profiles.yml`}</CodeBox>

        <SubTitle>The dbt PR workflow — step by step</SubTitle>

        <SubSubTitle>Steps 1-5 — branch, build, test locally, commit</SubSubTitle>

        <CodeBox label="Adding a new customer lifetime value model to the Gold layer">{`# Step 1: Branch from latest main
git switch main && git pull origin main
git switch -c feat/customer-ltv-gold-model

# Step 2: Create the model — models/marts/finance/fct_customer_ltv.sql

# Step 3: Add schema.yml entry with tests
# models:
#   - name: fct_customer_ltv
#     columns:
#       - name: customer_id
#         tests: [not_null, unique]
#       - name: total_revenue
#         tests: [not_null, {dbt_utils.accepted_range: {min_value: 0}}]

# Step 4: Test locally before committing
dbt compile -s fct_customer_ltv              # render model SQL; not warehouse validation
dbt run -s fct_customer_ltv --target dev     # run against dev database
dbt test -s fct_customer_ltv --target dev    # run data quality tests

# Step 5: Commit with a clear message
git add models/marts/finance/fct_customer_ltv.sql models/marts/finance/_schema.yml
git commit -m "feat: add customer lifetime value fact model

- Aggregates total revenue, order count, and first/last order date
- Used by Finance dashboard LTV widget"`}</CodeBox>

        <SubSubTitle>Steps 6-10 — push, review, merge, verify</SubSubTitle>

        <CodeBox label="The rest of the workflow, from PR to production verification">{`# Step 6: Push and open PR
git push -u origin feat/customer-ltv-gold-model

# Step 7: CI runs if the repository has a configured, eligible workflow

# Step 8: Reviewer checks:
# - Does the SQL handle NULLs correctly?
# - Are there tests for the new columns?
# - Does it join to the correct Silver tables?
# - Does dbt docs show correct lineage?

# Step 9: Merge and deploy
# If configured: merge triggers deploy.yml → dbt run + test in production

# Step 10: Inspect deployment results and production monitoring.
# If your change plan authorizes an additional production test:
dbt test -s fct_customer_ltv --target prod`}</CodeBox>

        <SubTitle>Handling breaking changes in dbt</SubTitle>

        <CodeBox label="A backward-compatible column rename, staged across separate commits">{`# BREAKING CHANGE: orders.total_amount is used in 12 downstream models.
# Renaming it directly breaks all 12 at once. Instead:

# Step 1: add the new column alongside the old one
#   SELECT order_amount AS order_revenue,   -- new name
#          order_amount AS total_amount,    -- OLD name kept for transition
git commit -m "feat: add order_revenue column (deprecating total_amount)"

# Step 2: announce deprecation in schema.yml
#   - name: total_amount
#     description: "DEPRECATED — use order_revenue instead. Removed 2026-04-01."

# Step 3: update all 12 downstream models, each in its own reviewed PR

# Step 4: once every consumer is updated, remove the old column
git commit -m "breaking: remove deprecated total_amount column from fct_orders

All downstream models have been updated to use order_revenue.
Verified in production on 2026-03-31."

# WHY GIT MAKES THIS SAFE: each step is a separate, revertible commit —
# the transition is visible in history, and any step can be rolled back
# by creating a revert commit, subject to conflicts and dependent changes.
# Reverting code alone does not undo data already written.`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 07 — CI/CD with GitHub Actions ─────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 07 — CI/CD" />
        <SectionTitle>CI/CD with GitHub Actions — Automated Testing and Deployment</SectionTitle>

        <Para>
          CI (Continuous Integration) automatically runs tests when code is pushed.
          CD can mean Continuous Delivery (a release is ready for approval) or
          Continuous Deployment (release is automatic). These workflows support
          review and testing, but branch protections, required checks, environment
          approvals, and deployment permissions must be configured separately.
        </Para>

        <Para>
          GitHub Actions is the standard CI/CD tool for repositories hosted on
          GitHub. Every action is defined in a YAML file in{' '}
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}>.github/workflows/</code>.
          These files are committed to the repository and version-controlled like
          any other code.
        </Para>

        <SubSubTitle>The CI workflow — trigger and setup</SubSubTitle>

        <CodeBox label=".github/workflows/ci.yml — manually approved, isolated Snowflake CI">{`name: dbt CI
on:
  workflow_dispatch:

permissions:
  contents: read
jobs:
  dbt-ci:
    runs-on: ubuntu-latest
    environment: ci-reviewed
    timeout-minutes: 30
    env:
      DBT_ACCOUNT: \${{ secrets.SNOWFLAKE_ACCOUNT }}
      DBT_USER: \${{ secrets.SNOWFLAKE_CI_USER }}
      DBT_PASSWORD: \${{ secrets.SNOWFLAKE_CI_PASSWORD }}
      DBT_ROLE: \${{ secrets.SNOWFLAKE_CI_ROLE }}
      DBT_WAREHOUSE: \${{ secrets.SNOWFLAKE_CI_WAREHOUSE }}
      DBT_DATABASE: FRESHCART_CI
      DBT_SCHEMA: dbt_ci_\${{ github.run_id }}_\${{ github.run_attempt }}
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.11'
      - name: Install dependencies
        run: |
          pip install dbt-snowflake==1.8.0
          dbt deps`}</CodeBox>

        <SubSubTitle>Writing profiles with per-run isolation</SubSubTitle>

        <CodeBox label="Profile for an explicitly configured CI account">{`      - name: Write dbt profiles
        run: |
          mkdir -p ~/.dbt
          cat > ~/.dbt/profiles.yml <<'PROFILES'
          freshcart:
            target: ci
            outputs:
              ci:
                type: snowflake
                account: "{{ env_var('DBT_ACCOUNT') }}"
                user: "{{ env_var('DBT_USER') }}"
                password: "{{ env_var('DBT_PASSWORD') }}"
                role: "{{ env_var('DBT_ROLE') }}"
                warehouse: "{{ env_var('DBT_WAREHOUSE') }}"
                database: "{{ env_var('DBT_DATABASE') }}"
                schema: "{{ env_var('DBT_SCHEMA') }}"
                threads: 4
          PROFILES
        # Match "freshcart" to the profile in dbt_project.yml.`}</CodeBox>

        <SubSubTitle>Compile, build and test in CI</SubSubTitle>

        <CodeBox label="Render SQL, then execute models and tests">{`      - name: dbt compile
        run: dbt compile --target ci
        # Renders dbt SQL; this does not prove warehouse SQL executes correctly.

      - name: dbt build
        run: dbt build --target ci
        # Executes selected resources and tests in DAG order.
        # Project sources must be accessible to the CI role.`}</CodeBox>

        <Para>
          This is a manually dispatched example, not automatic PR validation.
          Select the exact reviewed ref and configure required reviewers for the
          <code>ci-reviewed</code> environment before enabling it. An environment
          name by itself does not require approval. Same-repository PR code can
          also be untrusted: never give it secrets merely because it is not a fork.
          Use separate low-privilege CI credentials and isolated, non-sensitive data.
          Configure the secrets, warehouse, role, database and source grants before
          using this example. The unique schema is not automatically deleted:
          establish a reviewed, narrowly scoped cleanup procedure and a scheduled
          fallback for cancelled jobs before enabling CI. Custom schema-generation
          macros may create additional schemas; include those in isolation and cleanup.
          Define a safe separate process for external contributions without exposing
          secrets to untrusted code; a run not performed is not a passing warehouse test.
        </Para>
        <SubSubTitle>Optional: state-based CI and deferral</SubSubTitle>
        <CodeBox label="Optional commands after supplying a trusted baseline manifest">{`# Download a trusted prior production manifest to ./prod-manifest/manifest.json
# before running these commands. Do not use the current run's target/ manifest.
dbt run --target ci --select state:modified+ --defer --state ./prod-manifest
dbt test --target ci --select state:modified+ --defer --state ./prod-manifest
# Selection includes modified nodes and their descendants.
# Deferred references may resolve across CI and production environments.
# Check access, data sensitivity, source freshness and test semantics first.`}</CodeBox>

        <SubSubTitle>The production deployment workflow</SubSubTitle>

        <CodeBox label=".github/workflows/deploy.yml — runs when a PR merges to main">{`name: dbt Deploy
on:
  push:
    branches: [main]

jobs:
  dbt-deploy:
    runs-on: ubuntu-latest
    environment: production   # approval only if configured in environment settings
    permissions:
      contents: read
    env:
      DBT_ACCOUNT: \${{ secrets.SNOWFLAKE_ACCOUNT }}
      DBT_USER: \${{ secrets.SNOWFLAKE_PROD_USER }}
      DBT_PASSWORD: \${{ secrets.SNOWFLAKE_PROD_PASSWORD }}
      DBT_ROLE: \${{ secrets.SNOWFLAKE_PROD_ROLE }}
      DBT_WAREHOUSE: \${{ secrets.SNOWFLAKE_PROD_WAREHOUSE }}
      DBT_DATABASE: FRESHCART_PROD
      DBT_SCHEMA: ANALYTICS
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: '3.11' }
      - run: |
          pip install dbt-snowflake==1.8.0
          dbt deps
      - name: Write production profiles
        run: |
          mkdir -p ~/.dbt
          cat > ~/.dbt/profiles.yml <<'PROFILES'
          freshcart:
            target: prod
            outputs:
              prod:
                type: snowflake
                account: "{{ env_var('DBT_ACCOUNT') }}"
                user: "{{ env_var('DBT_USER') }}"
                password: "{{ env_var('DBT_PASSWORD') }}"
                role: "{{ env_var('DBT_ROLE') }}"
                warehouse: "{{ env_var('DBT_WAREHOUSE') }}"
                database: "{{ env_var('DBT_DATABASE') }}"
                schema: "{{ env_var('DBT_SCHEMA') }}"
                threads: 4
          PROFILES`}</CodeBox>

        <SubSubTitle>Running the deploy, and alerting on failure</SubSubTitle>

        <CodeBox label="dbt run + test in production, with a Slack alert if either fails">{`      - name: dbt run
        run: dbt run --target prod
      - name: dbt test
        run: dbt test --target prod

      - name: Notify on failure
        if: failure()
        env:
          SLACK_WEBHOOK: \${{ secrets.SLACK_WEBHOOK }}
        run: |
          curl --fail-with-body --silent --show-error -X POST "$SLACK_WEBHOOK" \\
            -H 'Content-type: application/json' \\
            -d '{"text": ":red_circle: dbt deploy failed on main — check GitHub Actions"}'

      - name: Generate docs
        if: success()
        run: dbt docs generate --target prod`}</CodeBox>
        <Para>
          Deployment is illustrative: configure production environment protection,
          credentials, grants, branch protection, dependency versions and alerting
          for your organization. Generated docs remain on the runner unless a
          separate publishing step is configured. GitHub masks many secret values,
          but masking is not a guarantee against disclosure.
        </Para>

        <SubTitle>GitHub Actions for Python pipelines</SubTitle>

        <CodeBox label=".github/workflows/pipeline-tests.yml — lint, type-check, test with coverage">{`name: Pipeline Tests
on:
  pull_request:
    paths: ['pipelines/**', 'tests/**', 'requirements*.txt']

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: '3.11' }
      - name: Cache pip dependencies
        uses: actions/cache@v4
        with:
          path: ~/.cache/pip
          key: \${{ runner.os }}-pip-\${{ hashFiles('requirements.txt') }}
      - run: pip install -r requirements.txt -r requirements-dev.txt
      - name: Lint and type-check
        run: |
          ruff check pipelines/ tests/
          mypy pipelines/ --ignore-missing-imports
      - name: Run unit tests with coverage
        run: pytest tests/unit/ --cov=pipelines --cov-report=xml --cov-fail-under=80 -v`}</CodeBox>
      </section>

      <Divider />

      {/* ── Part 08 — Undoing Mistakes ───────────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 08 — Undoing Mistakes" />
        <SectionTitle>Undoing Mistakes — The Right Tool for Each Situation</SectionTitle>

        <Para>
          Every data engineer eventually needs to undo something in git. The key
          is choosing the right undo command for each situation — using the wrong
          one can make a bad situation worse, especially when working on a shared
          branch that others have already pulled.
        </Para>

        <Para>
          Reset, amend, and rebase can rewrite history; coordinate before using them
          on shared commits. Revert preserves history and is often preferable on
          shared branches, but can conflict, affect dependent work, and requires
          validation. Neither command automatically repairs warehouse data.
        </Para>

        <SubSubTitle>git revert — safe on shared branches</SubSubTitle>

        <CodeBox label="Adds a new commit that undoes a previous one, history intact">{`git revert abc1234            # create a new commit that reverses abc1234
git revert HEAD               # revert the most recent commit

# Example: a bad model was deployed to production
# git log --oneline shows:
# f8a3b2c  feat: update customer LTV formula ← this is wrong
# abc1234  feat: add store revenue model

git revert f8a3b2c            # creates: "Revert feat: update customer LTV formula"
git push origin main          # subject to branch protection and review policy
# For a merge commit, select the appropriate mainline parent: git revert -m 1 <merge>.
# Confirm the parent with git show; resolve conflicts and test before deploying.`}</CodeBox>

        <SubSubTitle>git reset — rewrites history, local-only</SubSubTitle>

        <CodeBox label="Three modes, from softest to most destructive">{`# NEVER use on a shared branch that others have pulled.
git reset --soft HEAD~1       # undo last commit, KEEP changes staged
                              # use to: re-commit with a different message

git reset --mixed HEAD~1      # undo last commit, KEEP changes unstaged (default)

git reset --hard HEAD~1       # undo last commit, DISCARD all changes
                              # DESTRUCTIVE: changes are gone`}</CodeBox>

        <SubSubTitle>git restore, and the decision tree</SubSubTitle>

        <CodeBox label="Discarding working-directory changes, and choosing the right tool">{`git restore orders.sql           # discard all unstaged changes to orders.sql
git restore --staged orders.sql  # unstage a file (keep changes in working dir)

# DECISION TREE:
# Has the commit been pushed to a shared branch?
#   YES → git revert (adds new commit, history preserved)
#   NO  → git reset --soft/--mixed/--hard, depending on what to keep
# Just want to discard file changes (not commits)? → git restore filename
# Accidentally staged a file? → git restore --staged filename`}</CodeBox>

        <SubSubTitle>git reflog — a local recovery aid</SubSubTitle>

        <CodeBox label="Recovering commits that a reset --hard appeared to destroy">{`git reflog                    # show all recent HEAD positions
# f8a3b2c (HEAD -> main) HEAD@{0}: commit: feat: update LTV formula
# 9f8e7d6 HEAD@{2}: reset: moving to HEAD~1   ← you reset here
# 1b2c3d4 HEAD@{3}: commit: fix: correct NULL handling  ← this was "lost"

# Inspect and preserve the recovered commit without moving your current branch:
git show 1b2c3d4
git switch -c recovery-branch 1b2c3d4

# Reflogs are local; expiry varies by reachability and configuration.
# Uncommitted changes may not be recoverable through reflog.`}</CodeBox>

        <SubSubTitle>git cherry-pick — moving one commit to another branch</SubSubTitle>

        <CodeBox label="Applying a specific commit without merging the whole branch">{`# SCENARIO: a critical bug fix was committed on feature/orders-fix but
# needs to be deployed to main NOW without waiting for the full PR

git switch main
git cherry-pick abc1234        # apply commit abc1234 to main
git push origin main           # deploy the fix

git cherry-pick --no-commit abc1234   # applies changes but does not commit
git status                            # review what was applied
git commit -m "hotfix: cherry-pick orders fix from feature branch"`}</CodeBox>

        <Output>{`COMMON RECOVERY SCENARIOS:

"I made an unpushed commit on main instead of my feature branch"
  git branch fix/my-feature HEAD
  # Review your working tree and coordinate before moving main back.

"I pushed a broken commit to main and need to revert urgently"
  git revert bad_commit_hash && git push origin main

"I accidentally deleted a branch"
  # Inspect available local reflogs and known commit IDs; recovery is not guaranteed.
  git reflog --all
  git switch -c feat/deleted-branch recovered_hash`}</Output>
      </section>

      <Divider />

      {/* ── Part 09 — Git for Collaboration ──────────────────────────── */}
      <section style={{ marginBottom: 64 }}>
        <SectionTag text="// Part 09 — Collaboration Patterns" />
        <SectionTitle>Collaboration — Pull Requests, Code Review, and Conflict Resolution</SectionTitle>

        <SubSubTitle>Writing a PR description that gets reviewed quickly</SubSubTitle>

        <CodeBox label="The sections a good data engineering PR always includes">{`Title: feat: add daily store revenue Gold model (#47)

## What
Adds gold.daily_store_revenue — aggregates delivered order revenue per
store per day, with 7-day moving averages and month-to-date totals.

## Why
Powers the FreshCart Revenue Dashboard. Currently a direct 4-minute
Snowflake query — this pre-aggregated model reduces it to <1 second.

## Changes
- models/marts/finance/daily_store_revenue.sql (new)
- models/marts/finance/_schema.yml (updated — new model + tests)

## How to verify
dbt run -s daily_store_revenue --target dev
SELECT * FROM dev.daily_store_revenue WHERE order_date = '2026-03-17' LIMIT 10
Expected: 10 rows (one per store), all revenue values > 0

## Downstream impact
The Revenue Dashboard will use this model once deployed. No existing
models reference it.`}</CodeBox>

        <SubSubTitle>Reviewing a data engineering PR</SubSubTitle>

        <CodeBox label="The four things every review should check">{`1. CORRECTNESS
   Does the SQL logic match the description? Are NULLs handled explicitly?
   Could the JOINs produce duplicates? Are edge cases handled?

2. PERFORMANCE
   Does it filter early (before JOINs)? Correlated subqueries that should
   be JOINs? For Snowflake: does it filter on the clustering key?

3. TESTS
   not_null on required columns? unique on grain columns? relationship
   tests for FK columns?

4. NAMING AND CONVENTIONS
   snake_case columns? Correct model prefix (stg_/int_/fct_/dim_)?
   Schema.yml documentation for all new columns?`}</CodeBox>

        <SubTitle>Resolving merge conflicts</SubTitle>

        <SubSubTitle>The conflict markers, and choosing the resolution</SubSubTitle>

        <CodeBox label="What a conflict looks like, and how to resolve it">{`git merge feature/orders-fix
# CONFLICT (content): Merge conflict in models/silver/orders.sql

# In the conflicted file:
#  WITH base AS (SELECT * FROM raw.orders
# <<<<<<< HEAD (main branch version)
#      WHERE status IN ('placed', 'confirmed', 'delivered', 'cancelled')
# =======
#      WHERE status IN ('placed', 'confirmed', 'delivered', 'cancelled', 'refunded')
# >>>>>>> feature/orders-fix (incoming branch version)
#  )

# <<<<<<< HEAD: your current branch's version. =======: separator.
# >>>>>>> branch: the incoming branch's version.
# Choose which to keep (or write a new version combining both), then:
git add models/silver/orders.sql    # mark as resolved
git commit                          # complete the merge`}</CodeBox>

        <SubSubTitle>Merge tools, aborting, and preventing conflicts up front</SubSubTitle>

        <CodeBox label="Escape hatches, and the habits that keep conflicts rare">{`git mergetool                       # opens a configured visual merge tool
git merge --abort                   # abandon the merge, go back to pre-merge state

# PREVENTING CONFLICTS:
# 1. Keep feature branches short-lived (< 1 week)
# 2. Pull and rebase frequently: git pull --rebase origin main
# 3. Communicate if two people need the same file
# 4. One dbt model per file — conflicts are per-file, so isolated files
#    mean isolated changes`}</CodeBox>
      </section>

      <Divider />

      {/* ── Misconceptions ────────────────────────────────────────────── */}
      <section style={{ marginBottom: 64 }} data-toc-kind="myth">
        <SectionTag text="// Misconceptions" />
        <SectionTitle>Five Misconceptions About Git for Data Engineering</SectionTitle>

        {[
          {
            wrong: '"Deleting a committed secret file in a new commit removes it from the repository"',
            right: 'Deleting a file in a later commit leaves it in earlier commits that contained it. Revoke or rotate the credential first and follow the incident process. A coordinated history rewrite can reduce exposure in selected refs, but cannot erase existing clones, caches, artifacts, or forks.',
          },
          {
            wrong: '"git reset is a generally safe way to undo a commit, same as git revert"',
            right: 'Reset moves a branch and can discard work; avoid rewriting shared history without coordination. Revert adds a commit and preserves history, but can conflict or break dependent changes. Review, test, and repair affected data separately.',
          },
          {
            wrong: '"dbt_packages/ and target/ should be committed so CI doesn\'t need to rebuild them"',
            right: 'Part 06 is explicit that these are generated, not source — like node_modules, they\'re rebuilt from dbt_project.yml and packages.yml by dbt deps. This lesson\'s Error Library shows exactly what happens when a CI workflow skips that step: dbt deps failing with a missing-package error because nothing installed it first.',
          },
          {
            wrong: '"Renaming a widely-used dbt column is safe as long as you update the SQL correctly"',
            right: 'Part 06\'s breaking-change section is built around the actual risk: even a perfectly correct rename breaks every one of the 12 downstream models simultaneously the moment it merges. The staged migration (add the new column, deprecate the old one, migrate consumers, then remove it) is what keeps that from becoming a production incident.',
          },
          {
            wrong: '"CI running the full dbt project on every PR is just how dbt CI works"',
            right: 'Part 07 shows an optional state:modified+ and --defer approach. It needs a trusted previous manifest, compatible access and careful attention to references across environments. Actual speed and coverage depend on the project; a full build remains useful when practical.',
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
        <SectionTitle>A Bad Deployment and a Safe Recovery — Using Git Correctly</SectionTitle>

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
            Scenario — FreshCart · Finance team raises alarm at 09:15 AM
          </div>

          <Para>
            A colleague merged a PR at 8:55 AM that refactored the
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}> fct_orders</code> model.
            The merge triggered the deploy CI which ran dbt — all tests passed.
            At 9:15 AM the finance team calls: &ldquo;The revenue dashboard shows zero
            for March 17th. Something is wrong.&rdquo;
          </Para>

          <SubSubTitle>Step 1 — identify the bad commit</SubSubTitle>

          <CodeBox label="Finding what changed, and spotting the exact bug">{`git log --oneline -5
# f8a3b2c  (HEAD -> main) refactor: simplify fct_orders CTE chain (#52)
# abc1234  feat: add store_tier dimension (#51)

git show f8a3b2c -- models/marts/finance/fct_orders.sql
# Shows the diff — you spot it immediately:
# -  WHERE o.status = 'delivered'
# +  WHERE o.status = 'complete'
# The status value was changed to 'complete', which does not exist —
# zero rows match.`}</CodeBox>

          <SubSubTitle>Steps 2-6 — revert, deploy, verify, and fix properly</SubSubTitle>

          <CodeBox label="The full recovery, from revert to re-opening the PR with a fix">{`# Step 2: Revert immediately (do NOT reset — this is shared main)
git revert f8a3b2c --no-edit
# Creates: Revert "refactor: simplify fct_orders CTE chain (#52)"

# Step 3: Push the revert — this triggers another deploy
git push origin main

# Step 4: Monitor CI — deploy runs dbt run + test, tests pass, deploy succeeds

# Step 5: Verify the dashboard recovered
# SELECT COUNT(*) FROM prod.fct_orders WHERE order_date = '2026-03-17'
# Returns: 48,234 rows ← correct

# Step 6: Fix the original PR properly — correct the WHERE clause and add
# a recency test that would have caught this:
#   - dbt_utils.recency: {datepart: day, field: order_date, interval: 1}
# Re-open the PR with the fix.`}</CodeBox>

          <Output>{`Total time from alarm to recovery: 8 minutes. The revert was safe because
it added a new commit rather than rewriting history — CI/CD could
immediately redeploy it just like any other push to main. A git reset
would have required a force push, coordination with everyone who had
pulled main, and risked confusing CI about what state to deploy.`}</Output>

          <Para>
            This illustrative recovery assumes the revert applies cleanly, the
            deployment is authorized, and the model rebuild repairs the affected
            table. In a real incident check dependencies, tests, and persisted data;
            incremental models or external outputs may require a separate replay.
            A recency test alone does not prove revenue or row counts are correct.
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
            q: 'Q1. What is the difference between git revert, git reset, and git restore? When would you use each?',
            a: `These three commands undo changes in different ways and are appropriate for different situations.

git revert applies the inverse of a specified commit as a new commit. The original remains in history, making revert a useful option on shared branches. It can conflict or interact with later changes, however, so review and test the result. Reverting a merge commit requires choosing the mainline parent with -m. A configured deployment may redeploy the code, but you must separately verify and repair data already written.

git reset moves the HEAD pointer backward in the commit history, effectively removing commits from the branch. The --soft flag keeps the removed commits' changes as staged changes. The --mixed flag (default) keeps them as unstaged changes. The --hard flag discards them entirely. Because reset rewrites history, it is only safe on commits that have not been pushed to a shared branch. If you accidentally committed debug code to your local feature branch and want to clean it up before pushing, git reset is the right tool.

git restore operates on the working directory and staging area — it does not touch commits at all. git restore filename discards uncommitted changes to a file. git restore --staged filename unstages a file without discarding the changes. Use this when you want to throw away edits in your working directory or un-add a file you accidentally staged.`,
          },
          {
            q: 'Q2. What should a data engineering team put in .gitignore, and why is each category important?',
            a: `A data engineering .gitignore has four critical categories, each with different consequences for getting them wrong.

Secrets are the most critical — API keys, database passwords, .env files, GCP credential JSON files, dbt profiles.yml with real connection strings. A later deletion does not remove a secret from earlier commits. Anyone with access to those commits or copies may extract it. Immediately revoke or rotate the credential and follow incident procedures; coordinate any history cleanup rather than assuming it removes all copies.

Data files — CSV, Parquet, JSON exports, binary data — require care. Production and sensitive datasets generally belong in access-controlled storage, referenced by path in pipeline configuration. Small reviewed synthetic fixtures and reference seeds can be appropriate in Git. Large or frequently changing binaries can inflate repository history and transfer costs, even if deleted in a later commit; clone options and compression affect the actual transfer.

Generated outputs — dbt's target/ directory, compiled SQL, run artifacts, __pycache__, .pyc files, virtual environments — are rebuilt from source code. Committing them creates noise in git diffs (every run changes timestamps), wastes storage, and creates conflicts when multiple people run the same tool.

Notebook outputs — Jupyter notebook cells can embed dataframe outputs, charts, or even raw data in the notebook JSON. Without stripping outputs before committing, notebooks create large, noisy diffs and can accidentally leak data. Use nbstripout to automatically strip outputs before commits.`,
          },
          {
            q: 'Q3. Describe the GitHub Flow branching strategy and why it works well for data teams.',
            a: `GitHub Flow is built around one rule: the main branch is always deployable, and every change goes through a short-lived feature branch and a pull request.

The workflow has six steps. Create a branch from the latest main, giving it a descriptive name that indicates what the change is. Make small, focused commits on the branch. Push the branch and open a pull request. A configured CI workflow can render SQL with dbt compile and execute models and tests against an isolated warehouse. Team members review the SQL logic, test coverage, and naming conventions. On approval, the branch is merged; deployment can be automatic or require approval.

This works well for data teams for several specific reasons. Short-lived branches mean less divergence from main, fewer merge conflicts, and smaller, more reviewable PRs. The PR review step catches logic errors in SQL before they reach production — a reviewer who notices a missing COALESCE or a WHERE clause that accidentally excludes NULLs prevents a data quality incident. The CI integration with dbt test means data quality tests run automatically on every proposed change, not just manually when an engineer remembers. The always-deployable main branch means that when something breaks in production, a revert commit is a valid and immediate recovery path.

Git Flow adds develop, release, and hotfix branches. Its extra coordination may be useful for versioned or regulated releases but unnecessary for some continuously deployed projects. Choose a strategy based on release, team and compliance needs.`,
          },
          {
            q: 'Q4. How would you set up a GitHub Actions workflow that automatically runs dbt tests on every pull request?',
            a: `A CI workflow for a dbt project can live in .github/workflows/ci.yml and run on pull_request events targeting main. Automatic checks that execute untrusted PR code must not receive warehouse credentials or sensitive data. The example in Part 07 instead uses a manually approved workflow for a reviewed ref.

The workflow needs to: check out the code, install Python and the appropriate dbt adapter (dbt-snowflake, dbt-bigquery, etc.), configure a dbt profiles.yml using environment variables populated from secrets, and run dbt deps. dbt compile renders SQL but does not validate all SQL against the warehouse; dbt build executes selected resources and tests with suitable warehouse permissions.

One possible optimisation is state-based selection: dbt run --select state:modified+ --defer --state ./prod-manifest. This requires a trusted earlier production manifest.json artifact (for example, stored in S3 or a workflow artifact), permissions to read deferred relations, and care about mixing environments. Runtime and test coverage depend on the project; measure the tradeoff.

Store database credentials in GitHub Actions secrets and pass them through environment variables rather than embedding them in workflow files or shell commands. Masking is not guaranteed to prevent all disclosures. Same-repository changes can be untrusted too; access to secrets must depend on trust and explicit approvals, not just repository origin. Design a safe review process for all contributions.

For CI isolation, use a unique schema such as dbt_ci_\${{ github.run_id }}_\${{ github.run_attempt }} and confirm project macros and permissions preserve isolation. Configure an independently tested, narrowly scoped cleanup procedure and a scheduled fallback for cancelled runs; if: always() alone does not guarantee cleanup.`,
          },
          {
            q: 'Q5. A colleague accidentally committed and pushed a file containing a production database password to the main branch. What do you do?',
            a: `This is a security incident, not just a git problem. The correct response has four steps in strict priority order.

Step one, and the most important: immediately revoke or rotate the compromised credential with the issuer, and follow the incident-response process. Assume it may have been copied — even private repositories may have been cloned by automated tools or CI systems.

Step two: assess coordinated history cleanup with repository owners. Tools such as git filter-repo and BFG can remove selected content from rewritten history, but rewrites alter commit IDs and may affect protected branches and tags. Test an approved, scoped plan in a disposable mirror and follow the host's sensitive-data-removal guidance; do not blindly force-push all refs.

Step three: notify collaborators and coordinate cleanup of affected clones, forks, caches, artifacts, and provider-held views. Depending on the situation, collaborators may clean their copies or re-clone. A rewrite cannot guarantee all copies are erased.

Step four: prevent recurrence. Add .env and any other credential-containing files to .gitignore immediately. Add a pre-commit hook using detect-secrets or gitleaks that scans staged changes for patterns matching credentials before allowing a commit. Enable GitHub's secret scanning feature in the repository settings — it automatically detects common credential patterns in pushes and notifies repository admins.`,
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
            q: 'Using git add . as the default staging habit instead of reviewing what\'s actually being staged',
            a: 'Part 02\'s workflow section shows git add -p as the deliberate alternative for a reason — a blanket git add . happily stages a stray .env file or a debug print statement right alongside the real change, with nothing forcing a second look before it\'s committed.',
          },
          {
            q: 'Force-pushing to main to "fix" a rejected push instead of pulling and rebasing first',
            a: 'A rejected push can have several causes, including remote changes or branch protection. Fetch and inspect the remote history and rejection message, then follow the repository\'s integration policy. Do not force-push over others\' work or automatically rebase a shared branch.',
          },
          {
            q: 'Rebasing a feature branch that a teammate has already pulled and is building on top of',
            a: 'Part 02 states the rule plainly: rebasing rewrites commit hashes, so anyone who already has the old commits gets a diverged history the moment you rewrite yours. Rebase is for your own unpushed local commits — once a branch is shared, only revert or a merge is safe.',
          },
          {
            q: 'Treating a merge conflict as something to resolve by guessing rather than understanding both changes',
            a: 'Part 09\'s conflict-resolution walkthrough is built around exactly this risk — picking the wrong side of a conflict marker without understanding why the other branch made its change can silently reintroduce a bug that branch existed specifically to fix.',
          },
          {
            q: 'Writing a PR description that just repeats the diff instead of explaining what changed and why',
            a: 'Part 09\'s PR template is deliberately structured around "why" and "how to verify," not just "what" — a reviewer who can\'t tell why a model changed or how to check the output ends up either rubber-stamping the PR or spending extra review cycles asking questions the description should have answered.',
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
            error: `error: failed to push some refs to 'origin' — Updates were rejected because the remote contains work that you do not have locally`,
            cause: 'Someone else pushed commits to the remote branch after you last pulled. Your local branch and the remote branch have diverged — git refuses to push because doing so would overwrite the commits you have not downloaded yet.',
            fix: 'Fetch the remote branch and inspect its history, your worktree and the exact rejection. Coordinate whether to merge or rebase under the repository policy; rebase rewrites commits and may be inappropriate for a shared branch. Resolve conflicts deliberately and test before retrying. Do not force-push to bypass a rejection.',
          },
          {
            error: `WARNING: LF will be replaced by CRLF in pipeline.py. The file will have its original line endings in your working directory`,
            cause: 'Git is configured with core.autocrlf=true (Windows default), which automatically converts Unix line endings (LF) to Windows line endings (CRLF) on checkout and back to LF on commit. When a file has LF endings and you are on Windows, git warns that it will change the line endings. On a team with mixed Windows and Mac/Linux developers, this causes noisy diffs where every line appears changed.',
            fix: 'Add a .gitattributes file to the repository that specifies explicit line ending behaviour: * text=auto (auto-detect text files and normalise), *.py text eol=lf, *.sql text eol=lf, *.sh text eol=lf. Commit this file and all team members run git add --renormalize . to rewrite existing files. This ensures consistent LF endings for all code files regardless of the developer\'s OS, eliminating the warning and the spurious diffs.',
          },
          {
            error: `CONFLICT (content): Merge conflict in models/silver/orders.sql — Automatic merge failed; fix conflicts and then commit the result`,
            cause: 'Two branches both modified the same lines in the same file. Git cannot determine which version to keep without human judgment, so it marks the file with conflict markers and halts the merge.',
            fix: 'Open the conflicted file. Git marks the conflict with <<<<<<< HEAD (your version), ======= (separator), and >>>>>>> branch-name (incoming version). Edit the file to keep the correct version — this may be one branch\'s version, the other\'s, or a combination. Remove all the conflict markers completely. Then git add the file to mark the conflict as resolved and git commit to complete the merge. To prevent conflicts: keep feature branches short-lived and regularly pull and rebase from main (git pull --rebase origin main) to incorporate other people\'s changes before they diverge significantly.',
          },
          {
            error: `dbt Cloud / GitHub Actions: dbt deps failed — Could not find a package with name 'dbt_utils' in packages.yml`,
            cause: 'The project may not declare dbt_utils, may have an incorrect package name or version, or may not have installed the declared dependencies. Inspect packages.yml or dependencies.yml and the exact error before assuming which cause applies.',
            fix: 'Declare the required dbt_utils package and a compatible version in the project dependency file, then run dbt deps before compile, run, or test. Commit the dependency declaration and lockfile as appropriate; normally ignore the installed dbt_packages/ directory. Investigate registry or network errors separately.',
          },
          {
            error: `fatal: refusing to merge unrelated histories`,
            cause: 'The histories being merged have no common ancestor. This can occur when a local repository and a separately initialized remote each have their own root commit; a truly empty remote has no history to merge.',
            fix: 'Inspect git remote -v and both histories first. If the remote is empty, push the intended branch normally. If both histories are real and should be combined, agree on a merge plan and only then consider --allow-unrelated-histories, resolve conflicts, and review the result. Do not force a merge into an unexpected repository.',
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

      <DEWorkshop title="Revert the code and repair the data separately"
        objective="Create a release manifest that makes a dataset reproducible and explains the limits of a Git rollback."
        prerequisites="Git add, commit, diff and branches; understand that pipeline runs write persistent external data.">
        <p>A SQL change incorrectly excludes refunded orders. Reverting the commit restores the transformation logic for future runs, but yesterday's published table remains wrong until it is repaired. Treat code recovery and data recovery as two coordinated operations.</p>
        <WorkshopCode>{`Release manifest
  code_commit:       the reviewed Git commit
  input_manifest:    object versions or snapshot ID, not just mutable paths
  parameters:        interval start/end, business timezone, source version
  runtime:           Python/container and dependency lock versions
  output:            dataset version or table snapshot
  checks:            grain, accepted/rejected counts, reconciled metric
  recovery:          rebuild affected dates into staging and republish`}</WorkshopCode>
        <p>The manifest links the versioned instructions to the input they actually processed. A commit hash alone cannot reproduce a run when “latest.csv” has changed. Store small synthetic fixtures in Git when appropriate, and keep production datasets and credentials in controlled systems.</p>
        <h3>Practice: write the recovery pull request</h3>
        <p>Describe a safe revert of a shared commit, the tests that reproduce the bug and the replay window needed to repair outputs. Explain which action rotates a leaked credential.</p>
        <WorkshopAnswer>
          <p>A reviewed git revert adds a compensating commit without erasing shared history. Add a fixture containing a refund and test the intended metric. Rebuild the affected interval using traceable source inputs and compare old/new results before publication. If a secret leaked, revoke or rotate it with the issuer; deleting a line or adding .gitignore does not invalidate the credential or remove existing history.</p>
          <p>Assessment: explain why Git LFS is storage tooling rather than an access-control policy, and why publishing a sanitized fixture is safer than copying a production export into a repository.</p>
        </WorkshopAnswer>
        <p>Official references: <a href="https://git-scm.com/docs/git-revert">git revert</a>, <a href="https://git-scm.com/docs/gitignore">gitignore</a>, <a href="https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository">GitHub sensitive-data removal</a>, <a href="https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets">Actions secrets</a>, <a href="https://docs.github.com/en/billing/concepts/product-billing/git-lfs">Git LFS billing</a>, <a href="https://docs.getdbt.com/reference/commands/compile">dbt compile</a>, and <a href="https://docs.getdbt.com/reference/node-selection/defer">dbt defer</a>.</p>
      </DEWorkshop>

      <KeyTakeaways items={[
        'Git has three areas: working directory (what you edit), staging area (what will be committed), and repository (committed history). git add moves changes to staging. git commit moves staged changes to history. git diff shows unstaged changes. git diff --staged shows staged changes not yet committed.',
        'GitHub Flow uses short-lived branches and pull requests; branch protection, required CI, and deployment approvals require explicit configuration. Choose a branching model suited to your release and team needs.',
        'Keep credentials, sensitive data and generated outputs out of Git. Ignore rules do not affect already-tracked files; small reviewed synthetic fixtures and reference seeds can be appropriate exceptions.',
        'When a secret is committed, immediately revoke or rotate it and follow the incident process. Coordinate any history cleanup and collaborator action; a rewrite cannot erase all copies.',
        'dbt compile renders SQL; executing models and tests checks warehouse behavior. State-based CI can reduce work but requires a trusted earlier manifest and careful deferral across environments.',
        'GitHub Actions workflows are version-controlled. Use secrets and least-privilege credentials, account for fork PR restrictions, and plan isolation and cleanup of every CI schema.',
        'git revert preserves history but may conflict or require a merge parent; validate the result and repair persistent data separately. Coordinate before rewriting shared history.',
        'git reflog records local reference movements subject to expiry and configuration. It can help recover some committed work, but cannot guarantee recovery of uncommitted changes or remote history.',
        'Merge conflicts are resolved by editing the conflict markers out of the file, keeping the correct version, then git add to mark resolved and git commit to complete the merge. Prevent conflicts by keeping branches short-lived and rebasing frequently: git pull --rebase origin main.',
        'A good data PR includes: what changed and why, what tests were added, how to verify the output, and downstream impact. Review checks: NULL handling, duplicate risk from JOINs, filter pushdown, test coverage on grain columns, and naming consistency.',
      ]} />


      {/* ── Next Module CTA ──────────────────────────────────────────────── */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '24px', marginTop: 40 }}>
        <p style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '.12em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700, margin: '0 0 10px' }}>
          What comes next
        </p>
        <p style={{ fontSize: 15, color: 'var(--text)', lineHeight: 1.85, margin: '0 0 20px' }}>
          Lesson 18 covers REST APIs for data ingestion — authentication, pagination, rate limiting, and how to build robust ingestion classes that handle all three reliably without manual intervention.
        </p>
        <Link href="/learn/data-engineering/working-with-apis" style={{ background: '#00e676', color: '#000', padding: '11px 24px', borderRadius: 7, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block' }}>
          Lesson 18 → Working with APIs — REST, Auth, Pagination, Rate Limits
        </Link>
      </div>
    </LearnLayout>
  )
}
