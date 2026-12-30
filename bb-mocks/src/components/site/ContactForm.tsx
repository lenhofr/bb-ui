"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CONTACT_EMAIL, PLACEHOLDER_CONTACT, REPLY_TIME } from "@/lib/site"

// The contact form posts to POST /contact on the same API as the free audit
// (infra/audit in the barrister-booster repo), which keeps each message and
// emails the team. Unset means the backend isn't live: the page shows only the
// email address.
const API = process.env.NEXT_PUBLIC_AUDIT_API?.replace(/\/+$/, "")

// The same limits as ContactForm in barrister-booster's packages/schemas/src/contact.ts.
const MAX = { name: 200, email: 320, firm: 200, website: 500, message: 5000 }

// The API's own rule (zod's email), so an address that passes here isn't refused
// there. Browsers are looser: they accept "you@firm".
const EMAIL = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string }

/** The fields a message can't go without, in the order they're shown. */
const REQUIRED = ["name", "email", "message"] as const
type Required = (typeof REQUIRED)[number]
type FieldErrors = Partial<Record<Required, string>>

const fieldClass = "mt-2 h-11 bg-white text-base text-gray-900"

function check(value: (key: string) => string): FieldErrors {
  const errors: FieldErrors = {}
  if (!value("name")) errors.name = "Enter your name."
  if (!EMAIL.test(value("email"))) errors.email = "Enter a full email address, like name@firm.com."
  if (!value("message")) errors.message = "Tell us what you'd like to talk about."
  return errors
}

function errorMessage(status: number): string {
  if (status === 400) return `Something in the form wasn't accepted. Please check it, or email ${CONTACT_EMAIL}.`
  if (status === 429) return `You've sent several messages in the last hour. Please try again later, or email ${CONTACT_EMAIL}.`
  return `Your message couldn't be sent right now. Please try again shortly, or email ${CONTACT_EMAIL}.`
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return <p id={id} className="mt-2 text-sm text-red-700">{message}</p>
}

/** The email address, and for as long as nobody reads it, a note that says so. */
function EmailLink({ className }: { className: string }) {
  return (
    <>
      <a href={`mailto:${CONTACT_EMAIL}`} className={`font-semibold underline ${className}`}>{CONTACT_EMAIL}</a>
      {PLACEHOLDER_CONTACT && " (placeholder address, not yet monitored)"}
    </>
  )
}

