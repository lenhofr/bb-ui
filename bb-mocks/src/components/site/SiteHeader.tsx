import Link from "next/link"
import Logo from "@/components/Logo"
import { Button } from "@/components/ui/button"

const NAV = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#compliance", label: "Compliance" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-brand bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-brand no-underline hover:no-underline">
          <Logo size={36} shape="rounded" alt="Barrister Booster logo" />
          <span className="text-lg font-bold tracking-tight text-brand sm:text-xl">Barrister Booster</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-gray-700 visited:text-gray-700 hover:text-brand">
              {item.label}
            </Link>
          ))}
          <Button asChild className="bg-brand text-white hover:bg-brand-strong">
            <Link href="/audit/" className="text-white visited:text-white hover:no-underline">Free audit</Link>
          </Button>
        </nav>

        {/* Phone menu: no JavaScript needed. */}
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-brand px-3 py-1.5 text-sm font-medium text-brand">
            Menu
          </summary>
          <nav aria-label="Main (mobile)" className="absolute right-0 mt-2 flex w-56 flex-col rounded-lg border bg-white p-2 shadow-lg">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="rounded px-3 py-2 text-gray-800 visited:text-gray-800 hover:bg-brand-muted-soft/50">
                {item.label}
              </Link>
            ))}
            <Link href="/audit/" className="mt-1 rounded bg-brand px-3 py-2 text-center font-medium text-white visited:text-white hover:no-underline">
              Free audit
            </Link>
          </nav>
        </details>
      </div>
    </header>
  )
}
