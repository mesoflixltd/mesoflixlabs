import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Globe,
  Lock,
  ShieldCheck,
} from 'lucide-react'
import { ClayIcon } from '@/components/site/clay-icon'
import { CtaBand } from '@/components/site/cta-band'
import { FaqList } from '@/components/site/faq-list'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { TemplateCard } from '@/components/templates/template-card'
import { StudioEditorMock } from '@/components/visuals/engine-mocks'
import { CONTAINER } from '@/lib/site'
import { TEMPLATES } from '@/lib/templates'
import { btnPrimary, btnSecondary } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'Studio',
  description:
    'MesoflixLabs Studio: pick a studio-grade template, edit section by section, connect your own domain and publish a fast, search-ready website without code.',
}

const FEATURES = [
  {
    icon: 'picture',
    title: 'Template marketplace',
    body: 'Browse by industry and preview every template live before you choose one.',
  },
  {
    icon: 'rocket',
    title: 'Creation wizard',
    body: 'A short guided setup turns your name, style and pages into a first draft.',
  },
  {
    icon: 'pencil',
    title: 'Structured editor',
    body: 'Edit text, images, colours and sections — no canvas to break, no code to touch.',
  },
  {
    icon: 'tick',
    title: 'Publishing control',
    body: 'Publish, unpublish and restore any earlier version from your publishing history.',
  },
  {
    icon: 'mappin',
    title: 'Custom domains',
    body: 'Connect a domain you own with guided DNS records, verification and automatic SSL.',
  },
  {
    icon: 'computer',
    title: 'Platform subdomain',
    body: 'Go live instantly on yourname.mesoflixlabs.com and add a domain whenever you like.',
  },
  {
    icon: 'folder',
    title: 'Media library',
    body: 'Keep logos, photos and brand assets in one place and reuse them across pages.',
  },
  {
    icon: 'chart',
    title: 'Website analytics',
    body: 'See visits, top pages and where enquiries come from without another tool.',
  },
]

const EDITOR_SKILLS = [
  'Edit text and images',
  'Change colours and typography',
  'Add, remove and reorder sections',
  'Manage navigation',
  'Add testimonials',
  'Add service and product sections',
  'Add social media links',
  'Configure calls to action',
  'Manage page metadata',
  'Preview mobile and desktop',
  'Publish or restore a version',
]

const RENDER_STEPS = [
  { title: 'Resolve the hostname', body: 'Read the address a visitor typed.' },
  { title: 'Identify the website', body: 'Find the tenant website for that address.' },
  { title: 'Load the published configuration', body: 'Fetch the last published version, never a draft.' },
  { title: 'Match the template version', body: 'Render with the exact template version it was built on.' },
  { title: 'Return SEO-friendly HTML', body: 'Server-rendered, crawlable, cached at the edge.' },
]

const DNS_ROWS = [
  { type: 'CNAME', host: '@', value: 'edge.mesoflixlabs.com' },
  { type: 'TXT', host: '_mesoflix', value: 'verify=aurora-7f3a' },
]

const DOMAIN_CHECKS = [
  { label: 'Domain added', done: true },
  { label: 'Ownership verified', done: true },
  { label: 'Routing verified', done: true },
  { label: 'SSL certificate active', done: true },
]

const LAPSE_STEPS = [
  {
    title: 'Grace period',
    body: 'Your site stays online for a configurable window after a missed payment.',
  },
  {
    title: 'Reminder',
    body: 'We email you before anything changes on your address.',
  },
  {
    title: 'Paused page',
    body: 'If payment is still not confirmed, a calm, professional paused page takes its place.',
  },
  {
    title: 'Restore',
    body: 'Confirm payment and publishing resumes exactly where you left it. Nothing is deleted.',
  },
]

const STUDIO_FAQS = [
  {
    q: 'How does the website editor work?',
    a: 'Editing is section-based, not a blank canvas. You add, remove and reorder structured sections, edit your text and images, adjust colours and typography, manage navigation, testimonials, service lists, calls to action and page metadata, then preview mobile and desktop before publishing.',
  },
  {
    q: 'How do custom domains get connected?',
    a: 'You add your domain and we show the exact DNS records to set at your registrar. We verify ownership and routing, provision SSL and monitor status. A domain is never marked active until ownership and routing are verified.',
  },
  {
    q: 'Are published sites crawlable by search engines?',
    a: 'Yes. Pages are rendered on the server with unique metadata, canonical URLs, XML sitemaps, structured data and proper HTTP status codes. Essential content never depends on client-side JavaScript alone.',
  },
  {
    q: 'What happens if my subscription lapses?',
    a: 'You enter a grace period and we notify you. If payment is still not confirmed, publishing is suspended and your address shows a professional paused page. Your sites, media and published versions are preserved and come back as soon as payment is confirmed.',
  },
]

