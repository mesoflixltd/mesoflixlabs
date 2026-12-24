import type { Metadata } from 'next'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { EarlyAccessForm } from '@/components/forms/early-access-form'
import { ClayIcon } from '@/components/site/clay-icon'
import { FaqList } from '@/components/site/faq-list'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { FAQ_GROUPS } from '@/lib/faqs'
import { CONTAINER, SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Early access',
  description:
    'Join the MesoflixLabs early-access list. Founding members get early-access pricing, first pick of templates and a guided setup of their first website, audit and campaign.',
}

const PERKS = [
  'Early-access pricing locked for your first year',
  'First pick of Studio templates before public launch',
  'A direct line to the founding team',
  'Guided setup of your first site, audit and campaign',
]

const STEPS = [
  { title: 'Tell us about you', body: 'Your email and what kind of business you run — that is all we need.' },
  { title: 'We send your invite', body: 'Invites go out in small batches so every workspace gets a proper onboarding.' },
  { title: 'Guided first launch', body: 'Pick a template, publish a page and run your first audit with us beside you.' },
]

const DAY_ONE = [
  {
    icon: 'picture',
    title: 'Studio',
    body: 'A published website on a MesoflixLabs subdomain, shaped from a studio-grade template and ready to share.',
  },
  {
    icon: 'zoom',
    title: 'SEO',
    body: 'Your first technical audit, a prioritised list of fixes and keyword tracking switched on.',
  },
  {
    icon: 'megaphone',
    title: 'Ads',
    body: 'A campaign brief, rendered banners in all three sizes and a fee breakdown before any spend.',
  },
]

export default function EarlyAccessPage() {
  return (
    <PageShell>
      <section className="relative overflow-x-clip pt-28 pb-10 sm:pt-36 sm:pb-14">
        <div className={CONTAINER}>
          <div className="grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div className="lg:pt-4">
              <p className="clay-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.74rem] text-foreground/85">
                <span className="pulse-dot size-1.5 rounded-full bg-primary" />
                Founding seats · limited batches
              </p>

              <h1 className="rise font-display mt-6 text-[2.7rem] leading-[0.94] font-semibold tracking-[-0.045em] text-balance sm:text-[3.5rem]">
                Get in before the <span className="text-ember">doors open.</span>
              </h1>

              <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted-foreground text-pretty sm:text-[1.05rem]">
                We are onboarding a first group of entrepreneurs to MesoflixLabs. Tell us
                where to reach you and we will send an invite the moment your workspace is
                ready.
              </p>

              <ul className="mt-7 grid gap-3">
                {PERKS.map((perk) => (
                  <li key={perk} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-[1.2rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                      <Check className="size-3" />
                    </span>
                    <span className="text-[0.92rem] leading-relaxed text-foreground/85">
                      {perk}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                {STEPS.map((step, index) => (
                  <div key={step.title}>
                    <div className="flex items-center gap-2">
                      <span className="clay-chip grid size-7 place-items-center rounded-lg text-[0.66rem] font-bold text-brand-ink">
                        {index + 1}
                      </span>
                      <span className="h-px flex-1 bg-border" aria-hidden />
                    </div>
                    <h2 className="font-display mt-3 text-[0.98rem] leading-snug font-semibold tracking-[-0.015em]">
                      {step.title}
                    </h2>
                    <p className="mt-1 text-[0.8rem] leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Reveal className="clay rounded-[2.4rem] p-2">
              <div className="clay-soft relative overflow-hidden rounded-[2rem] p-5 sm:p-7">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[80%] -translate-x-1/2 rounded-full blur-3xl"
                  style={{
                    background:
                      'radial-gradient(closest-side, color-mix(in oklab, var(--primary) 28%, transparent), transparent)',
                  }}
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.025em]">
                      Request your invite
                    </h2>
                    <span className="clay-chip rounded-full px-2.5 py-1 text-[0.62rem] font-semibold text-foreground/80">
                      Takes 20 seconds
                    </span>
                  </div>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-muted-foreground">
                    No payment details, no sales call. Just a note when your workspace is
                    ready.
                  </p>
                  <div className="mt-6">
                    <EarlyAccessForm idPrefix="early-access-page" />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <SectionHeading
            align="center"
            eyebrow="What you get on day one"
            title="A real presence, not a waiting list."
            description="Founding members launch with all three engines switched on, even if we start with one page and one campaign."
          />

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {DAY_ONE.map((item, index) => (
              <Reveal key={item.title} delay={index * 90} className="h-full">
                <article className="clay flex h-full flex-col gap-4 rounded-[1.9rem] p-6">
                  <ClayIcon name={item.icon} />
                  <h3 className="font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.025em]">
                    {item.title}
                  </h3>
                  <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_0.85fr] lg:gap-12">
            <div>
              <SectionHeading
                eyebrow="Before you join"
                tone="teal"
                title="The short answers."
                description="What MesoflixLabs is, who it serves and when you can start."
              />
              <div className="mt-7">
                <FaqList items={FAQ_GROUPS[0].items.slice(0, 4)} />
              </div>
              <p className="mt-5 text-[0.85rem] text-muted-foreground">
                Something else on your mind?{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-semibold text-brand-ink transition-colors hover:text-foreground"
                >
                  {SITE.email}
                </a>
              </p>
            </div>

            <Reveal className="clay mx-auto w-full max-w-sm rounded-[2.3rem] p-2">
              <div className="clay-art overflow-hidden rounded-[1.9rem]">
                <Image
                  src="/images/rocket-3d.png"
                  alt="Clay rocket lifting off, illustration for getting started early"
                  width={864}
                  height={1152}
                  sizes="(min-width: 1024px) 360px, 80vw"
                  className="h-auto w-full"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
