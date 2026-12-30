/*
 * DRAFT COPY for Rob and Jesse to edit. Every claim below describes what
 * lawloop does or is planned to do; there are no customers, results or prices
 * yet, so the page shows none. See bb-mocks/README.md, "Marketing site".
 *
 * This page is a server component on purpose: its text must be in
 * out/index.html, so search engines and AI crawlers can read it without
 * running JavaScript.
 */
import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { JsonLd } from "@/components/site/JsonLd"
import { ContactForm } from "@/components/site/ContactForm"
import {
  CONTACT_EMAIL,
  LAST_UPDATED,
  LAST_UPDATED_LABEL,
  OG_DEFAULTS,
  PLACEHOLDER_CONTACT,
  SITE_DESCRIPTION,
  SITE_URL,
} from "@/lib/site"
import { BarChart3, CheckCircle2, FileSearch, PenLine, Scale, ShieldCheck } from "lucide-react"

// The contact form shows only when the API is set at build time (ContactForm).
const API_LIVE = Boolean(process.env.NEXT_PUBLIC_AUDIT_API)

export const metadata: Metadata = {
  title: { absolute: "AI Search Visibility for Law Firms | Barrister Booster" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    ...OG_DEFAULTS,
    url: "/",
    title: "AI Search Visibility for Law Firms | Barrister Booster",
    description: SITE_DESCRIPTION,
  },
}

const STEPS = [
  {
    icon: FileSearch,
    title: "Measure",
    body: "We score your pages for classic search, answer engines and generative AI, and ask AI assistants the questions your clients ask. We record whether each answer names or cites your firm.",
  },
  {
    icon: PenLine,
    title: "Draft",
    body: "For the weakest pages we draft fixes: a clear title and description, a short direct answer at the top, plain-language FAQs and structured data. Where other sites get cited and you have no page, we draft a new one.",
  },
  {
    icon: ShieldCheck,
    title: "Screen",
    body: "Every draft is checked for common attorney-advertising problems before anyone at your firm sees it, and facts we can't confirm are marked for an attorney to verify.",
  },
  {
    icon: Scale,
    title: "Approve",
    body: "An attorney at your firm reads each change as a redline against the live page, edits it if needed, and approves or rejects it. Nothing is published automatically.",
  },
  {
    icon: BarChart3,
    title: "Re-measure",
    body: "Once a change is live we compare the page's score and AI citation rate with where it started, and, if you share intake data, the leads and cases that came from it.",
  },
]

const CHECKS = [
  {
    category: "SEO",
    name: "Classic search",
    looks: "Title and description length, a single H1, a canonical URL, no noindex, enough depth, your city and state, your phone number, internal links, image alt text.",
  },
  {
    category: "AEO",
    name: "Answer engines",
    looks: "A direct answer in the opening paragraph, subheadings phrased as client questions, FAQ markup for visible Q&A, and lists or tables an engine can lift.",
  },
  {
    category: "GEO",
    name: "Generative AI",
    looks: "Legal-service structured data, your firm's name in the text, a named attorney author or reviewer, links to statutes and courts, a visible update date, profile links and concrete facts.",
  },
]

const FAQ = [
  {
    q: "What is AI search visibility?",
    a: "It's whether AI assistants such as ChatGPT, Perplexity and Google's AI answers name your firm or link to your pages when someone asks a legal question in your area. It depends on whether those tools can read your pages, understand who you are, and find a clear answer worth quoting.",
  },
  {
    q: "Is this the same as SEO?",
    a: "It overlaps. Classic SEO still matters, and our audit checks it. AI answers also favor pages that answer a question directly, show who wrote or reviewed them, cite their sources and say when they were last checked. We measure all three: SEO, answer engines (AEO) and generative AI (GEO).",
  },
  {
    q: "Will you publish anything without our approval?",
    a: "No. Every change goes to an attorney at your firm as a redline. The attorney can edit, approve or reject it, and we keep a record of each decision. Nothing reaches your website until your firm puts the approved text in place.",
  },
  {
    q: "Can you guarantee that AI assistants will cite our firm?",
    a: "No, and you should be wary of anyone who does. AI answers change from day to day and depend on many sites besides yours. What we can do is make your pages easier to read, quote and trust, measure the citation rate before and after each change, and show you the result.",
  },
  {
    q: "Which websites does it work with?",
    a: "Any public website whose pages we can fetch, including WordPress, Squarespace and custom sites. Today your staff or web developer puts approved text on the site. If your site loads its text with JavaScript only, we'll tell you, because AI crawlers may see an empty page.",
  },
  {
    q: "What does it cost?",
    a: "We're setting prices with our first firms. Talk to us about your practice and your site, and we'll tell you what it would involve.",
  },
  {
    q: "Is the free audit really free?",
    a: "Yes. The audit scores one public page against the same checks our service uses and lists what to fix, in plain language. It doesn't need an account.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
}

const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: `${SITE_URL}/`,
  name: "AI Search Visibility for Law Firms",
  description: SITE_DESCRIPTION,
  dateModified: LAST_UPDATED,
  publisher: { "@id": `${SITE_URL}/#organization` },
}

