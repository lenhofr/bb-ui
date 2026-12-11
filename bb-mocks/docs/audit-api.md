# Audit API contract

For whoever builds the audit Lambda. The front end is `/audit/`
(`src/components/audit/AuditTool.tsx`); its types are in `src/lib/audit.ts`.

The Lambda wraps lawloop's `internal/site` and `internal/audit` packages:
`site.Fetch` the page, then `audit.Run(page, opts)`, and return the
`audit.Result` as JSON. Neither package needs Ergo.

## Configuration

The front end reads `NEXT_PUBLIC_AUDIT_API` **at build time**, for example
`https://audit.barristerbooster.com` (no trailing slash needed). If it isn't set,
the form is disabled, the page says the audit is coming soon, and it shows a
labelled example report for a fictional firm instead.

## Request

```
POST {NEXT_PUBLIC_AUDIT_API}/audit
Content-Type: application/json

{"url": "https://firm.example/page/"}
```

- `url` is the page to audit. The front end trims it, adds `https://` if the
  scheme is missing, and sends only `http:` or `https:` URLs.
- The browser sends this cross-origin, so the API must answer the CORS preflight
  (`OPTIONS`) and allow `Content-Type` from `https://barristerbooster.com` (and
  `https://preview.barristerbooster.com` while the preview is in use).

## Response: 200

lawloop's `audit.Result`, as its JSON tags define it
(`lawloop/internal/audit/audit.go`):

```json
{
  "url": "https://firm.example/page/",
  "checks": [
    {
      "id": "seo.title",
      "category": "SEO",
      "weight": 3,
      "passed": false,
      "detail": "title is 10 characters",
      "fix": "Write a 30–65 character title: practice area + city/state + firm name."
    }
  ],
  "scores": {"SEO": 33.3, "AEO": 37.5, "GEO": 14.3},
  "overall": 28.4
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `url` | string | The page that was audited |
| `checks[].id` | string | e.g. `seo.title`, `aeo.answer_first`, `geo.freshness` |
| `checks[].category` | `"SEO"` \| `"AEO"` \| `"GEO"` | |
| `checks[].weight` | int | 1–3; the page marks weight 3 as "High impact" |
| `checks[].passed` | bool | |
| `checks[].detail` | string | What was found, e.g. "2 H1 headings" |
| `checks[].fix` | string | `omitempty`: present only when the check failed |
| `scores` | object | 0–100 per category, one decimal |
| `overall` | number | Mean of the three scores |

The page shows failed checks grouped by category, heaviest first (the order
`Result.Failed()` uses), each with its `fix`.

## Errors

Return a non-2xx status with `{"error": "plain-language message"}`. The page
shows `error` to the visitor as is, so write it for a law firm, e.g. "We
couldn't reach that page. Check the address and try again." Without a body it
shows "The audit service answered 502."

Suggested cases: `400` bad or non-public URL, `422` page fetched but not HTML,
`429` rate limited, `502` the site didn't answer or returned an error.

## What the Lambda must do that the front end can't

- **Only fetch public addresses.** Resolve the host and refuse private,
  loopback, link-local and metadata addresses (`169.254.169.254`), after every
  redirect, not just the first.
- **CAPTCHA and rate limit**, per `docs/sites/barristerbooster-com.md` in the
  barrister-booster repo. If the CAPTCHA token goes in the request body, add it
  as a new field (e.g. `"captcha": "..."`) and update `AuditTool.tsx`.
- **Time out** well inside the Lambda limit. `site.Fetch` reads at most 5 MiB.

## Open issue: firm details

`audit.Run` takes `Options`: `FirmName`, `FirmAliases`, `Phone`, `City`,
`Jurisdiction`, `MinWords`. A request with only a URL can't fill them, so
`seo.local_signals`, `seo.nap_phone` and `geo.firm_named` would always fail and
drag every score down. Two ways out, to decide before building:

1. Leave them out with `audit.Rescore(result, "seo.local_signals", "seo.nap_phone", "geo.firm_named")`
   (lawloop's benchmark already does this for the phone check), or
2. add optional `firmName`, `phone`, `city`, `state` fields to the request and
   ask for them on the form.

Option 1 needs no front-end change. `MinWords` defaults to 600 when unset.

## The example report

`src/lib/example-report.ts` is lawloop's `testdata/dwi-before.html` scored by
hand with the options from `internal/audit/audit_test.go` (Rivera & Cole,
Austin, Texas, `MinWords: 150`): SEO 33.3, AEO 37.5, GEO 14.3, overall 28.4.
When you have the Go toolchain set up, `go test -v ./internal/audit` logs the
"before" scores; they should match. If lawloop's checks change, update that
file.
