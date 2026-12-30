import Link from "next/link"
import Logo from "@/components/Logo"
import { CONTACT_EMAIL } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="bg-brand-strong text-brand-muted-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Logo size={32} shape="rounded" alt="Barrister Booster logo" ring={false} />
            <span className="font-semibold text-white">Barrister Booster</span>
          </div>
          <p className="mt-3 text-sm">
            AI search visibility for small and mid-size law firms, with an attorney approving every change.
          </p>
        </div>
        <nav aria-label="Footer" className="text-sm">
          <ul className="space-y-2">
            <li><Link href="/" className="text-brand-muted-soft visited:text-brand-muted-soft hover:text-white">Home</Link></li>
            <li><Link href="/audit/" className="text-brand-muted-soft visited:text-brand-muted-soft hover:text-white">Free AI visibility audit</Link></li>
            <li><Link href="/#faq" className="text-brand-muted-soft visited:text-brand-muted-soft hover:text-white">FAQ</Link></li>
            <li><Link href="/#contact" className="text-brand-muted-soft visited:text-brand-muted-soft hover:text-white">Contact</Link></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-muted-soft visited:text-brand-muted-soft hover:text-white">{CONTACT_EMAIL}</a></li>
          </ul>
        </nav>
        <p className="text-sm md:text-right">
          Barrister Booster is not a law firm and does not give legal advice.
        </p>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">
        © 2026 Barrister Booster
      </div>
    </footer>
  )
}
