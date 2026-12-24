'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, ChevronDown, Loader2 } from 'lucide-react'

type Status = 'idle' | 'submitting' | 'done'

const TOPICS = [
  'General question',
  'Studio and websites',
  'SEO workspace',
  'Ads and the wallet',
  'Billing and payments',
  'Partnerships and press',
]

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    const data = new FormData(form)
    setName(String(data.get('name') ?? name))
    setEmail(String(data.get('email') ?? email))
    setTopic(String(data.get('topic') ?? topic))
    setStatus('submitting')

    // Message delivery is interface-only until an inbox backend is connected.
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
            Thanks, {name.split(' ')[0] || 'friend'}.
          </h3>
          <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
            Your note about <span className="text-foreground">&ldquo;{topic}&rdquo;</span>{' '}
            is queued. We reply to <span className="text-foreground">{email}</span> within
            one business day.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus('idle')
            setName('')
            setEmail('')
            setTopic('')
          }}
          className="cursor-pointer text-[0.8rem] font-semibold text-brand-ink transition-colors hover:text-foreground"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor="contact-name" className="text-[0.72rem] font-semibold text-muted-foreground">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Amina Wanjiru"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="clay-field w-full rounded-2xl px-4 py-3 text-[0.92rem]"
          />
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="contact-email" className="text-[0.72rem] font-semibold text-muted-foreground">
            Email address
          </label>
          <input
            id="contact-email"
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
      </div>

      <div className="grid gap-1.5">
        <label htmlFor="contact-topic" className="text-[0.72rem] font-semibold text-muted-foreground">
          What is this about?
        </label>
        <div className="relative">
          <select
            id="contact-topic"
            name="topic"
            required
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            className="clay-field w-full appearance-none rounded-2xl px-4 py-3 pr-10 text-[0.92rem]"
          >
            <option value="" disabled>
              Choose a topic
            </option>
            {TOPICS.map((option) => (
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

      <div className="grid gap-1.5">
        <label htmlFor="contact-message" className="text-[0.72rem] font-semibold text-muted-foreground">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          placeholder="Tell us what you are building and where you are stuck."
          className="clay-field w-full resize-y rounded-2xl px-4 py-3 text-[0.92rem]"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="clay-cta mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.9rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-80"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending
          </>
        ) : (
          <>
            Send message
            <ArrowUpRight className="size-4" />
          </>
        )}
      </button>
    </form>
  )
}