export default function HomePage() {
  return (
    <main>
      <JsonLd data={pageJsonLd} />
      <JsonLd data={faqJsonLd} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand to-brand-strong text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-muted-soft">
            For small and mid-size law firms
          </span>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Make your law firm easy for AI assistants to find and cite
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-brand-muted-soft sm:text-xl">
            Barrister Booster helps small and mid-size law firms show up in AI answers. We measure whether ChatGPT,
            Perplexity and Google&apos;s AI answers cite your firm, draft fixes to your web pages, and send every change
            to an attorney at your firm for approval. Then we track the leads that follow.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-brand hover:bg-brand-muted-soft">
              <Link href="/audit/" className="text-brand visited:text-brand hover:no-underline">
                Get a free AI visibility audit
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white bg-transparent text-white hover:bg-white hover:text-brand">
              <Link href="/#contact" className="text-white visited:text-white hover:no-underline">
                Talk to us
              </Link>
            </Button>
          </div>
          <p className="mt-8 text-sm text-brand-muted">
            Last updated: <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time>
          </p>
        </div>
      </section>

      {/* Why */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold text-brand-strong sm:text-3xl">Why does AI search matter for a law firm?</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            More people now ask an AI assistant before they call a lawyer: &quot;What happens after a first DWI arrest
            in my state?&quot; or &quot;Do I need a lawyer for an uncontested divorce?&quot; The answer they get names a
            few firms and links to a few pages. If your pages are hard for these tools to read, or don&apos;t answer the
            question plainly, the answer names someone else.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            Many law firm websites have the same fixable problems. Some site builders send an empty page and fill in the
            text with JavaScript, which many AI crawlers never run. Others bury the answer under marketing copy, never say
            who reviewed the page, or have no date showing it is current. Each of these makes your firm less likely to be
            quoted.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 bg-brand-muted-soft/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold text-brand-strong sm:text-3xl">How does Barrister Booster work?</h2>
          <p className="mt-4 max-w-3xl text-lg text-gray-700">
            The service runs the same five steps over and over on your website, so each round of changes builds on what
            worked last time.
          </p>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title}>
                <Card className="h-full border-l-4 border-l-brand">
                  <CardHeader>
                    <step.icon aria-hidden="true" className="h-8 w-8 text-brand" />
                    <CardTitle className="text-lg">
                      <h3>
                        {i + 1}. {step.title}
                      </h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{step.body}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What the audit checks */}
      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold text-brand-strong sm:text-3xl">What do we check on each page?</h2>
          <p className="mt-4 text-lg text-gray-700">
            Every page gets three scores, one for each way people search. The checks are fixed rules, not an AI&apos;s
            opinion, so a score means the same thing from one month to the next.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left">
              <caption className="sr-only">The three audit scores and what each one checks</caption>
              <thead>
                <tr className="border-b-2 border-brand text-brand-strong">
                  <th scope="col" className="py-3 pr-4">Score</th>
                  <th scope="col" className="py-3">What it looks at</th>
                </tr>
              </thead>
              <tbody>
                {CHECKS.map((c) => (
                  <tr key={c.category} className="border-b align-top">
                    <th scope="row" className="py-4 pr-4 font-semibold text-gray-900">
                      {c.category}
                      <span className="block text-sm font-normal text-gray-500">{c.name}</span>
                    </th>
                    <td className="py-4 text-gray-700">{c.looks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6">
            <Link href="/audit/" className="font-semibold">
              Run these checks on one of your pages →
            </Link>
          </p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-brand-muted-soft/40">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold text-brand-strong sm:text-3xl">Who is Barrister Booster for?</h2>
          <p className="mt-4 text-lg text-gray-700">
            Small and mid-size law firms in the United States whose clients search before they call. It suits firms that:
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "practice in areas where people research first, such as criminal defense, family law, personal injury, immigration and estate planning;",
              "have a website with practice-area pages but no time to keep rewriting them;",
              "want every word on the site approved by one of their own attorneys;",
              "want to see whether the work brings in clients, not just traffic.",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-gray-700">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Compliance */}
      <section id="compliance" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold text-brand-strong sm:text-3xl">
            How do you keep the content within attorney advertising rules?
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            Your firm is responsible for what its website says, so the process is built around your attorneys&apos;
            judgment, not around ours.
          </p>
          <ul className="mt-6 space-y-3 text-gray-700">
            <li className="flex gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <span>
                Every draft is screened for guarantees of results, &quot;specialist&quot; or &quot;certified&quot; claims,
                superlatives that can&apos;t be verified, and past results without a disclaimer.
              </span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <span>Facts we can&apos;t confirm are marked for an attorney to verify instead of being stated as true.</span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <span>An attorney at your firm approves every change, and each decision is recorded.</span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <span>We never write reviews, testimonials or case results for you.</span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              <span>
                A model running on infrastructure set up for your firm drafts the changes; your pages aren&apos;t sent
                to a public AI chat service. Page work uses only your public website; lead tracking uses only the intake records you
                choose to share.
              </span>
            </li>
          </ul>
          <p className="mt-6 text-gray-700">
            Law firms must supervise the outside vendors they use and protect client information. Under the{" "}
            <a href="https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/model_rules_of_professional_conduct_table_of_contents/">
              ABA Model Rules of Professional Conduct
            </a>
            , that means Rule 5.3 for vendors and Rules 7.1 to 7.3 for advertising; your state&apos;s version of these
            rules is the one that applies. We&apos;ll answer your questions about how we work, in writing, before you
            start.
          </p>
        </div>
      </section>

      {/* Results tracking */}
      <section className="bg-brand-muted-soft/40">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold text-brand-strong sm:text-3xl">How will we know it&apos;s working?</h2>
          <p className="mt-4 text-lg text-gray-700">
            You see the same numbers we do, for each page and each change:
          </p>
          <ul className="mt-6 list-disc space-y-2 pl-6 text-gray-700">
            <li>the page&apos;s SEO, AEO and GEO scores before and after the change;</li>
            <li>how often AI assistants cite or name your firm for the questions we track;</li>
            <li>
              if you share call and intake records, the leads, retained cases and fees each page brought in over the
              last 90 days, compared before and after each change;
            </li>
            <li>
              a benchmark against the competitors you choose, scored out of 100: AI visibility counts for 45 percent, the
              site audit for 30 percent and Google rating for 25 percent.
            </li>
          </ul>
          <p className="mt-4 text-gray-700">
            When there are too few leads to tell, the report says so instead of guessing.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold text-brand-strong sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-8 divide-y">
            {FAQ.map((item) => (
              <div key={item.q} className="py-6">
                <h3 className="text-lg font-semibold text-gray-900">{item.q}</h3>
                <p className="mt-2 text-gray-700">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 bg-gradient-to-br from-brand to-brand-strong text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold sm:text-3xl">How do I talk to Barrister Booster?</h2>
          <p className="mt-4 text-lg text-brand-muted-soft">
            Tell us about your firm, your practice areas and your website. We&apos;ll look at a few of your pages and
            tell you plainly what we&apos;d change and whether we think it&apos;s worth doing.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
          <p className="mt-6 text-lg">
            {API_LIVE ? "Or email" : "Email"}:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-white underline visited:text-white">
              {CONTACT_EMAIL}
            </a>
            {PLACEHOLDER_CONTACT && (
              <span className="ml-2 rounded bg-white/15 px-2 py-0.5 text-sm text-brand-muted-soft">
                placeholder address, not yet monitored
              </span>
            )}
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-white text-brand hover:bg-brand-muted-soft">
              <Link href="/audit/" className="text-brand visited:text-brand hover:no-underline">
                Start with a free audit
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
