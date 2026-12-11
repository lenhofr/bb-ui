import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

// Search and AI search crawlers are named so the intent is explicit; everyone
// else is allowed too. Only the mockups are kept out.
const CRAWLERS = ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot", "Claude-SearchBot"]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow: ["/mocks/", "/preview/"] })),
      { userAgent: "*", allow: "/", disallow: ["/mocks/", "/preview/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