export default function StudioPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="MesoflixLabs Studio"
        title={
          <>
            Your website, <span className="text-ember">without the agency.</span>
          </>
        }
        description="Pick a studio-grade template, shape every section in plain language, and publish a fast, search-ready site on your own domain. No code, no plugins, no waiting on the web guy."
        actions={
          <>
            <Link href="/early-access" className={btnPrimary}>
              Claim early access
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/templates" className={btnSecondary}>
              Browse templates
            </Link>
          </>
        }
        art={{
          src: '/images/studio-3d.png',
          alt: 'Clay illustration of a website layout being edited with a pencil and colour swatches',
          width: 1344,
          height: 756,
        }}
      />

      <section className="relative py-10 sm:py-14">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Everything included"
            tone="teal"
            title="Everything you need to go live."
            description="Studio is the full website lifecycle in one place — choose, shape, publish, measure and improve."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 60} className="h-full">
                <article className="clay-soft flex h-full flex-col gap-3.5 rounded-[1.7rem] p-5">
                  <ClayIcon
                    name={feature.icon}
                    className="size-11 rounded-[1rem]"
                    iconClassName="size-6"
                  />
                  <h3 className="font-display text-[1.08rem] leading-tight font-semibold tracking-[-0.02em]">
                    {feature.title}
                  </h3>
                  <p className="text-[0.84rem] leading-relaxed text-muted-foreground">
                    {feature.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
            <Reveal>
              <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                Inside the editor
              </p>
              <h2 className="font-display mt-3.5 text-[2rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.7rem]">
                Structured editing, not a blank canvas.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-muted-foreground text-pretty">
                Studio deliberately edits sections instead of free-form pixels. That is why
                your site keeps looking designed after you change the words, swap a photo or
                reorder a block.
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {EDITOR_SKILLS.map((skill) => (
                  <li key={skill} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-[1.1rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                      <Check className="size-2.5" />
                    </span>
                    <span className="text-[0.86rem] leading-snug text-foreground/85">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={110}>
              <StudioEditorMock />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="clay relative overflow-hidden rounded-[2.3rem] p-6 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
              <div>
                <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-teal-ink uppercase">
                  One rendering engine
                </p>
                <h2 className="font-display mt-3.5 text-[2rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.5rem]">
                  How your website gets delivered.
                </h2>
                <p className="mt-4 max-w-md text-[0.94rem] leading-relaxed text-muted-foreground text-pretty">
                  Every MesoflixLabs website is a configuration served by one shared
                  rendering engine — not a separate deployment to patch and babysit. A
                  request resolves the host, finds the site, loads its published version and
                  renders the right template.
                </p>
                <p className="clay-chip mt-6 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[0.78rem] text-foreground/85">
                  <ShieldCheck className="size-4 text-teal-ink" />
                  Server-rendered for crawlers and fast for visitors
                </p>
              </div>

              <ol className="grid content-center gap-2.5">
                {RENDER_STEPS.map((step, index) => (
                  <li
                    key={step.title}
                    className="clay-soft flex items-start gap-3.5 rounded-2xl px-4 py-3.5"
                  >
                    <span className="clay-cta grid size-8 shrink-0 place-items-center rounded-xl text-[0.7rem] font-bold">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block text-[0.9rem] font-semibold">{step.title}</span>
                      <span className="mt-0.5 block text-[0.8rem] text-muted-foreground">
                        {step.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <Reveal>
              <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                Domains
              </p>
              <h2 className="font-display mt-3.5 text-[2rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.7rem]">
                A proper address, minus the DNS panic.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-muted-foreground text-pretty">
                Launch on a MesoflixLabs subdomain today and connect a domain you own when
                you are ready. We handle verification, SSL and status monitoring — and we
                show you every record to add.
              </p>

              <ul className="mt-6 grid gap-3">
                {[
                  'Guided DNS instructions written for non-technical founders',
                  'Ownership and routing verified before a domain goes live',
                  'SSL provisioned automatically once routing is confirmed',
                  'Domain status monitored, with clear removal and transfer steps',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-[1.1rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                      <Check className="size-2.5" />
                    </span>
                    <span className="text-[0.88rem] leading-relaxed text-foreground/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={110} className="clay rounded-[2.2rem] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[0.76rem] text-muted-foreground">
                  <Globe className="size-4 text-brand-ink" />
                  Domain
                </span>
                <span className="flex items-center gap-1.5 rounded-full bg-teal/18 px-2.5 py-1 text-[0.66rem] font-semibold text-teal-ink">
                  <span className="size-1.5 rounded-full bg-teal" />
                  Live
                </span>
              </div>

              <p className="font-display mt-3 text-[1.35rem] font-semibold tracking-[-0.02em]">
                auroraagency.co.ke
              </p>

              <ul className="mt-4 grid gap-1.5">
                {DOMAIN_CHECKS.map((check) => (
                  <li
                    key={check.label}
                    className="clay-well flex items-center gap-2.5 rounded-xl px-3 py-2 text-[0.8rem] text-foreground/85"
                  >
                    <span className="grid size-4 place-items-center rounded-full bg-teal/20 text-teal-ink">
                      <Check className="size-2.5" />
                    </span>
                    {check.label}
                  </li>
                ))}
              </ul>

              <div className="clay-soft mt-4 overflow-hidden rounded-2xl">
                <div className="grid grid-cols-[4.2rem_3rem_1fr] gap-2 border-b border-border px-3 py-2 text-[0.6rem] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  <span>Type</span>
                  <span>Host</span>
                  <span>Value</span>
                </div>
                {DNS_ROWS.map((row) => (
                  <div
                    key={row.type}
                    className="grid grid-cols-[4.2rem_3rem_1fr] gap-2 px-3 py-2 font-mono text-[0.68rem] text-foreground/80"
                  >
                    <span className="text-brand-ink">{row.type}</span>
                    <span>{row.host}</span>
                    <span className="truncate">{row.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="clay-soft rounded-[2.3rem] p-6 sm:p-9">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 text-[0.66rem] font-semibold tracking-[0.24em] text-teal-ink uppercase">
                  <Lock className="size-3.5" />
                  If a payment is late
                </p>
                <h2 className="font-display mt-3.5 text-[1.9rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.4rem]">
                  We never delete your website because a payment was late.
                </h2>
              </div>
              <p className="max-w-sm text-[0.88rem] leading-relaxed text-muted-foreground">
                When a subscription lapses, the process is calm and reversible. Your data
                stays exactly where you left it.
              </p>
            </div>

            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {LAPSE_STEPS.map((step, index) => (
                <li key={step.title} className="relative">
                  <div className="flex items-center gap-2">
                    <span className="clay-chip grid size-8 place-items-center rounded-xl text-[0.68rem] font-bold text-brand-ink">
                      {index + 1}
                    </span>
                    {index < LAPSE_STEPS.length - 1 && (
                      <ArrowRight className="hidden size-3.5 text-brand-ink lg:block" aria-hidden />
                    )}
                  </div>
                  <h3 className="font-display mt-3 text-[1.05rem] font-semibold tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[0.84rem] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Start here"
              title="Pick a template to see Studio in context."
              description="Each one opens with a full page set, structured sections and editable theme tokens."
            />
            <Link
              href="/templates"
              className="clay-soft group inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-3 text-[0.85rem] font-semibold text-foreground transition-transform duration-300 hover:-translate-y-0.5 sm:self-auto"
            >
              All templates
              <ArrowUpRight className="size-4 text-brand-ink" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.slice(0, 3).map((template, index) => (
              <Reveal key={template.slug} delay={index * 80} className="h-full">
                <TemplateCard template={template} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-8 sm:py-14">
        <div className={CONTAINER}>
          <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <SectionHeading
              eyebrow="Studio questions"
              tone="teal"
              title="A few things founders ask."
              description="About editing, domains and what happens to your site over time."
            />
            <Reveal delay={90}>
              <FaqList items={STUDIO_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Your new site is <span className="text-ember">one afternoon away.</span>
          </>
        }
        body="Join early access and we will help you choose a template, connect your domain and publish your first page."
      />
    </PageShell>
  )
}
