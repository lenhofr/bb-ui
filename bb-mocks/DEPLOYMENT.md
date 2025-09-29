# Deployment (GitHub Pages)

This app is configured for static export and deployment to GitHub Pages.

## Build Locally (Static Export)

1. From `bb-mocks/`:
   - `npm ci`
   - `npm run build` (Next 15 uses `output: "export"` and writes to `out/`)
2. Output goes to `bb-mocks/out`.

## GitHub Actions

On push to `main` or `Phase1UI`, the workflow `.github/workflows/deploy-gh-pages.yml` builds (writes `out/`) and publishes to GitHub Pages.

## Custom Domain

`public/CNAME` is set to `preview.barristerbooster.com`. Update this file if you change your preview subdomain.

## Favicons

Favicons are generated from `public/bb_logo.png` via:

```
npm run favicons
```

This writes platform icons to `public/` and metadata in `src/app/layout.tsx` references them.
