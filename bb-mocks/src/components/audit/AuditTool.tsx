"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AuditReport } from "@/components/audit/AuditReport"
import { errorMessage, readReport, type AuditApiReport } from "@/lib/audit"
import { EXAMPLE_REPORT } from "@/lib/example-report"

// Set at build time. Unset means the audit backend isn't live yet.
const API = process.env.NEXT_PUBLIC_AUDIT_API?.replace(/\/+$/, "")

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; report: AuditApiReport }

function normalizeUrl(raw: string): string | null {
  const s = raw.trim()
  if (!s) return null
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`)
    if (u.protocol !== "http:" && u.protocol !== "https:") return null
    if (!u.hostname.includes(".")) return null
    return u.toString()
  } catch {
    return null
  }
}

export function AuditTool() {
  const [url, setUrl] = useState("")
  const [state, setState] = useState<State>({ kind: "idle" })
  const enabled = Boolean(API)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!API) return
    const target = normalizeUrl(url)
    if (!target) {
      setState({ kind: "error", message: "Enter the full address of a public page, like https://yourfirm.com/dwi-defense/." })
      return
    }
    setState({ kind: "loading" })
    try {
      const res = await fetch(`${API}/audit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: target }),
      })
      const body: unknown = await res.json().catch(() => null)
      if (!res.ok) {
        setState({ kind: "error", message: errorMessage(res.status, body) })
        return
      }
      const report = readReport(body)
      setState(
        report
          ? { kind: "done", report }
          : { kind: "error", message: "The audit service sent a response we couldn't read. Please try again." },
      )
    } catch {
      // fetch rejects only when it got no answer at all.
      setState({ kind: "error", message: "We couldn't reach the audit service. Check your connection and try again." })
    }
  }

  return (
    <div className="space-y-12">
      <form onSubmit={onSubmit} className="rounded-xl border bg-white p-5 shadow-sm sm:p-6" aria-describedby="audit-status">
        <Label htmlFor="audit-url" className="text-base font-semibold text-gray-900">
          Page address
        </Label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <Input
            id="audit-url"
            name="url"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="https://yourfirm.com/practice-area/"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={!enabled || state.kind === "loading"}
            className="h-11 text-base"
          />
          <Button
            type="submit"
            size="lg"
            disabled={!enabled || state.kind === "loading"}
            className="h-11 bg-brand text-white hover:bg-brand-strong"
          >
            {state.kind === "loading" ? "Checking…" : "Run the audit"}
          </Button>
        </div>
        <p id="audit-status" className="mt-3 text-sm text-gray-600" role="status">
          {!enabled && "The free audit is coming soon. Until then, you can see an example report below."}
          {enabled && state.kind === "idle" && "We fetch the one page you enter, the way a search engine would. It takes a few seconds."}
          {state.kind === "loading" && "Fetching and checking the page…"}
          {state.kind === "done" && "Done. Your report is below."}
          {state.kind === "error" && <span className="text-red-700">{state.message}</span>}
        </p>
      </form>

      {state.kind === "done" && (
        <AuditReport
          result={state.report.audit}
          heading="Your report"
          skipped={state.report.skipped}
          truncated={state.report.truncated}
        />
      )}

      {!enabled && (
        <div className="space-y-4">
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Example only.</strong> This report is for a sample page of a fictional law firm, &quot;Rivera &amp;
            Cole&quot;, used in our own tests. It is not a real firm, and these numbers did not come from any page you
            entered.
          </div>
          <AuditReport result={EXAMPLE_REPORT} heading="Example report: a fictional firm's DWI page" />
        </div>
      )}

      <div className="rounded-xl bg-gradient-to-br from-brand to-brand-strong p-6 text-white sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">Want help with the fixes?</h2>
        <p className="mt-2 text-brand-muted-soft">
          Barrister Booster drafts the changes, an attorney at your firm approves every word, and we measure what
          happens next.
        </p>
        <Button asChild size="lg" className="mt-5 bg-white text-brand hover:bg-brand-muted-soft">
          <Link href="/#contact" className="text-brand visited:text-brand hover:no-underline">Talk to Barrister Booster</Link>
        </Button>
      </div>
    </div>
  )
}
