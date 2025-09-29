# Visual Branding Enhancements

A curated set of enhancements to strengthen the Barrister Booster brand across the UI mockups. Use this as a planning and implementation checklist.

---

## Quick Summary

- Brand palette: Navy primary, navy-dark for emphasis, silver accents, clean white surfaces
- Immediate wins: Favicon/metadata, logo in headers, consistent buttons/links, legal-themed icons
- Next steps: Typography polish, micro-interactions, status/badge system, footer with trust markers

---

## 1) Core Identity

- [x] Replace favicon with `bb_logo.png` (wired in metadata; generated dedicated sizes)
- [x] Add `<meta name="theme-color" content="#1e3a5f">` for mobile PWA chrome (via Next.js viewport export)
- [x] Ensure logo placement: app home, Admin, Customer, Demo headers (centralized `Logo` component, rounded variant)
- [ ] Create monochrome/knockout variants (white on navy, navy on white)

Favicon assets:
- Generated and placed in `bb-mocks/public/`:
   - `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `favicon-180x180.png`, `favicon-192x192.png`, `favicon-512x512.png`, and `favicon.ico`
- Metadata wiring in `bb-mocks/src/app/layout.tsx` includes appropriate rel/sizes for common platforms.

Regenerate favicons (after updating `/public/bb_logo.png`):
- From `bb-mocks/` run: `npm run favicons`

### Color Tokens (OKLCH)
- Primary Navy: `oklch(0.25 0.08 255)`
- Navy Light: `oklch(0.35 0.06 255)`
- Navy Dark: `oklch(0.18 0.10 255)`
- Silver: `oklch(0.70 0.02 220)`
- Silver Light: `oklch(0.85 0.01 220)`

---

## 2) Typography

- [ ] Headings: Professional serif (e.g., "Cormorant Garamond", "Merriweather", or "Spectral")
- [ ] Body: Clean sans-serif (system stack or Inter)
- [ ] Type scale: 1.25–1.33 modular scale; tighten letter-spacing on headings
- [ ] Document-style subheads (small caps or tracked uppercase for legal feel)

---

## 3) Iconography

- [ ] Replace generic icons with legal motifs (scales, gavel, law book, courthouse)
- [ ] Consistent stroke weight; use navy for active, silver for inactive
- [ ] Create a small custom SVG set in `/public/icons/`

---

## 4) Components & States

- [x] Buttons: Primary navy; outline uses navy border/text; hover = navy-dark (centralized in `ui/button.tsx` variants)
- [x] Links: Navy default, underline on hover; visited state slightly muted (global styles in `globals.css`)
- [ ] Inputs: Navy focus ring; subtle silver borders; rounded-sm corners
- [ ] Cards: Accent left border in brand colors per section
- [ ] Badges: Status system (Approved, Pending, Rejected) with brand-aligned colors
- [ ] Tables: Zebra rows subtle silver-light; header row navy text

---

## 5) Navigation & Structure

- [ ] Sticky headers with thin navy bottom border
- [ ] Sidebars: Silver border, active item with navy background/white text
- [ ] Breadcrumbs styled like legal document headers
- [ ] Section dividers using navy-light hairlines

---

## 6) Micro-interactions

- [ ] Subtle hover motion (1–2px translate/scale) with easing
- [ ] Loading spinners in navy/silver; optional gavel/scale animation motif
- [ ] Button press ripple or focus ring glow in navy
- [ ] Toasts/alerts styled with brand palette

---

## 7) Backgrounds & Texture

- [ ] Gentle patterns (e.g., diagonal lines, watermark scales) at 2–4% opacity
- [ ] Hero sections: Navy → navy-dark gradients with soft vignette
- [ ] Empty states: Illustrated legal motifs in muted silver

---

## 8) Trust & Credibility

- [ ] Footer: Compliance links, copyright, and small logo
- [ ] Security/compliance badges (SSL, SOC2 placeholder) styled in silver
- [ ] "Trusted by" strip with grayscale client logos

---

## 9) Accessibility

- [ ] Contrast: 4.5:1 for text; 3:1 for large text and UI components
- [ ] Focus states: Always visible with navy ring
- [ ] Motion-reduced variants for animations

---

## 10) Implementation Notes (Tailwind v4)

- Prefer brand tokens via CSS variables mapped to Tailwind theme (see `bb-mocks/src/app/globals.css`).
- Avoid raw OKLCH in component classes; keep OKLCH only in docs/palette references.
- Centralize shared visuals: use the `Logo` component and `ui/button.tsx` variants for consistency.

---

## Suggested Milestones

1. Foundation (1–2h) — Completed
   - Favicon + meta, header logo placement, primary/outline buttons, link styles
2. Navigation + Components (2–3h)
   - Sidebars, cards, inputs, tables, badges
3. Polish (2–3h)
   - Typography, icons, micro-interactions, empty states, footer

---

## References

- Logo file: `/bb-mocks/public/bb_logo.png`
- Brand tokens defined in: `bb-mocks/src/app/globals.css`
- Logo component: `bb-mocks/src/components/Logo.tsx`
- Pages to verify: `/` (menu), Admin, Customer, Demo, `/preview`
- Favicon generator script: `bb-mocks/scripts/gen-favicons.mjs` (run with `npm run favicons`)