/** Everything under the contact section's introduction: the form, then what to do instead or next. */
export function ContactForm() {
  const [state, setState] = useState<State>({ kind: "idle" })
  const [errors, setErrors] = useState<FieldErrors>({})
  const thanks = useRef<HTMLHeadingElement>(null)

  // The form is gone once it's sent, and keyboard focus with it.
  useEffect(() => {
    if (state.kind === "sent") thanks.current?.focus()
  }, [state.kind])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state.kind === "sending") return
    const form = e.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? "").trim()
    const found = check(value)
    setErrors(found)
    const first = REQUIRED.find((key) => found[key])
    if (first) {
      setState({ kind: "idle" })
      form.querySelector<HTMLElement>(`#contact-${first}`)?.focus()
      return
    }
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

  if (!API) {
    return (
      <>
        <p className="text-lg">Email: <EmailLink className="text-white visited:text-white" /></p>
        <AuditInstead />
      </>
    )
  }

  if (state.kind === "sent") {
    return (
      <div className="rounded-xl bg-white p-6 text-gray-900 shadow-sm sm:p-8">
        <h3 ref={thanks} tabIndex={-1} className="scroll-mt-28 text-xl font-bold outline-none">
          Thanks. We&apos;ve got your message.
        </h3>
        <p className="mt-2 text-gray-700">We&apos;ll reply by email {REPLY_TIME}.</p>
        <p className="mt-6 text-gray-700">While you wait, see how one of your pages scores. It&apos;s free, and you don&apos;t need an account.</p>
        <Button asChild size="lg" className="mt-4 h-11 bg-brand text-white hover:bg-brand-strong">
          <Link href="/audit/" className="text-white visited:text-white hover:no-underline">Run a free audit</Link>
        </Button>
      </div>
    )
  }

  const sending = state.kind === "sending"
  /** What a required field needs to show its error, and to drop it once it's being fixed. */
  const field = (key: Required) => ({
    id: `contact-${key}`,
    name: key,
    required: true,
    maxLength: MAX[key],
    // Not disabled: that would take keyboard focus away.
    readOnly: sending,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    onChange: () => {
      if (errors[key]) setErrors({ ...errors, [key]: undefined })
    },
  })

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="rounded-xl bg-white p-5 text-gray-900 shadow-sm sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="contact-name" className="font-semibold">Your name</Label>
            <Input {...field("name")} autoComplete="name" className={fieldClass} />
            <FieldError id="contact-name-error" message={errors.name} />
          </div>
          <div>
            <Label htmlFor="contact-email" className="font-semibold">Email</Label>
            <Input {...field("email")} type="email" autoComplete="email" className={fieldClass} />
            <FieldError id="contact-email-error" message={errors.email} />
          </div>
          <div>
            <Label htmlFor="contact-firm" className="font-semibold">
              Firm <span className="font-normal text-gray-500">(optional)</span>
            </Label>
            <Input id="contact-firm" name="firm" maxLength={MAX.firm} autoComplete="organization" readOnly={sending} className={fieldClass} />
          </div>
          <div>
            <Label htmlFor="contact-website" className="font-semibold">
              Firm website <span className="font-normal text-gray-500">(optional)</span>
            </Label>
            <Input id="contact-website" name="website" inputMode="url" maxLength={MAX.website} autoComplete="url" placeholder="yourfirm.com" readOnly={sending} aria-describedby="contact-website-help" className={fieldClass} />
            <p id="contact-website-help" className="mt-2 text-sm text-gray-600">So we can look at your pages before we reply.</p>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="contact-message" className="font-semibold">What would you like to talk about?</Label>
            <textarea
              {...field("message")}
              aria-describedby={errors.message ? "contact-message-error contact-message-help" : "contact-message-help"}
              rows={5}
              className="border-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 mt-2 w-full rounded-md border bg-white px-3 py-2 text-base text-gray-900 shadow-xs outline-none focus-visible:ring-[3px]"
            />
            <FieldError id="contact-message-error" message={errors.message} />
            <p id="contact-message-help" className="mt-2 text-sm text-gray-600">Please don&apos;t include confidential details about a client or a case.</p>
          </div>
        </div>

        {/* A honeypot: hidden from people and screen readers, so only bots fill it in. */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor="contact-homepage">Leave this empty</label>
          <input id="contact-homepage" name="homepage" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <Button type="submit" size="lg" aria-disabled={sending} className="h-11 bg-brand text-white hover:bg-brand-strong aria-disabled:opacity-50">
            {sending ? "Sending…" : "Send message"}
          </Button>
          <p className="text-sm text-gray-600">
            We&apos;ll reply {REPLY_TIME}. Prefer email? <EmailLink className="text-brand visited:text-brand" />
          </p>
        </div>
        <p role="status" className="text-sm text-red-700 not-empty:mt-4">{state.kind === "error" && state.message}</p>
        <p className="mt-4 text-sm text-gray-600">We use what you send only to reply to you and follow up.</p>
      </form>
      <AuditInstead />
    </>
  )
}

function AuditInstead() {
  return (
    <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-lg">
        <span className="font-semibold">Not ready to talk?</span>{" "}
        <span className="text-brand-muted-soft">Get a free audit of one page. No account needed.</span>
      </p>
      <Button asChild size="lg" className="bg-white text-brand hover:bg-brand-muted-soft">
        <Link href="/audit/" className="text-brand visited:text-brand hover:no-underline">Run a free audit</Link>
      </Button>
    </div>
  )
}
