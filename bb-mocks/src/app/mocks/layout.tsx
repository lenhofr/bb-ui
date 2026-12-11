import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Portal mockups",
  description: "UI mockups of the Barrister Booster admin and customer portals, with sample data.",
  robots: { index: false, follow: false },
}

// Mockups only: a thin banner on every page so nobody mistakes them for the product.
export default function MocksLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 bg-amber-100 px-4 py-2 text-sm text-amber-900">
        <span>
          <strong>Mockup with sample data.</strong> Not a working product; no real firms or numbers.
        </span>
        <nav className="flex gap-4">
          <Link href="/mocks/" className="text-amber-900 visited:text-amber-900 underline">All mockups</Link>
          <Link href="/" className="text-amber-900 visited:text-amber-900 underline">Marketing site</Link>
        </nav>
      </div>
      {children}
    </>
  )
}
