import { JsonLd } from "@/components/site/JsonLd"
import { SiteFooter } from "@/components/site/SiteFooter"
import { SiteHeader } from "@/components/site/SiteHeader"
import { SAME_AS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/bb_logo.png`,
  description: SITE_DESCRIPTION,
  areaServed: { "@type": "Country", name: "United States" },
  ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
}

// Layout for the public marketing pages. The /mocks/ pages sit outside it.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={organization} />
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  )
}
