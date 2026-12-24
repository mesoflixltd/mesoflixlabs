'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, ChevronDown, Loader2 } from 'lucide-react'
import { Reveal } from '@/components/landing/reveal'

type Status = 'idle' | 'submitting' | 'done'

const ROLES = [
  'Trading mentor or educator',
  'Business coach or consultant',
  'Course or content creator',
  'Affiliate marketer',
  'Small business owner',
  'Something else',
]

const PERKS = ['Early-access pricing', 'First pick of templates', 'A direct line to the team']

export function EarlyAccess() {
  const [status, setStatus] = useState<Status>('idle')
  const [email, setEmail] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    const data = new FormData(form)
    const submittedEmail = String(data.get('email') ?? email)

    setStatus('submitting')
    setEmail(submittedEmail)

    // Early-access capture is visual-only until signup storage is connected.
    window.setTimeout(() => setStatus('done'), 500)
  }

  return (
    <section id="early-access" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="glass grain relative overflow-hidden rounded-[2.2rem] p-6 sm:p-10 lg:p-12">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[75%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,233,198,0.28),transparent)] blur-2xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <span className="clay-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] text-foreground/85">
                  <span className="pulse-dot size-1.5 rounded-full bg-mint" />
                  Phase 0 · limited founding seats
                </span>

                <h2 className="font-display mt-5 text-[2.1rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-[2.9rem]">
                  Get in before the <span className="text-aurora">doors open.</span>
                </h2>

                <p className="mt-4 max-w-md text-[0.94rem] leading-relaxed text-muted-foreground text-pretty">
                  We are onboarding a first group of entrepreneurs. Tell us where to
                  reach you and we&apos;ll send an invite the moment your workspace is
                  ready.
                </p>

                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                  {PERKS.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-1.5 text-[0.78rem] text-foreground/75"
                    >
                      <span className="grid size-4 place-items-center rounded-full bg-mint/15 text-mint">
                        <Check className="size-2.5" />
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-mid relative rounded-[1.7rem] p-5 sm:p-6">
                {status === 'done' ? (
                  <div className="flex flex-col items-start gap-4 py-2" role="status">
                    <span className="clay-mint grid size-12 place-items-center rounded-2xl">
                      <Check className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.025em]">
                        You&apos;re on the list.
                      </h3>
                      <p className="mt-2 text-[0.87rem] leading-relaxed text-muted-foreground">
                        We&apos;ll write to{' '}
                        <span className="text-foreground">{email}</span> when your
                        workspace is ready.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle')
                        setEmail('')
                      }}
                      className="text-[0.8rem] font-medium text-mint transition-colors hover:text-mint-soft focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none"
                    >
                      Use a different email
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid gap-3">
                    <div className="grid gap-1.5">
                      <label
                        htmlFor="early-access-email"
                        className="text-[0.72rem] font-medium text-muted-foreground"
                      >
                        Work email
                      </label>
                      <input
                        id="early-access-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        placeholder="you@business.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="w-full rounded-2xl border border-white/10 bg-[#0a1218] px-4 py-3 text-[0.92rem] text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-mint/45 focus:ring-2 focus:ring-mint/25 focus:outline-none"
                      />
                    </div>

                    <div className="grid gap-1.5">
                      <label
                        htmlFor="early-access-role"
                        className="text-[0.72rem] font-medium text-muted-foreground"
                      >
                        What best describes you?
                      </label>
                      <div className="relative">
                        <select
                          id="early-access-role"
                          name="role"
                          defaultValue=""
                          className="w-full appearance-none rounded-2xl border border-white/10 bg-[#0a1218] px-4 py-3 pr-10 text-[0.92rem] text-foreground transition-colors focus:border-mint/45 focus:ring-2 focus:ring-mint/25 focus:outline-none"
                        >
                          <option value="" disabled>
                            Choose one
                          </option>
                          {ROLES.map((role) => (
                            <option key={role} value={role}>
                              {role}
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
                      className="clay-mint mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.9rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-wait disabled:opacity-80"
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
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
