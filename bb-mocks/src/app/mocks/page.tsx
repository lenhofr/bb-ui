import Link from "next/link"
import Logo from "@/components/Logo"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const MOCKS = [
  {
    href: "/mocks/admin/",
    title: "Admin portal",
    description: "Barrister Booster's internal view: onboarding firms, firm settings, and the health of each firm's lawloop instance.",
  },
  {
    href: "/mocks/customer/",
    title: "Customer portal",
    description: "What a law firm sees: the review queue, AI citation rate and the leads that pages bring in.",
  },
  {
    href: "/mocks/original/admin/",
    title: "Admin portal (original, 2025)",
    description: "The first admin mockup: client management, content oversight and analytics.",
  },
  {
    href: "/mocks/original/customer/",
    title: "Customer portal (original, 2025)",
    description: "The first customer mockup: content review, publishing calendar and analytics.",
  },
  {
    href: "/mocks/original/demo-site/",
    title: "Demo site (original, 2025)",
    description: "The first marketing-site concept. Its testimonials, stats and prices are made up; the real homepage replaces it.",
  },
  {
    href: "/preview/",
    title: "Brand preview",
    description: "Logo variants, the colour palette and button styles.",
  },
]

export default function MocksIndex() {
  return (
    <main className="min-h-screen bg-brand-muted-soft/40 px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center gap-4">
          <Logo size={48} shape="rounded" alt="Barrister Booster logo" />
          <div>
            <h1 className="text-3xl font-bold text-brand">Barrister Booster mockups</h1>
            <p className="text-gray-600">Static UI mockups with sample data, for planning the portals.</p>
          </div>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {MOCKS.map((m) => (
            <li key={m.href}>
              <Link href={m.href} className="block h-full hover:no-underline">
                <Card className="h-full border-l-4 border-l-brand transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-brand">{m.title}</CardTitle>
                    <CardDescription>{m.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm font-medium text-brand">Open →</CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
