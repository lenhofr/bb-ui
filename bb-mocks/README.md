# barristerbooster.com

The Barrister Booster marketing site, the free AI visibility audit page, and the
portal mockups. Next.js 15 (App Router), static export, Tailwind v4, shadcn/ui.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm run lint
```

## Routes

| Route | What it is | Source |
| --- | --- | --- |
| `/` | Marketing homepage (server-rendered) | `src/app/(site)/page.tsx` |
| `/audit/` | Free AI visibility audit | `src/app/(site)/audit/page.tsx`, `src/components/audit/` |
| `/mocks/` | Index of the portal mockups (noindex) | `src/app/mocks/` |
| `/mocks/admin/`, `/mocks/customer/` | Admin and customer portal mockups, sample data | `src/components/AdminPortal.tsx`, `CustomerPortal.tsx` |
| `/preview/` | Brand preview: logo, palette, buttons (noindex) | `src/app/preview/page.tsx` |
| `/robots.txt`, `/sitemap.xml` | Generated at build time | `src/app/robots.ts`, `src/app/sitemap.ts` |

## Marketing site

**The copy is a draft for Rob and Jesse to edit.** It describes what lawloop
does or is planned to do. There are no customers, testimonials, statistics or
prices, on purpose: Barrister Booster has no customers yet, and the page
shouldn't claim any. Don't add proof until it's real.

Where to change things:

- Site-wide facts (contact email, promised reply time, "last updated" date, `sameAs` profiles,
  description): `src/lib/site.ts`. The contact address is a labelled
  placeholder until `PLACEHOLDER_CONTACT` is set to `false`.
- Homepage copy and FAQ: `src/app/(site)/page.tsx`. The FAQ feeds both the
  visible section and the FAQPage JSON-LD, so edit it once.
- Bump `LAST_UPDATED` in `src/lib/site.ts` whenever the homepage changes.
- Social preview image: `public/og-image.png`, from `npm run og-image`.

The site has to pass the checks it sells (lawloop's `internal/audit`), so keep:

- page text in server components, so it is in `out/**/index.html` without
  JavaScript;
- one H1 per page, a 40–60 word answer-first paragraph right after it, and
  subheadings phrased as questions;
- the title at 30–65 characters and the meta description at 70–160;
- a visible "Last updated" date.

A few of lawloop's regexes are literal: "written by" or "reviewed by" anywhere
in the text counts as an author byline, and "45%," doesn't count as a concrete
fact but "45 percent" does.

## Audit page

The form calls the free-audit API (`apps/audit-lambda` in the barrister-booster
repo). `NEXT_PUBLIC_AUDIT_API` turns it on at build time, and the deploy workflow
sets it; without it the page shows a labelled example report for a fictional
firm. The API contract, and how to run it locally, are in
[`docs/audit-api.md`](docs/audit-api.md).

## Deployment

Pushing to `main` or `Phase1UI` deploys `out/` to preview.barristerbooster.com
via `.github/workflows/deploy-gh-pages.yml`.

Pushing to `main` also uploads it to S3 and CloudFront
(https://d14viy9g197qqr.cloudfront.net) via `.github/workflows/deploy-aws.yml`
and `scripts/deploy-aws.sh`. That copy becomes barristerbooster.com when the
root domain is switched; the hosting and the steps are in the barrister-booster
repo (`infra/site`, `docs/plans/dns.md`). The audit form can't be submitted on
the `cloudfront.net` address, because the API only accepts our own domains.

Canonical URLs, the sitemap and
Open Graph tags point at `https://barristerbooster.com` (`SITE_URL` in
`src/lib/site.ts`), the domain this site is meant for.
