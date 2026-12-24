'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { PLANS } from '@/lib/plans'
import { cn } from '@/lib/utils'

type Billing = 'monthly' | 'annual'

const numberFormat = new Intl.NumberFormat('en-KE')

export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>('monthly')

  return (
    <div>
      <div className="flex justify-center lg:justify-end">
        <div
          role="group"
          aria-label="Billing period"
          className="clay-well flex items-center gap-1 rounded-full p-1"
        >
          {(
            [
              { id: 'monthly', label: 'Monthly' },
              { id: 'annual', label: 'Annual · save 20%' },
            ] as const
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={billing === option.id}
              onClick={() => setBilling(option.id)}
              className={cn(
                'cursor-pointer rounded-full px-4 py-2 text-[0.78rem] font-semibold transition-all duration-300',
                billing === option.id
                  ? 'clay-cta'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-3">
        {PLANS.map((plan, index) => {
          const price = billing === 'monthly' ? plan.monthly : plan.annual
          const card = (
            <article
              className={cn(
                'flex h-full flex-col p-6 sm:p-7',
                plan.highlighted ? 'clay-well rounded-[1.9rem]' : 'clay-soft rounded-[1.9rem]',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-[1.32rem] leading-none font-semibold tracking-[-0.025em]">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-[0.82rem] leading-snug text-muted-foreground">
                    {plan.tagline}
                  </p>
                </div>
                {plan.highlighted && (
                  <span className="clay-gold shrink-0 rounded-full px-2.5 py-1 text-[0.62rem] font-bold">
                    Most popular
                  </span>
                )}
              </div>

              <div className="mt-7 flex items-end gap-1.5">
                <span className="font-display text-[2.5rem] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                  {numberFormat.format(price)}
                </span>
                <span className="pb-1 text-[0.8rem] text-muted-foreground">
                  KSh / month
                </span>
              </div>
              <p className="mt-2 text-[0.72rem] text-muted-foreground">
                {billing === 'annual'
                  ? 'Billed yearly · two months free'
                  : 'Billed monthly · cancel anytime'}
              </p>

              <Link
                href="/early-access"
                className={cn(
                  'mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.86rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5',
                  plan.highlighted ? 'clay-cta' : 'clay-soft text-foreground',
                )}
              >
                {plan.ctaLabel}
                <ArrowUpRight className="size-4" />
              </Link>

              <ul className="mt-7 grid gap-2.5 border-t border-border pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-[1.1rem] shrink-0 place-items-center rounded-full bg-primary/15 text-brand-ink">
                      <Check className="size-2.5" />
                    </span>
                    <span className="text-[0.84rem] leading-snug text-foreground/85">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          )

          return (
            <Reveal key={plan.name} delay={index * 90} className="h-full">
              {plan.highlighted ? (
                <div className="h-full rounded-[2rem] bg-gradient-to-b from-primary via-primary/35 to-transparent p-[1.5px] shadow-[0_36px_70px_-42px_var(--clay-drop)]">
                  {card}
                </div>
              ) : (
                card
              )}
            </Reveal>
          )
        })}
      </div>

      <Reveal>
        <p className="mt-6 max-w-3xl text-[0.8rem] leading-relaxed text-muted-foreground">
          Prices in Kenyan shillings, paid by card or M-Pesa through Paystack. Advertising
          spend lives in a separate prepaid wallet — your subscription never pays for ads,
          and your ad balance never pays for your subscription. Domain registration and
          renewal are billed separately.
        </p>
      </Reveal>
    </div>
  )
}
