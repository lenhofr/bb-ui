# Audit API contract

The front end is `/audit/` (`src/components/audit/AuditTool.tsx`); its types are in
`src/lib/audit.ts`. The API is `apps/audit-lambda` in the barrister-booster repo,
deployed by `infra/audit` there.

## Configuration

The front end reads `NEXT_PUBLIC_AUDIT_API` **at build time** (no trailing slash
needed). The deploy workflow sets it. Without it the form is disabled, the page
says the audit is coming soon, and it shows a labelled example report instead.

To run the live form locally, use port 3000; the API's CORS rules allow
`http://localhost:3000`, `https://preview.barristerbooster.com`,
`https://barristerbooster.com` and `https://www.barristerbooster.com`:

```
NEXT_PUBLIC_AUDIT_API=https://x4sk9nvhi0.execute-api.us-east-1.amazonaws.com npm run dev
```

## Request

```
POST {NEXT_PUBLIC_AUDIT_API}/audit
Content-Type: application/json

{"url": "https://firm.example/page/", "firm": {"name": "…", "phone": "…", "city": "…", "state": "…"}}
```

`firm` and each of its fields are optional. The form sends only `url`, so the
checks that need firm details are skipped, not failed.

## Response: 200

```json
{
  "report": {
    "finalUrl": "https://firm.example/page/",
    "audit": {
      "url": "https://firm.example/page/",
      "checks": [{"id": "seo.title", "category": "SEO", "weight": 3, "passed": false, "detail": "title is 10 characters", "fix": "…"}],
      "scores": {"SEO": 33.3, "AEO": 37.5, "GEO": 14.3},
      "overall": 28.4
    },
    "skipped": [{"id": "geo.firm_named", "needs": "the firm's name"}],
    "truncated": false
  }
}
```

It also has `requestedUrl`, `redirects`, `title`, `wordCount` and `mainWordCount`,
which the page doesn't use. `fix` is present only on failed checks; weight 3 is
shown as "High impact".

## Errors

`{"error": {"kind": "…", "message": "…"}}`. The page shows `message` as is.

| Status | When |
| --- | --- |
| 400 | Not JSON, or not an http(s) URL |
| 422 | The page couldn't be audited: robots.txt, a bot challenge, an error status, not HTML, not a public address, no answer |
| 429 | This visitor has used the hour's audits (or API Gateway is throttling, which sends no `error`) |
| 503 | The rate limiter is down |

There is no CAPTCHA. Abuse is limited by the per-visitor hourly limit and API
Gateway's throttle; add a CAPTCHA if that proves too little.

## The example report

`src/lib/example-report.ts` is lawloop's `testdata/dwi-before.html` scored by
hand with the options from `internal/audit/audit_test.go` (Rivera & Cole,
Austin, Texas, `MinWords: 150`): SEO 33.3, AEO 37.5, GEO 14.3, overall 28.4.
When you have the Go toolchain set up, `go test -v ./internal/audit` logs the
"before" scores; they should match. If lawloop's checks change, update that
file.
