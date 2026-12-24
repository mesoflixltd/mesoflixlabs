import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { ClayIcon } from '@/components/site/clay-icon'
import { CtaBand } from '@/components/site/cta-band'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CONTAINER, SITE } from '@/lib/site'
import { btnPrimary, btnSecondary } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'About',
  description:
    'MesoflixLabs is building the back office for digital entrepreneurs — a website studio, an SEO engine and an ad desk on one subscription, built in Nairobi.',
}

const PRINCIPLES = [
  {
    icon: 'palette',
    title: 'Structured, not chaotic',
    body: 'Websites are edited as structured sections, so a founder can change their mind without breaking their layout.',
  },
  {
    icon: 'shield',
    title: 'Isolation by default',
    body: 'Every website, audit, campaign and wallet belongs to an organization, and authorization is enforced on the server.',
  },
  {
    icon: 'mobile',
    title: 'Mobile-first, everywhere',
    body: 'The dashboard, the editor and every template are designed for the phone in your hand first.',
  },
  {
    icon: 'rocket',
    title: 'Automate the repetitive',
    body: 'Crawls, audits, banner renders and reports run as durable jobs so you can focus on decisions.',
  },
  {
    icon: 'wallet',
    title: 'Affordable infrastructure',
    body: 'Shared multi-tenant rendering keeps costs down, so a proper online presence stays within reach.',
  },
  {
    icon: 'settings',
    title: 'Replaceable pieces',
    body: 'Payments, search data and ad networks sit behind adapters. We can change providers without disrupting your business.',
  },
]

const AUDIENCES = [
  { name: 'Trading mentors & educators', note: 'Courses, a daily desk rhythm and compliant results — with optional partner links.' },
  { name: 'Business coaches & consultants', note: 'A calm, credible site with one obvious path to a discovery call.' },
  { name: 'Online course creators', note: 'Curriculum pages, outcomes and a clean enrolment flow.' },
  { name: 'Content creators', note: 'A portfolio that turns attention into booked work.' },
  { name: 'Affiliate marketers', note: 'Transparent review pages, comparisons and disclosure built in.' },
  { name: 'Small businesses', note: 'An address, a menu of services and a way to be found.' },
]

