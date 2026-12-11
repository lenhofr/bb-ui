import { CATEGORIES, CATEGORY_NAMES, failedChecks, type AuditApiReport, type AuditResult } from "@/lib/audit"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

function scoreTone(n: number) {
  if (n >= 80) return "text-emerald-700"
  if (n >= 50) return "text-amber-700"
  return "text-red-700"
}

function fmt(n: number | undefined) {
  return typeof n === "number" ? n.toFixed(n % 1 === 0 ? 0 : 1) : "–"
}

// Shows one audit result: the scores, then the failed checks with their fixes.
export function AuditReport({
  result,
  heading,
  skipped = [],
  truncated = false,
}: {
  result: AuditResult
  heading: string
  skipped?: AuditApiReport["skipped"]
  truncated?: boolean
}) {
  const passed = result.checks.filter((c) => c.passed).length
  return (
    <section aria-labelledby="report-heading" className="space-y-8">
      <div>
        <h2 id="report-heading" className="text-2xl font-bold text-brand-strong">{heading}</h2>
        <p className="mt-1 break-all text-sm text-gray-600">{result.url}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card className="gap-1 border-2 border-brand py-4 text-center">
          <CardContent className="px-3">
            <div className={cn("text-4xl font-bold", scoreTone(result.overall))}>{fmt(result.overall)}</div>
            <div className="mt-1 text-sm font-semibold text-gray-900">Overall</div>
            <div className="text-xs text-gray-500">out of 100</div>
          </CardContent>
        </Card>
        {CATEGORIES.map((cat) => (
          <Card key={cat} className="gap-1 py-4 text-center">
            <CardContent className="px-3">
              <div className={cn("text-3xl font-bold", scoreTone(result.scores[cat] ?? 0))}>{fmt(result.scores[cat])}</div>
              <div className="mt-1 text-sm font-semibold text-gray-900">{cat}</div>
              <div className="text-xs text-gray-500">{CATEGORY_NAMES[cat]}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-gray-700">
        The page passed {passed} of {result.checks.length} checks. Here is what to fix, most important first.
      </p>

      {truncated && (
        <p className="text-sm text-gray-600">This page is very large, so we scored only its first 5 MB.</p>
      )}

      {CATEGORIES.map((cat) => {
        const failed = failedChecks(result, cat)
        return (
          <div key={cat}>
            <h3 className="text-lg font-semibold text-brand-strong">
              {cat}: {CATEGORY_NAMES[cat]}{" "}
              <span className="text-sm font-normal text-gray-500">({failed.length} to fix)</span>
            </h3>
            {failed.length === 0 ? (
              <p className="mt-2 text-gray-700">Nothing to fix here.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {failed.map((c) => (
                  <li key={c.id} className="rounded-lg border-l-4 border-l-red-600 bg-white p-4 shadow-sm">
                    <p className="font-medium text-gray-900">{c.fix}</p>
                    <p className="mt-1 text-sm text-gray-500">
                      Found: {c.detail}
                      {c.weight >= 3 && <span className="ml-2 font-semibold text-red-700">High impact</span>}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}

      {skipped.length > 0 && (
        <p className="text-sm text-gray-600">
          <strong>Not scored:</strong> {skipped.length === 1 ? "one check needs" : `${skipped.length} checks need`}{" "}
          details we didn&apos;t ask you for ({skipped.map((s) => s.needs).join("; ")}). They don&apos;t count against
          your score.
        </p>
      )}
    </section>
  )
}
