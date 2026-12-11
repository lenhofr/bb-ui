import Logo from "@/components/Logo"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Brand preview",
  robots: { index: false, follow: false },
}

export default function PreviewPage() {
  const swatches = [
    { name: "Primary Navy", value: "oklch(0.25 0.08 255)" },
    { name: "Navy Dark", value: "oklch(0.18 0.1 255)" },
    { name: "Navy Light", value: "oklch(0.35 0.06 255)" },
    { name: "Silver", value: "oklch(0.7 0.02 220)" },
    { name: "Silver Light", value: "oklch(0.85 0.01 220)" },
  ]

  const card = (title: string, children: React.ReactNode) => (
    <div className="rounded-xl border border-brand-muted-soft bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold mb-4 text-brand">{title}</h3>
      {children}
    </div>
  )

  return (
  <div className="min-h-screen bg-brand-muted-soft/40 py-10">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-brand-strong">Barrister Booster • Brand Preview</h1>
          <Link href="/mocks/" className="text-sm text-brand hover:underline">← Back to mockups</Link>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {card(
            "PNG Logo Variants",
            <div className="flex items-center gap-6 flex-wrap">
              <div className="text-center">
                <Logo size={72} shape="circle" src="/bb_logo.png" />
                <div className="mt-2 text-sm text-gray-600">Circle</div>
              </div>
              <div className="text-center">
                <Logo size={72} shape="squircle" src="/bb_logo.png" />
                <div className="mt-2 text-sm text-gray-600">Squircle</div>
              </div>
              <div className="text-center">
                <Logo size={72} shape="rounded" src="/bb_logo.png" />
                <div className="mt-2 text-sm text-gray-600">Rounded</div>
              </div>
            </div>
          )}

          {card(
            "SVG Logo Variant (Soft)",
            <div className="flex items-center gap-6 flex-wrap">
              <div className="rounded-xl border bg-white p-4">
                <Logo size={96} shape="rounded" src="/bb_logo_soft.svg" />
              </div>
              <div className="text-sm text-gray-600 max-w-prose">
                Crisp at any size, editable colors, and soft outer rounding. Swap into headers when you want vector clarity.
              </div>
            </div>
          )}
        </section>

        <section>
          {card(
            "Brand Palette",
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {swatches.map((s) => (
                <div key={s.name} className="rounded-lg overflow-hidden border">
                  <div className="h-16" style={{ backgroundColor: s.value }} />
                  <div className="p-3 text-sm">
                    <div className="font-medium">{s.name}</div>
                    <div className="text-[11px] text-gray-600 break-all">{s.value}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          {card(
            "Usage Examples",
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="h-10 rounded-md bg-brand text-white hover:bg-brand-strong">Primary Button</button>
              <button className="h-10 rounded-md border border-brand text-brand hover:bg-brand-muted-soft">Outline Button</button>
              <div className="h-10 rounded-md bg-white border border-brand-muted-soft flex items-center px-3 text-sm">
                <span className="text-gray-500">Input placeholder…</span>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