const ROADMAP = [
  {
    phase: 'Now',
    status: 'In progress',
    title: 'Product launch preparation',
    items: ['Public site and brand identity', 'Template previews and pricing', 'Early-access onboarding', 'Validation with mentors and entrepreneurs'],
  },
  {
    phase: 'Next',
    status: 'Next',
    title: 'Core platform foundation',
    items: ['Accounts, organizations and roles', 'Subscription architecture with Paystack', 'Administration dashboard', 'Usage quotas'],
  },
  {
    phase: 'Then',
    status: 'Planned',
    title: 'Studio',
    items: ['Template registry and rendering engine', 'Structured editor and publishing', 'Media library', 'Custom domain onboarding'],
  },
  {
    phase: 'Then',
    status: 'Planned',
    title: 'SEO and Ads',
    items: ['Technical audits and Search Console', 'AI drafts with approval flow', 'Ad wallet with immutable ledger', 'Campaign wizard, banner studio and compliance'],
  },
  {
    phase: 'Later',
    status: 'Later',
    title: 'Industry extensions',
    items: ['Optional partner integrations', 'Industry-specific templates', 'Additional ad networks', 'Deeper automation'],
  },
]

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About MesoflixLabs"
        title={
          <>
            We&apos;re building the back office for{' '}
            <span className="text-ember">digital entrepreneurs.</span>
          </>
        }
        description="A website studio, an SEO engine and an ad desk on one subscription — so a founder can build a professional online presence, get found and win customers without stitching together agencies and tools."
        actions={
          <>
            <Link href="/early-access" className={btnPrimary}>
              Join early access
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/contact" className={btnSecondary}>
              Talk to the team
            </Link>
          </>
        }
      />

      <section className="relative py-8 sm:py-12">
        <div className={CONTAINER}>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <Reveal>
              <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                Why MesoflixLabs
              </p>
              <h2 className="font-display mt-3.5 text-[2rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.7rem]">
                Three services, three invoices, one fragile business.
              </h2>
              <div className="mt-5 grid gap-3.5 text-[0.96rem] leading-relaxed text-muted-foreground text-pretty">
                <p>
                  Ask most entrepreneurs how their online presence is put together and you
                  will hear the same story: a template someone set up once, an SEO plugin
                  nobody reads, ads run from a separate account, and a freelancer who
                  disappears when a contact form breaks.
                </p>
                <p>
                  MesoflixLabs replaces that chain with one platform. Studio builds and
                  publishes the site. SEO finds what is holding it back and tracks what is
                  working. Ads turns the traffic into customers — with a ledger you can
                  actually audit. Each engine makes the next one more useful.
                </p>
                <p>
                  We are starting in {SITE.location}, building for entrepreneurs everywhere
                  who want agency-grade infrastructure at a price a small business can
                  carry.
                </p>
              </div>
            </Reveal>

            <Reveal delay={110}>
              <figure className="clay rounded-[2.5rem] p-2">
                <div className="relative overflow-hidden rounded-[2rem]">
                  <Image
                    src="/images/workspace.png"
                    alt="A sunlit desk by a window with an open laptop, notebook, coffee cup and a small plant"
                    width={1152}
                    height={864}
                    sizes="(min-width: 1024px) 520px, 100vw"
                    className="h-auto w-full"
                  />
                  <figcaption className="clay-chip absolute bottom-4 left-4 rounded-full px-3.5 py-2 text-[0.74rem] font-semibold text-foreground">
                    Built in Nairobi, Kenya
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-14 sm:py-20">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="What we believe"
            tone="teal"
            title="Principles that shape every release."
            description="These are not wall posters. They are the constraints we use when deciding what to build next and what to leave out."
          />

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 70}>
                <article className="clay-soft flex h-full flex-col gap-4 rounded-[1.85rem] p-6">
                  <ClayIcon name={principle.icon} />
                  <h3 className="font-display text-[1.2rem] leading-tight font-semibold tracking-[-0.025em]">
                    {principle.title}
                  </h3>
                  <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                    {principle.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="clay relative overflow-hidden rounded-[2.4rem] p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12">
              <div>
                <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                  Core positioning
                </p>
                <p className="font-display mt-4 text-[2rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-[2.6rem]">
                  Build. Rank. Promote.{' '}
                  <span className="text-ember">Grow your digital business.</span>
                </p>
              </div>
              <p className="text-[0.96rem] leading-relaxed text-muted-foreground text-pretty">
                A unified digital business infrastructure platform: build a professional
                online presence, improve organic visibility and acquire customers through
                advertising — without managing multiple disconnected services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Who it is for"
            title="Built for the people who sell expertise."
            description="Industry-specific features are optional modules, never dependencies. A trading mentor and a coffee roaster use the same calm core."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((audience, index) => (
              <Reveal key={audience.name} delay={index * 60} className="h-full">
                <article className="clay-soft flex h-full flex-col rounded-[1.75rem] p-5">
                  <span className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-[1.1rem] shrink-0 place-items-center rounded-full bg-primary/15 text-brand-ink">
                      <Check className="size-2.5" />
                    </span>
                    <span className="text-[0.96rem] font-semibold">{audience.name}</span>
                  </span>
                  <p className="mt-2 pl-7 text-[0.85rem] leading-relaxed text-muted-foreground">
                    {audience.note}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Roadmap"
            tone="teal"
            title="Where we are and what comes next."
            description="We ship in phases and open each module when it is genuinely usable. Early-access members see each one as it arrives."
          />

          <ol className="mt-9 grid gap-4">
            {ROADMAP.map((stage, index) => (
              <Reveal key={stage.title} as="li" delay={index * 70}>
                <article className="clay flex flex-col gap-5 rounded-[1.95rem] p-6 sm:flex-row sm:items-start sm:gap-8">
                  <div className="flex shrink-0 items-center gap-3 sm:w-40 sm:flex-col sm:items-start">
                    <span className="clay-cta rounded-full px-3 py-1.5 text-[0.7rem] font-bold">
                      {stage.phase}
                    </span>
                    <span className="text-[0.74rem] font-medium text-muted-foreground">
                      {stage.status}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.025em]">
                      {stage.title}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {stage.items.map((item) => (
                        <li
                          key={item}
                          className="clay-chip rounded-full px-3 py-1.5 text-[0.78rem] text-foreground/85"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Get in early. <span className="text-ember">Shape what we build.</span>
          </>
        }
        body="Founding members talk to the team directly. Tell us which module matters most to your business and we will make sure you are ready for it."
      />
    </PageShell>
  )
}
