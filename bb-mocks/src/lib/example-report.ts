import type { AuditResult } from "./audit"

/*
 * Example report for a FICTIONAL firm's page, worked out by hand (not by
 * running lawloop) from lawloop/testdata/dwi-before.html, with the options
 * lawloop's own test uses (internal/audit/audit_test.go):
 *   FirmName "Rivera & Cole, PLLC", alias "Rivera & Cole", phone (512) 555-0142,
 *   City "Austin", Jurisdiction "Texas", MinWords 150.
 * The details and fixes are lawloop's own strings. Scores: SEO 6/18 = 33.3,
 * AEO 3/8 = 37.5, GEO 2/14 = 14.3, overall (33.3 + 37.5 + 14.3) / 3 = 28.4.
 * Running `go test -v ./internal/audit` in lawloop logs the "before" scores,
 * which should match these.
 */
export const EXAMPLE_REPORT: AuditResult = {
  url: "https://riveracole.example/dwi-defense/",
  checks: [
    { id: "seo.title", category: "SEO", weight: 3, passed: false, detail: "title is 10 characters", fix: "Write a 30–65 character title: practice area + city/state + firm name." },
    { id: "seo.meta_description", category: "SEO", weight: 2, passed: false, detail: "meta description is 14 characters", fix: "Write a 70–160 character description that states who you help and where." },
    { id: "seo.single_h1", category: "SEO", weight: 2, passed: false, detail: "2 H1 headings", fix: "Use exactly one H1 that names the legal problem the page solves." },
    { id: "seo.canonical", category: "SEO", weight: 1, passed: false, detail: "canonical: none", fix: "Add a rel=canonical link pointing at the preferred URL." },
    { id: "seo.indexable", category: "SEO", weight: 3, passed: true, detail: "robots: none" },
    { id: "seo.depth", category: "SEO", weight: 2, passed: false, detail: "64 words (target ≥ 150)", fix: "Expand with process, timelines, costs and local court details a client would ask about." },
    { id: "seo.local_signals", category: "SEO", weight: 2, passed: true, detail: "mentions city/state: yes" },
    { id: "seo.nap_phone", category: "SEO", weight: 1, passed: true, detail: "firm phone on page: yes" },
    { id: "seo.internal_links", category: "SEO", weight: 1, passed: false, detail: "2 internal links", fix: "Link to related practice areas, attorney bios and the contact page." },
    { id: "seo.image_alt", category: "SEO", weight: 1, passed: false, detail: "1 of 1 images missing alt text", fix: "Add descriptive alt text to every image." },
    { id: "aeo.answer_first", category: "AEO", weight: 3, passed: true, detail: "first paragraph after H1 is 33 words" },
    { id: "aeo.question_headings", category: "AEO", weight: 3, passed: false, detail: "0 question-style subheadings", fix: "Turn subheadings into the questions clients actually ask, each answered right below." },
    { id: "aeo.qa_markup", category: "AEO", weight: 1, passed: false, detail: "FAQPage/QAPage markup: no", fix: "If the page has a visible Q&A section, mark it up with FAQPage. Google stopped showing FAQ rich results on May 7, 2026, but still reads the markup." },
    { id: "aeo.scannable", category: "AEO", weight: 1, passed: false, detail: "0 lists, 0 tables", fix: "Add a numbered list of steps or a table (e.g., penalties, deadlines) that engines can lift." },
    { id: "geo.entity_schema", category: "GEO", weight: 3, passed: false, detail: "schema types: none", fix: "Add LegalService JSON-LD with name, address, telephone, areaServed and sameAs." },
    { id: "geo.firm_named", category: "GEO", weight: 2, passed: true, detail: "firm name in body text: yes" },
    { id: "geo.authorship", category: "GEO", weight: 3, passed: false, detail: "named author/reviewer: no", fix: "Add 'Reviewed by [attorney], licensed in [state]' linking to the bio, plus author in schema." },
    { id: "geo.cites_sources", category: "GEO", weight: 2, passed: false, detail: "0 links to statutes/courts/.gov", fix: "Cite the statute or court page behind each legal claim." },
    { id: "geo.freshness", category: "GEO", weight: 2, passed: false, detail: "visible or schema update date: no", fix: "Show a 'Last reviewed' date and set dateModified in schema when an attorney re-checks the page." },
    { id: "geo.same_as", category: "GEO", weight: 1, passed: false, detail: "0 sameAs profiles", fix: "List the firm's bar profile, Google Business Profile and directory listings in sameAs." },
    { id: "geo.specifics", category: "GEO", weight: 1, passed: false, detail: "1 concrete facts (statutes, deadlines, amounts)", fix: "Give specific, checkable facts: statute sections, filing deadlines, fee ranges." },
  ],
  scores: { SEO: 33.3, AEO: 37.5, GEO: 14.3 },
  overall: 28.4,
}
