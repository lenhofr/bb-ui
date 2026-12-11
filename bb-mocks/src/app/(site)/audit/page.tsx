import type { Metadata } from "next"
import { AuditTool } from "@/components/audit/AuditTool"
import { OG_DEFAULTS } from "@/lib/site"

const DESCRIPTION =
  "Score one page of your law firm's website for classic search, answer engines and generative AI, and get a plain-language list of what to fix."

export const metadata: Metadata = {
  title: "Free AI Visibility Audit for Law Firms",
  description: DESCRIPTION,
  alternates: { canonical: "/audit/" },
  openGraph: {
    ...OG_DEFAULTS,
    url: "/audit/",
    title: "Free AI Visibility Audit for Law Firms | Barrister Booster",
    description: DESCRIPTION,
  },
}

export default function AuditPage() {
  return (
    <main className="bg-brand-muted-soft/40">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-3xl font-extrabold tracking-tight text-brand-strong sm:text-4xl">
          Free AI visibility audit for your law firm&apos;s website
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-gray-700">
          Enter the address of one page on your firm&apos;s website, such as a practice-area page. We check it against
          the same rules Barrister Booster uses for its clients and give you three scores, for classic search (SEO),
          answer engines (AEO) and generative AI (GEO), with a plain-language list of what to fix.
        </p>

        <div className="mt-10">
          <AuditTool />
        </div>

        <section className="mt-12 space-y-4 text-gray-700">
          <h2 className="text-xl font-bold text-brand-strong">How are the scores worked out?</h2>
          <p>
            Each score is the share of that category&apos;s checks the page passes, weighted by how much each check
            matters, from 0 to 100. The overall score is the average of the three. The checks are fixed rules, so the
            same page gets the same score every time.
          </p>
          <h2 className="text-xl font-bold text-brand-strong">What does the audit not tell you?</h2>
          <p>
            It looks at one page as written. It doesn&apos;t ask AI assistants about your firm or measure your leads;
            the full service does both. A few checks, like your firm&apos;s phone number, need details about your firm
            that a one-page audit may not have.
          </p>
        </section>
      </div>
    </main>
  )
}
