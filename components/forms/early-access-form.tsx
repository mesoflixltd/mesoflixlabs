'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, ChevronDown, Loader2 } from 'lucide-react'

type Status = 'idle' | 'submitting' | 'done'

const ROLES = [
  'Trading mentor or educator',
  'Business coach or consultant',
  'Course or content creator',
  'Affiliate marketer',
  'Small business owner',
  'Something else',
]

export function EarlyAccessForm({ idPrefix = 'early-access' }: { idPrefix?: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    const data = new FormData(form)
    setEmail(String(data.get('email') ?? email))
    setRole(String(data.get('role') ?? role))
    setStatus('submitting')

    // Signups are interface-only until a storage backend is connected.
    window.setTimeout(() => setStatus('done'), 550)
  }

  if (status === 'done') {
    return (
      <div className="flex flex-col items-start gap-4 py-2" role="status">
        <span className="clay-cta grid size-12 place-items-center rounded-2xl">
          <Check className="size-5" />
        </span>
        <div>
          <h3 className="font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.025em]">
            You&apos;re on the list.
          </h3>
          <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
            We&apos;ll write to <span className="text-foreground">{email}</span> when your
            workspace is ready{role ? ` with tailoring for ${role.toLowerCase()}` : ''}.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus('idle')
            setEmail('')
            setRole('')
          }}
          className="cursor-pointer text-[0.8rem] font-semibold text-brand-ink transition-colors hover:text-foreground"
        >
          Use a different email
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3">
      <div className="grid gap-1.5">
        <label
          htmlFor={`${idPrefix}-email`}
          className="text-[0.72rem] font-semibold text-muted-foreground"
        >
          Work email
        </label>
        <input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@business.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="clay-field w-full rounded-2xl px-4 py-3 text-[0.92rem]"
        />
      </div>

      <div className="grid gap-1.5">
        <label
          htmlFor={`${idPrefix}-role`}
          className="text-[0.72rem] font-semibold text-muted-foreground"
        >
          What best describes you?
        </label>
        <div className="relative">
          <select
            id={`${idPrefix}-role`}
            name="role"
            required
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className="clay-field w-full appearance-none rounded-2xl px-4 py-3 pr-10 text-[0.92rem]"
          >
            <option value="" disabled>
              Choose one
            </option>
            {ROLES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="clay-cta mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.9rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-80"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending
          </>
        ) : (
          <>
            Request early access
            <ArrowUpRight className="size-4" />
          </>
        )}
      </button>

      <p className="text-[0.7rem] leading-relaxed text-muted-foreground">
        Early-access invites only. Unsubscribe in one click.
      </p>
    </form>
  )
}
