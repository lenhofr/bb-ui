'use client'

// MOCKUP with sample data. Every firm, number and URL here is made up
// (.example domains are reserved and never resolve).

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Logo from '@/components/Logo'
import { cn } from '@/lib/utils'
import { Activity, Building2, CheckCircle2, AlertTriangle, XCircle, Loader2, PlusCircle, ExternalLink } from 'lucide-react'

type Health = 'Healthy' | 'Degraded' | 'Down' | 'Provisioning'

const FIRMS: {
  name: string
  site: string
  state: string
  health: Health
  lastCycle: string
  awaiting: number
  note: string
}[] = [
  { name: 'Rivera & Cole, PLLC', site: 'riveracole.example', state: 'TX', health: 'Healthy', lastCycle: '2 h ago', awaiting: 4, note: 'All actors running' },
  { name: 'Harbor Family Law', site: 'harborfamilylaw.example', state: 'KY', health: 'Degraded', lastCycle: '26 h ago', awaiting: 9, note: 'Strategist model endpoint timing out' },
  { name: 'Okafor Immigration Group', site: 'okaforimmigration.example', state: 'OH', health: 'Healthy', lastCycle: '5 h ago', awaiting: 0, note: 'All actors running' },
  { name: 'Lindqvist Estate Planning', site: 'lindqvistestates.example', state: 'IN', health: 'Down', lastCycle: '3 d ago', awaiting: 2, note: 'Cell unreachable since Dec 8' },
  { name: 'Moreno Injury Law', site: 'morenoinjury.example', state: 'TX', health: 'Provisioning', lastCycle: '—', awaiting: 0, note: 'Terraform apply in progress' },
]

const ACTORS: { name: string; status: Health; detail: string }[] = [
  { name: 'scheduler / ledger', status: 'Healthy', detail: 'Cycle 41 finished 26 h ago' },
  { name: 'crawler', status: 'Healthy', detail: '38 pages audited last cycle' },
  { name: 'prober', status: 'Healthy', detail: '24 tracked questions asked' },
  { name: 'strategist', status: 'Degraded', detail: 'Model endpoint timed out 3 times; 2 restarts in 24 h' },
  { name: 'drafters (pool)', status: 'Healthy', detail: '0 of 4 workers busy' },
  { name: 'compliance', status: 'Healthy', detail: 'Kentucky rules loaded' },
  { name: 'reviewer', status: 'Healthy', detail: '9 changes awaiting an attorney' },
  { name: 'siteaudit', status: 'Healthy', detail: 'Weekly crawl due Sunday' },
  { name: 'gbp', status: 'Healthy', detail: 'Listing checked 3 h ago' },
]

const healthStyle: Record<Health, { cls: string; Icon: typeof CheckCircle2 }> = {
  Healthy: { cls: 'bg-emerald-100 text-emerald-800', Icon: CheckCircle2 },
  Degraded: { cls: 'bg-amber-100 text-amber-900', Icon: AlertTriangle },
  Down: { cls: 'bg-red-100 text-red-800', Icon: XCircle },
  Provisioning: { cls: 'bg-sky-100 text-sky-800', Icon: Loader2 },
}

function HealthBadge({ health }: { health: Health }) {
  const { cls, Icon } = healthStyle[health]
  return (
    <Badge className={cn('border-transparent', cls)}>
      <Icon aria-hidden="true" />
      {health}
    </Badge>
  )
}

const TABS = [
  { id: 'firms', label: 'Firms', icon: Building2 },
  { id: 'onboard', label: 'Onboard a firm', icon: PlusCircle },
  { id: 'health', label: 'Cell health', icon: Activity },
] as const

type Tab = (typeof TABS)[number]['id']

function Field({ id, label, hint, ...props }: { id: string; label: string; hint?: string } & React.ComponentProps<'input'>) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...props} />
      {hint && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
  )
}

