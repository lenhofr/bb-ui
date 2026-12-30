// Site-wide facts for barristerbooster.com. Change them here, not in the pages.

export const SITE_URL = "https://barristerbooster.com"
export const SITE_NAME = "Barrister Booster"

// The site's own inbox (Rob, 2026-12-30); contact-form messages go here too.
// Set PLACEHOLDER_CONTACT to true to label an address as not yet monitored.
export const CONTACT_EMAIL = "info@barristerbooster.com"
export const PLACEHOLDER_CONTACT = false

// How soon someone answers a contact-form message. It's a promise: change it if
// the team can't keep it.
export const REPLY_TIME = "within one business day"

// Shown on the homepage as "Last updated" and used as dateModified in JSON-LD.
// Bump it whenever the homepage copy changes.
export const LAST_UPDATED = "2026-12-30"
export const LAST_UPDATED_LABEL = "December 30, 2026"

// Public profiles for Organization sameAs (LinkedIn, Google Business Profile, ...).
// Empty until Barrister Booster has them; lawloop's geo.same_as check fails until then.
export const SAME_AS: string[] = []

export const SITE_DESCRIPTION =
  "Barrister Booster checks whether ChatGPT, Perplexity and Google AI answers cite your law firm, drafts fixes your attorneys approve, and tracks the leads."

// Next.js replaces (not merges) openGraph per page, so every page spreads this in.
export const OG_DEFAULTS = {
  type: "website" as const,
  siteName: SITE_NAME,
  locale: "en_US",
  images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Barrister Booster: AI search visibility for law firms" }],
}
