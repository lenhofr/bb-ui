// Types for the audit API's responses. They mirror @bb/schemas (AuditResult) and
// @bb/core-audit (AuditUrlReport) in the barrister-booster repo. See docs/audit-api.md.

export type Category = "SEO" | "AEO" | "GEO"
export const CATEGORIES: Category[] = ["SEO", "AEO", "GEO"]

export const CATEGORY_NAMES: Record<Category, string> = {
  SEO: "Classic search",
  AEO: "Answer engines",
  GEO: "Generative AI",
}

export type Check = {
  id: string
  category: Category
  weight: number
  passed: boolean
  detail: string
  fix?: string // omitted when the check passed
}

export type AuditResult = {
  url: string
  checks: Check[]
  scores: Partial<Record<Category, number>>
  overall: number
}

// A 200 from the API: the audit plus what happened on the way to the page.
export type AuditApiReport = {
  finalUrl: string
  audit: AuditResult
  skipped: { id: string; needs: string }[] // checks left out, not failed
  truncated: boolean // only the first 5 MB of the page was scored
}

// Failed checks for one category, heaviest first (as lawloop's Result.Failed sorts them).
export function failedChecks(r: AuditResult, cat: Category): Check[] {
  return r.checks.filter((c) => !c.passed && c.category === cat).sort((a, b) => b.weight - a.weight)
}

export function isAuditResult(v: unknown): v is AuditResult {
  if (!v || typeof v !== "object") return false
  const r = v as Record<string, unknown>
  return typeof r.url === "string" && Array.isArray(r.checks) && typeof r.overall === "number" && !!r.scores && typeof r.scores === "object"
}

// Reads a 200 body, {"report": {...}}. Null means it isn't one.
export function readReport(body: unknown): AuditApiReport | null {
  const r = (body as { report?: Partial<AuditApiReport> } | null)?.report
  if (!r || !isAuditResult(r.audit) || !Array.isArray(r.skipped)) return null
  return { finalUrl: r.finalUrl ?? r.audit.url, audit: r.audit, skipped: r.skipped, truncated: r.truncated === true }
}

// The sentence to show a visitor for a non-2xx answer. Our API sends
// {"error": {"kind", "message"}}; API Gateway's own errors have no such body.
export function errorMessage(status: number, body: unknown): string {
  const message = (body as { error?: { message?: unknown } } | null)?.error?.message
  if (typeof message === "string" && message !== "") return message
  if (status === 429) return "The audit is busy right now. Please try again in a minute."
  return "The audit isn't available right now. Please try again in a few minutes."
}
