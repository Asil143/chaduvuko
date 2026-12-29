import type { Metadata } from 'next'
import Link from 'next/link'
import { LearnLayout } from '@/components/content/LearnLayout'
import { sectionTitle } from '@/lib/site-title'

export const metadata: Metadata = {
  title: sectionTitle('Job Search and Offers Guide — From Applications to Negotiation'),
  description: 'Run a measurable tech job search with role targeting, outreach templates, pipeline reviews, scam safeguards, and a structured offer and negotiation framework.',
  alternates: { canonical: '/learn/interview/job-search' },
}

export default function JobSearchGuidePage() {
  return (
    <LearnLayout
      title="Job Search and Offers Guide — From Applications to Negotiation"
      description="A job search is a pipeline: targeted applications in, conversations out. This guide shows how to run it deliberately, track it, and handle offers with confidence."
      section="Career prep"
      readTime="25 min"
      updatedAt="December 2026"
      breadcrumbs={[
        { label: 'Career prep', href: '/learn/interview' },
        { label: 'Job search and offers', href: '/learn/interview/job-search' },
      ]}
    >
      <div className="career-guide">
        <section className="career-guide__overview" aria-label="Job search operating plan">
          <span className="career-guide__eyebrow">A focused search system</span>
          <p>Turn a clear role target into a manageable pipeline, then compare offers against the factors that matter to you.</p>
          <div className="career-guide__overview-grid">
            <div className="career-guide__overview-card"><span>01</span><strong>Target</strong><small>Choose roles that fit your evidence.</small></div>
            <div className="career-guide__overview-card"><span>02</span><strong>Connect</strong><small>Reach out with relevant context.</small></div>
            <div className="career-guide__overview-card"><span>03</span><strong>Track</strong><small>Keep stages and next actions visible.</small></div>
            <div className="career-guide__overview-card"><span>04</span><strong>Decide</strong><small>Review the written offer as a whole.</small></div>
          </div>
        </section>
      <h2>Pick a target before you apply</h2>
      <p>
        &ldquo;Any IT job&rdquo; is the hardest search to run. Choose one or two role titles — for example AI Engineer and Backend Developer —
        and make your resume, projects, and LinkedIn tell that story. Your <Link href="/learn/paths">career path</Link> already defines the
        skills those roles expect.
      </p>

      <h2>Get your profiles ready</h2>
      <ul className="career-guide__cards">
        <li><strong>LinkedIn headline</strong> — the role you want plus your core stack: &ldquo;Data Engineer · Python, SQL, Spark, Azure&rdquo;.</li>
        <li><strong>About section</strong> — three short paragraphs: what you do, your best project with a result, what you are looking for.</li>
        <li><strong>Featured</strong> — link your flagship project, demo video, or write-up.</li>
        <li><strong>GitHub</strong> — pinned repositories with READMEs (see the <Link href="/learn/interview/portfolio">portfolio guide</Link>).</li>
      </ul>

      <h2>Where interviews actually come from</h2>
      <ul className="career-guide__cards">
        <li><strong>Referrals</strong> — a relevant introduction can add context, but it does not guarantee a response or interview. Ask respectfully and make it easy to decline.</li>
        <li><strong>Direct applications</strong> — company career pages and job boards. Apply promptly when the role fits and follow the employer&apos;s stated deadline.</li>
        <li><strong>Recruiters</strong> — keep your profile open to opportunities and reply promptly and professionally.</li>
        <li><strong>Community</strong> — meetups, hackathons, open source, and posting about what you build.</li>
      </ul>

      <h2>Run it like a pipeline</h2>
      <ul className="career-guide__checklist">
        <li>Track every application in a spreadsheet: company, role, date, source, contact, stage, next action.</li>
        <li>Choose a sustainable weekly target based on your available time; prioritise fit and tailored evidence over a large application count.</li>
        <li>Follow up once after a reasonable interval if the posting or recruiter gave no timeline. Respect stated timelines and avoid repeated messages.</li>
        <li>Review your numbers every two weeks. Few screens means the resume needs work; screens without offers means interview practice.</li>
      </ul>
      <p>Track stages separately so you can identify where the process stalls. Add a next action and date to every active application; use a clear reason when closing one.</p>
      <ol className="career-guide__stages" aria-label="Application pipeline stages">
        <li>Saved</li>
        <li>Fit checked</li>
        <li>Tailored</li>
        <li>Applied</li>
        <li>Recruiter screen</li>
        <li>Interview</li>
        <li>Decision</li>
        <li>Closed</li>
      </ol>
      <ul className="career-guide__cards">
        <li><strong>Company and role:</strong> exact title, location, source link, and posting date.</li>
        <li><strong>Fit evidence:</strong> the two or three requirements you can demonstrate and any material gap.</li>
        <li><strong>Contact and consent:</strong> who you contacted, where, and when; do not add people to mailing lists or share their details.</li>
        <li><strong>Stage and next action:</strong> current status, owner, due date, and response received.</li>
        <li><strong>Outcome:</strong> screen, interview, offer, rejection, withdrawal, or no response, plus a short learning note.</li>
      </ul>
      <p>Review the funnel as a diagnostic, not a judgement of your worth. A small number of observations is noisy; use the notes to test one change at a time, such as improving role fit, resume clarity, or interview practice.</p>

      <h2>Use concise, respectful outreach</h2>
      <div className="career-guide__callout">
        <strong>Referral request template</strong>
        <p>&ldquo;Hi [Name] — I&apos;m exploring [role] opportunities and saw your work at [company/team]. I have experience building [specific, truthful evidence]. If you&apos;re comfortable, would you be open to sharing whether this role matches that background or pointing me to the right application route? No worries if not. Thanks for your time.&rdquo;</p>
      </div>
      <div className="career-guide__callout">
        <strong>Recruiter follow-up template</strong>
        <p>&ldquo;Hi [Name] — I&apos;m following up on my application for [role] submitted on [date]. My experience with [relevant evidence] appears aligned with [specific responsibility]. If the role is still active, I&apos;d be glad to discuss it; if the timeline has changed, I understand. Thank you.&rdquo;</p>
      </div>
      <p>Personalise the message, keep it truthful, and do not attach sensitive identity or financial documents unless a verified hiring process legitimately requires them at the appropriate stage.</p>

      <h2>Spot recruitment scams</h2>
      <ul className="career-guide__checklist">
        <li>Legitimate employers do not charge fees for applications, training, or onboarding.</li>
        <li>Be cautious of offers without an interview, or requests for bank details or ID documents before a written offer.</li>
        <li>Check that the email domain and job posting match the company&apos;s official website.</li>
      </ul>
      <ul className="career-guide__checklist">
        <li>Verify the recruiter and role through an independently found company channel, especially if contacted through an unfamiliar messaging account.</li>
        <li>Be cautious of pressure to pay, buy equipment from a specified vendor, install unknown software, or share one-time passwords.</li>
        <li>Limit personal information in public profiles and application trackers; keep identity, banking, and tax documents private and share them only through a verified, appropriate process.</li>
        <li>For take-home assignments, confirm the expected scope, deadline, and whether the work will be used. Avoid placing private credentials or proprietary code in an assessment submission.</li>
      </ul>

      <h2>Evaluating an offer</h2>
      <p>Compare the whole package, not just the headline number:</p>
      <ul className="career-guide__cards">
        <li>Fixed pay, variable or bonus pay, and any equity — and how each is paid out.</li>
        <li>Role, team, tech stack, and who you will learn from.</li>
        <li>Location, remote policy, working hours, and notice period.</li>
        <li>Benefits such as insurance, leave, and learning budgets.</li>
        <li>Employment type — full-time employee or contractor — and what that means for benefits and taxes.</li>
      </ul>
      <p>For compensation, separate guaranteed fixed pay from variable pay, equity, allowances, and one-time amounts. In India, a quoted cost-to-company figure is not the same as take-home pay; the exact comparison depends on the written components and current individual circumstances. Verify tax or legal questions with an appropriately qualified source rather than relying on a generic online estimate.</p>
      <p>Use a simple decision matrix. Choose the factors that matter to you, assign each a weight, and rate each offer against the same factors: role scope, manager/team, learning, compensation certainty, work pattern, location, benefits, and risk. The scores are a way to make trade-offs visible, not a substitute for your judgement.</p>
      <p>Ask for the complete terms in writing and clarify open questions before making a decision. Do not resign from a current role based only on a verbal promise; make sure the written offer and start conditions are clear first.</p>

      <h2>Negotiating respectfully</h2>
      <ul className="career-guide__checklist">
        <li>Research the market range for the role, level, and city before the conversation.</li>
        <li>Let the company make the first offer when you can; respond with a reasoned range, not a single number.</li>
        <li>Anchor your case on evidence: skills that match the role, competing offers, or relevant projects.</li>
        <li>Be polite and specific: &ldquo;I&apos;m excited about the role. Based on X and Y, is there flexibility to reach Z?&rdquo;</li>
        <li>If pay cannot move, ask about joining bonus, review timing, title, or learning budget.</li>
      </ul>
      <p>Prepare three things before the conversation: your preferred outcome, a range you can support with role and market evidence, and the conditions that matter beyond pay.</p>
      <div className="career-guide__callout">
        <strong>Negotiation language</strong>
        <p>&ldquo;I&apos;m excited about the role and the team. Based on the scope we discussed and my experience with [relevant evidence], is there flexibility to move the fixed component closer to [reasoned range]? I&apos;d also like to understand [specific variable-pay or benefits question] before deciding.&rdquo;</p>
      </div>
      <p>Keep the discussion factual and collaborative. You can ask for time to review the written offer; avoid making claims about competing offers that are not true, and do not accept terms you do not understand just to end the conversation.</p>

      <h2>Next steps</h2>
      <p>
        Prepare for the conversations your search creates with the <Link href="/learn/interview/mock-interviews">mock interview guide</Link>,
        and use the <Link href="/learn/interview">career prep hub</Link> to find interview lessons for your role.
      </p>
      </div>
    </LearnLayout>
  )
}
