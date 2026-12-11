// Types for the audit API's response. They mirror lawloop's audit.Result and
// audit.Check (lawloop/internal/audit/audit.go). See docs/audit-api.md.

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

// Failed checks for one category, heaviest first (as lawloop's Result.Failed sorts them).
export function failedChecks(r: AuditResult, cat: Category): Check[] {
  return r.checks.filter((c) => !c.passed && c.category === cat).sort((a, b) => b.weight - a.weight)
}

export function isAuditResult(v: unknown): v is AuditResult {
  if (!v || typeof v !== "object") return false
  const r = v as Record<string, unknown>
  return typeof r.url === "string" && Array.isArray(r.checks) && typeof r.overall === "number" && !!r.scores && typeof r.scores === "object"
}
