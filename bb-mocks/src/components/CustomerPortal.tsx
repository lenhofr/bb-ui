'use client'

// MOCKUP with sample data. "Rivera & Cole" is the fictional firm from
// lawloop's tests; every number and URL here is made up.

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Logo from '@/components/Logo'
import { cn } from '@/lib/utils'
import { LayoutDashboard, ClipboardCheck, MessageSquareQuote, Users, ExternalLink, AlertTriangle } from 'lucide-react'

const REVIEW_SCREEN = 'https://riveracole.review.barristerbooster.example'

const QUEUE = [
  { id: 118, page: '/dwi-defense/', change: 'New answer-first intro, title and meta description', flags: [], verify: 0, age: '1 day' },
  { id: 121, page: '/dwi-defense/', change: 'FAQ section with 5 client questions, plus FAQPage markup', flags: ['Past result without disclaimer'], verify: 1, age: '1 day' },
  { id: 124, page: '/alr-hearing/ (new page)', change: 'New page: "What is an ALR hearing in Texas?"', flags: [], verify: 3, age: '6 hours' },
  { id: 125, page: '/criminal-defense/', change: '"Reviewed by" byline and LegalService JSON-LD', flags: [], verify: 0, age: '6 hours' },
]

const QUESTIONS = [
  { q: 'What happens after a first DWI arrest in Austin, Texas?', cited: true, named: true, instead: '—' },
  { q: 'How long do I have to request an ALR hearing in Texas?', cited: false, named: false, instead: 'texasdefense-blog.example' },
  { q: 'Can I get my license back after a DWI in Travis County?', cited: true, named: false, instead: '—' },
  { q: 'How much does a DWI lawyer cost in Austin?', cited: false, named: true, instead: 'lawyer-directory.example' },
  { q: 'Is a first DWI a felony in Texas?', cited: false, named: false, instead: 'statute-summary.example' },
]

const CYCLES = [
  { label: 'Oct 1 (start)', rate: 8 },
  { label: 'Oct 15', rate: 8 },
  { label: 'Nov 1', rate: 13 },
  { label: 'Nov 15', rate: 17 },
  { label: 'Dec 1', rate: 21 },
]

const LEADS = [
  { page: '/dwi-defense/', before: 11, after: 17, result: 'More leads' },
  { page: '/criminal-defense/', before: 6, after: 7, result: 'No clear change' },
  { page: '/alr-hearing/', before: 0, after: 2, result: 'Too few leads' },
  { page: '/expunction/', before: 3, after: null, result: 'Measuring until Jan 20' },
]

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'review', label: 'Review queue', icon: ClipboardCheck },
  { id: 'citations', label: 'AI citations', icon: MessageSquareQuote },
  { id: 'leads', label: 'Leads', icon: Users },
] as const

type Tab = (typeof TABS)[number]['id']

function Stat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <Card className="gap-1 py-4">
      <CardContent className="px-4">
        <div className="text-sm text-gray-600">{label}</div>
        <div className="text-3xl font-bold text-brand-strong">{value}</div>
        <div className="text-xs text-gray-500">{sub}</div>
      </CardContent>
    </Card>
  )
}