export default function AdminPortal() {
  const [tab, setTab] = useState<Tab>('firms')
  const counts = {
    firms: FIRMS.length,
    healthy: FIRMS.filter((f) => f.health === 'Healthy').length,
    awaiting: FIRMS.reduce((n, f) => n + f.awaiting, 0),
    problems: FIRMS.filter((f) => f.health === 'Degraded' || f.health === 'Down').length,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-brand-strong bg-brand">
        <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <Logo size={32} shape="rounded" alt="Barrister Booster logo" />
          <h1 className="text-xl font-bold text-white sm:text-2xl">Barrister Booster</h1>
          <Badge variant="secondary" className="bg-brand-muted text-brand">Admin</Badge>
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
              </button>
            ))}
          </div>
        </nav>

        <main className="min-w-0 flex-1 space-y-6 p-4 sm:p-6">
          {tab === 'firms' && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Firms</h2>
                <Button onClick={() => setTab('onboard')}>
                  <PlusCircle className="h-4 w-4" />
                  Onboard a firm
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { label: 'Firms', value: counts.firms },
                  { label: 'Cells healthy', value: `${counts.healthy} of ${counts.firms}` },
                  { label: 'Changes awaiting attorneys', value: counts.awaiting },
                  { label: 'Cells needing attention', value: counts.problems },
                ].map((s) => (
                  <Card key={s.label} className="gap-1 py-4">
                    <CardContent className="px-4">
                      <div className="text-2xl font-bold text-brand-strong">{s.value}</div>
                      <div className="text-sm text-gray-600">{s.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Each firm&apos;s lawloop instance</CardTitle>
                  <CardDescription>One cell per firm. Health comes from the cell&apos;s supervisor and last cycle.</CardDescription>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                  <table className="w-full min-w-[44rem] text-left text-sm">
                    <thead>
                      <tr className="border-b text-brand-strong">
                        <th className="py-2 pr-3">Firm</th>
                        <th className="py-2 pr-3">Health</th>
                        <th className="py-2 pr-3">Last cycle</th>
                        <th className="py-2 pr-3">Awaiting approval</th>
                        <th className="py-2 pr-3">Note</th>
                        <th className="py-2" />
                      </tr>
                    </thead>
                    <tbody>
                      {FIRMS.map((f) => (
                        <tr key={f.name} className="border-b last:border-0">
                          <td className="py-3 pr-3">
                            <div className="font-medium text-gray-900">{f.name}</div>
                            <div className="text-xs text-gray-500">{f.site} · {f.state}</div>
                          </td>
                          <td className="py-3 pr-3"><HealthBadge health={f.health} /></td>
                          <td className="py-3 pr-3 text-gray-700">{f.lastCycle}</td>
                          <td className="py-3 pr-3 text-gray-700">{f.awaiting}</td>
                          <td className="py-3 pr-3 text-gray-600">{f.note}</td>
                          <td className="py-3">
                            <Button variant="outline" size="sm" onClick={() => setTab('health')}>Details</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </>
          )}

          {tab === 'onboard' && (
            <>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Onboard a firm</h2>
                <p className="mt-1 text-gray-600">
                  These settings become the firm&apos;s lawloop config. Today that&apos;s a file edited by hand; this form replaces it.
                </p>
              </div>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <Card>
                  <CardHeader><CardTitle>Firm</CardTitle></CardHeader>
                  <CardContent className="grid gap-4 sm:grid-cols-2">
                    <Field id="firm-name" label="Firm name, exactly as on the site" placeholder="Rivera & Cole, PLLC" />
                    <Field id="firm-aliases" label="Other names" placeholder="Rivera & Cole" hint="Comma-separated. Used to spot the firm in AI answers." />
                    <Field id="firm-site" label="Website" placeholder="https://riveracole.example/" />
                    <Field id="firm-phone" label="Phone (as on Google Business Profile)" placeholder="(512) 555-0142" />
                    <Field id="firm-city" label="City" placeholder="Austin" />
                    <div className="space-y-1.5">
                      <Label htmlFor="firm-state">State (sets the advertising rules)</Label>
                      <select id="firm-state" className="h-9 w-full rounded-md border bg-white px-3 text-sm">
                        <option>Texas</option>
                        <option>Kentucky</option>
                        <option>Ohio</option>
                        <option>Indiana</option>
                      </select>
                    </div>
                    <Field id="firm-areas" label="Practice areas" placeholder="DWI defense, criminal defense" />
                    <Field id="firm-pages" label="Pages to track" placeholder="/dwi-defense/, /criminal-defense/" hint="Leave empty to start from the sitemap." />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Approving attorneys</CardTitle>
                    <CardDescription>Only these people can approve changes on the firm&apos;s review screen.</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4 sm:grid-cols-2">
                    <Field id="atty-name" label="Attorney name" placeholder="Ana Rivera" />
                    <Field id="atty-email" label="Email" type="email" placeholder="ana@riveracole.example" />
                    <Field id="atty-bar" label="Bar profile URL" placeholder="https://bar.example/profile/12345" hint="Also used in sameAs and the reviewer byline." />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader><CardTitle>What to measure</CardTitle></CardHeader>
                  <CardContent className="grid gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="questions">Client questions to ask AI assistants</Label>
                      <textarea
                        id="questions"
                        rows={4}
                        className="w-full rounded-md border bg-white px-3 py-2 text-sm"
                        placeholder={'What happens after a first DWI arrest in Austin, Texas?\nHow long does an ALR hearing take in Travis County?'}
                      />
                    </div>
                    <Field id="competitors" label="Competitors to benchmark" placeholder="https://competitor-one.example/, https://competitor-two.example/" />
                    <fieldset className="space-y-2">
                      <legend className="text-sm font-medium">Features</legend>
                      {[
                        'Site-wide technical audit (weekly)',
                        'Competitor benchmark',
                        'Google Business Profile checks and replies',
                        'Lead and revenue attribution (needs CRM or call exports)',
                        'Spanish pages',
                      ].map((f, i) => (
                        <label key={f} className="flex items-center gap-2 text-sm text-gray-700">
                          <input type="checkbox" defaultChecked={i < 2} className="h-4 w-4 accent-[var(--bb-navy)]" />
                          {f}
                        </label>
                      ))}
                    </fieldset>
                  </CardContent>
                </Card>

                <div className="flex flex-wrap gap-3">
                  <Button type="submit">Save and provision cell</Button>
                  <Button type="button" variant="outline">Save draft</Button>
                  <span className="self-center text-sm text-gray-500">Mockup: nothing is saved.</span>
                </div>
              </form>
            </>
          )}

          {tab === 'health' && (
            <>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Cell health: Harbor Family Law</h2>
                <p className="mt-1 text-gray-600">harborfamilylaw.example · Kentucky · lawloop cell in its own AWS account</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <HealthBadge health="Degraded" />
                <span className="text-sm text-gray-600">Last full cycle 26 h ago. Cycles are due every 24 h.</span>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Actors</CardTitle>
                  <CardDescription>Each part of the loop, as its supervisor reports it.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="divide-y">
                    {ACTORS.map((a) => (
                      <li key={a.name} className="flex flex-wrap items-center justify-between gap-2 py-3">
                        <div>
                          <div className="font-mono text-sm text-gray-900">{a.name}</div>
                          <div className="text-sm text-gray-600">{a.detail}</div>
                        </div>
                        <HealthBadge health={a.status} />
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline">Restart strategist</Button>
                <Button variant="outline" asChild>
                  <a href="https://harborfamilylaw.review.barristerbooster.example/" className="hover:no-underline">
                    Open firm&apos;s review screen <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
