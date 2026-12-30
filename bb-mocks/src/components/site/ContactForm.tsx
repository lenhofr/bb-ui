"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CONTACT_EMAIL } from "@/lib/site"

// The contact form posts to POST /contact on the same API as the free audit
// (infra/audit in the barrister-booster repo), which keeps each message and
// emails the team. Unset means the backend isn't live: the page shows only the
// email address.
const API = process.env.NEXT_PUBLIC_AUDIT_API?.replace(/\/+$/, "")

// The same limits as ContactForm in barrister-booster's packages/schemas/src/contact.ts.
const MAX = { name: 200, email: 320, firm: 200, website: 500, message: 5000 }

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string }

const fieldClass = "h-11 bg-white text-base text-gray-900"

function errorMessage(status: number): string {
  if (status === 400) return "Please check the fields: your name, a valid email address and a message are required."
  if (status === 429) return `You've sent several messages in the last hour. Please try again later, or email ${CONTACT_EMAIL}.`
  return `Your message couldn't be sent right now. Please try again shortly, or email ${CONTACT_EMAIL}.`
}

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" })
  if (!API) return null

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const value = (key: string) => String(data.get(key) ?? "").trim()
    // Optional fields are left out when empty: the API refuses empty strings.
    const body: Record<string, string> = { name: value("name"), email: value("email"), message: value("message") }
    for (const key of ["firm", "website", "homepage"]) {
      if (value(key)) body[key] = value(key)
    }
    setState({ kind: "sending" })
    try {
      const res = await fetch(`${API}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      setState(res.ok ? { kind: "sent" } : { kind: "error", message: errorMessage(res.status) })
    } catch {
      // fetch rejects only when it got no answer at all.
      setState({ kind: "error", message: `We couldn't reach our server. Check your connection and try again, or email ${CONTACT_EMAIL}.` })
    }
  }

  if (state.kind === "sent") {
    return (
      <div className="rounded-xl bg-white p-6 text-gray-900 shadow-sm sm:p-8" role="status">
        <h3 className="text-xl font-bold">Thanks. We&apos;ve got your message.</h3>
        <p className="mt-2 text-gray-700">We&apos;ll reply to the email address you gave us.</p>
      </div>
    )
  }

  const sending = state.kind === "sending"
  return (
    <form onSubmit={onSubmit} className="rounded-xl bg-white p-5 text-gray-900 shadow-sm sm:p-8" aria-describedby="contact-status">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="contact-name" className="font-semibold">Your name</Label>
          <Input id="contact-name" name="name" required maxLength={MAX.name} autoComplete="name" disabled={sending} className={`mt-2 ${fieldClass}`} />
        </div>
        <div>
          <Label htmlFor="contact-email" className="font-semibold">Email</Label>
          <Input id="contact-email" name="email" type="email" required maxLength={MAX.email} autoComplete="email" disabled={sending} className={`mt-2 ${fieldClass}`} />
        </div>
        <div>
          <Label htmlFor="contact-firm" className="font-semibold">
            Firm <span className="font-normal text-gray-500">(optional)</span>
          </Label>
          <Input id="contact-firm" name="firm" maxLength={MAX.firm} autoComplete="organization" disabled={sending} className={`mt-2 ${fieldClass}`} />
        </div>
        <div>
          <Label htmlFor="contact-website" className="font-semibold">
            Firm website <span className="font-normal text-gray-500">(optional)</span>
          </Label>
          <Input id="contact-website" name="website" inputMode="url" maxLength={MAX.website} autoComplete="url" placeholder="yourfirm.com" disabled={sending} className={`mt-2 ${fieldClass}`} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="contact-message" className="font-semibold">What would you like to talk about?</Label>
          <textarea
            id="contact-message"
            name="message"
            required
            maxLength={MAX.message}
            rows={5}
            disabled={sending}
            className="border-input focus-visible:border-ring focus-visible:ring-ring/50 mt-2 w-full rounded-md border bg-white px-3 py-2 text-base text-gray-900 shadow-xs outline-none focus-visible:ring-[3px] disabled:opacity-50"
          />
          <p className="mt-2 text-sm text-gray-600">Please don&apos;t include confidential details about a client or a case.</p>
        </div>
      </div>

      {/* A honeypot: hidden from people and screen readers, so only bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="contact-homepage">Leave this empty</label>
        <input id="contact-homepage" name="homepage" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={sending} className="h-11 bg-brand text-white hover:bg-brand-strong">
          {sending ? "Sending…" : "Send message"}
        </Button>
        <p id="contact-status" className="text-sm text-gray-600" role="status">
          {state.kind === "error" && <span className="text-red-700">{state.message}</span>}
        </p>
      </div>
    </form>
  )
}