export default function CustomerPortal() {
  const [tab, setTab] = useState<Tab>('overview')

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b-2 border-brand bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <h1 className="text-xl font-bold text-brand sm:text-2xl">Rivera &amp; Cole, PLLC</h1>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            Powered by <Logo size={24} shape="rounded" alt="Barrister Booster logo" />
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row">
        <nav className="border-b-2 border-brand-muted-soft bg-white md:min-h-screen md:w-60 md:border-r-2 md:border-b-0">
          <div className="flex gap-1 overflow-x-auto p-2 md:flex-col md:p-4">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={cn(
                  'flex shrink-0 items-center rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  tab === id ? 'bg-brand text-white' : 'text-gray-700 hover:bg-brand-muted-soft'
                )}
              >
                <Icon className="mr-2 h-4 w-4" />
                {label}
                {id === 'review' && (
                  <span className={cn('ml-2 rounded-full px-1.5 text-xs', tab === id ? 'bg-white text-brand' : 'bg-brand text-white')}>
                    {QUEUE.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>

        <main className="min-w-0 flex-1 space-y-6 p-4 sm:p-6">
          {tab === 'overview' && (
            <>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Overview</h2>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <Stat label="AI citation rate" value="21%" sub="of tracked questions cite your site · 8% at start" />
                <Stat label="Firm named" value="38%" sub="of AI answers name the firm · 25% at start" />
                <Stat label="Leads from tracked pages" value="26" sub="last 90 days · 20 the 90 days before" />
                <Stat label="Awaiting your approval" value={String(QUEUE.length)} sub="changes in the review queue" />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>AI citation rate by cycle</CardTitle>
                  <CardDescription>Share of the 24 tracked questions where an AI answer links to your site.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {CYCLES.map((c) => (
                      <li key={c.label} className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3 text-sm">
                        <span className="text-gray-600">{c.label}</span>
                        <span className="h-3 rounded bg-brand-muted-soft/60">
                          <span className="block h-3 rounded bg-brand" style={{ width: `${(c.rate / 30) * 100}%` }} />
                        </span>
                        <span className="text-right font-medium text-gray-900">{c.rate}%</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </>
          )}

          {tab === 'review' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Review queue</h2>
                <Button asChild>
                  <a href={`${REVIEW_SCREEN}/`} className="text-white visited:text-white hover:no-underline">
                    Open review screen <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
              <p className="text-gray-600">
                Each change opens on your review screen as a redline against the live page. Approve, edit or reject it there.
                Nothing goes on your site until your staff put approved text in place.
              </p>
              <ul className="space-y-3">
                {QUEUE.map((item) => (
                  <li key={item.id}>
                    <Card className="gap-3 py-4">
                      <CardContent className="flex flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900">{item.change}</div>
                          <div className="text-sm text-gray-500">{item.page} · waiting {item.age}</div>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {item.flags.map((f) => (
                              <Badge key={f} className="border-transparent bg-red-100 text-red-800">
                                <AlertTriangle aria-hidden="true" />
                                {f}
                              </Badge>
                            ))}
                            {item.verify > 0 && (
                              <Badge className="border-transparent bg-amber-100 text-amber-900">
                                {item.verify} fact{item.verify > 1 ? 's' : ''} to verify
                              </Badge>
                            )}
                            {item.flags.length === 0 && item.verify === 0 && (
                              <Badge className="border-transparent bg-emerald-100 text-emerald-800">No compliance flags</Badge>
                            )}
                          </div>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <a href={`${REVIEW_SCREEN}/review/${item.id}`} className="hover:no-underline">
                            Review <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          )}

          {tab === 'citations' && (
            <>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">AI citations</h2>
              <p className="text-gray-600">
                The questions your clients ask, put to AI assistants each cycle. &quot;Cited&quot; means the answer links to
                your site; &quot;named&quot; means it mentions the firm.
              </p>
              <Card>
                <CardContent className="overflow-x-auto">
                  <table className="w-full min-w-[36rem] text-left text-sm">
                    <thead>
                      <tr className="border-b text-brand-strong">
                        <th className="py-2 pr-3">Question</th>
                        <th className="py-2 pr-3">Cited</th>
                        <th className="py-2 pr-3">Named</th>
                        <th className="py-2">Cited instead</th>
                      </tr>
                    </thead>
                    <tbody>
                      {QUESTIONS.map((r) => (
                        <tr key={r.q} className="border-b last:border-0">
                          <td className="py-3 pr-3 text-gray-900">{r.q}</td>
                          <td className={cn('py-3 pr-3 font-medium', r.cited ? 'text-emerald-700' : 'text-gray-400')}>{r.cited ? 'Yes' : 'No'}</td>
                          <td className={cn('py-3 pr-3 font-medium', r.named ? 'text-emerald-700' : 'text-gray-400')}>{r.named ? 'Yes' : 'No'}</td>
                          <td className="py-3 text-gray-600">{r.instead}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </>
          )}

          {tab === 'leads' && (
            <>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Leads</h2>
              <p className="text-gray-600">
                Leads by landing page, from the call and intake records you share. Each changed page is compared over the 90
                days before and after the change went live; paid traffic is left out.
              </p>
              <Card>
                <CardContent className="overflow-x-auto">
                  <table className="w-full min-w-[32rem] text-left text-sm">
                    <thead>
                      <tr className="border-b text-brand-strong">
                        <th className="py-2 pr-3">Page</th>
                        <th className="py-2 pr-3">Before</th>
                        <th className="py-2 pr-3">After</th>
                        <th className="py-2">Result</th>
                      </tr>
                    </thead>
                    <tbody>
                      {LEADS.map((r) => (
                        <tr key={r.page} className="border-b last:border-0">
                          <td className="py-3 pr-3 font-mono text-gray-900">{r.page}</td>
                          <td className="py-3 pr-3 text-gray-700">{r.before}</td>
                          <td className="py-3 pr-3 text-gray-700">{r.after ?? '—'}</td>
                          <td className="py-3 text-gray-700">{r.result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
