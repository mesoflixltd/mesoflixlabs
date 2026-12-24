import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check, ChevronRight } from 'lucide-react'
import { ClayIcon } from '@/components/site/clay-icon'
import { CtaBand } from '@/components/site/cta-band'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { PreviewFrame, TemplateCard } from '@/components/templates/template-card'
import { CONTAINER } from '@/lib/site'
import { TEMPLATES, getTemplate } from '@/lib/templates'
import { btnPrimary, btnSecondary } from '@/lib/ui'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return TEMPLATES.map((template) => ({ slug: template.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const template = getTemplate(slug)

  if (!template) return { title: 'Template not found' }

  return {
    title: `${template.name} template`,
    description: template.description,
  }
}

const EDITABLE = [
  {
    icon: 'pencil',
    title: 'Copy and images',
    body: 'Swap headlines, body copy, photos and logos in plain fields with sensible limits.',
  },
  {
    icon: 'palette',
    title: 'Colours and typography',
    body: 'Adjust the palette and type scale once — every section updates together.',
  },
  {
    icon: 'settings',
    title: 'Sections and navigation',
    body: 'Add, remove or reorder sections, and manage the navigation each page shows.',
  },
  {
    icon: 'zoom',
    title: 'Metadata and SEO',
    body: 'Edit the title, description and social card for every page before publishing.',
  },
]

export default async function TemplatePage({ params }: PageProps) {
  const { slug } = await params
  const template = getTemplate(slug)

  if (!template) notFound()

  const related = TEMPLATES.filter((item) => item.slug !== template.slug).slice(0, 3)

  return (
    <PageShell>
      <div className={CONTAINER}>
        <nav aria-label="Breadcrumb" className="pt-28 sm:pt-36">
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.78rem] text-muted-foreground">
            <li>
              <Link href="/" className="transition-colors hover:text-foreground">
                Home
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden />
            <li>
              <Link href="/templates" className="transition-colors hover:text-foreground">
                Templates
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden />
            <li aria-current="page" className="text-foreground">
              {template.name}
            </li>
          </ol>
        </nav>
      </div>

      <section className="relative pt-7 pb-10 sm:pb-14">
        <div className={CONTAINER}>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="clay-cta rounded-full px-3 py-1.5 text-[0.68rem] font-bold">
                  {template.tag}
                </span>
                <span className="clay-chip rounded-full px-3 py-1.5 text-[0.68rem] font-medium text-foreground/80">
                  {template.category}
                </span>
              </div>

              <h1 className="font-display mt-5 text-[2.6rem] leading-[0.95] font-semibold tracking-[-0.045em] text-balance sm:text-[3.4rem]">
                {template.name}
              </h1>
              <p className="font-display mt-4 text-[1.2rem] leading-snug font-medium text-brand-ink text-balance sm:text-[1.35rem]">
                {template.tagline}
              </p>

              <div className="mt-5 grid gap-3 text-[0.96rem] leading-relaxed text-muted-foreground text-pretty">
                {template.longDescription.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/early-access" className={btnPrimary}>
                  Claim this template at launch
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link href="/templates" className={btnSecondary}>
                  All templates
                </Link>
              </div>
            </div>

            <Reveal className="clay rounded-[2.1rem] p-5 sm:p-6">
              <dl className="grid grid-cols-2 gap-4">
                <div className="clay-soft rounded-2xl px-4 py-3.5">
                  <dt className="text-[0.66rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    Pages
                  </dt>
                  <dd className="font-display mt-1 text-[1.6rem] leading-none font-semibold">
                    {template.pages.length}
                  </dd>
                </div>
                <div className="clay-soft rounded-2xl px-4 py-3.5">
                  <dt className="text-[0.66rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    Sections
                  </dt>
                  <dd className="font-display mt-1 text-[1.6rem] leading-none font-semibold">
                    {template.sections.length}+
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <p className="text-[0.66rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  Palette
                </p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {template.palette.map((colour) => (
                    <li
                      key={colour.hex}
                      className="clay-chip flex items-center gap-2 rounded-full py-1 pr-3 pl-1 text-[0.72rem] text-foreground/80"
                    >
                      <span
                        className="size-5 rounded-full border border-border"
                        style={{ backgroundColor: colour.hex }}
                      />
                      {colour.name}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <p className="text-[0.66rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  Best for
                </p>
                <ul className="mt-2.5 grid gap-2">
                  {template.bestFor.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[0.86rem] text-foreground/85">
                      <span className="grid size-4 place-items-center rounded-full bg-teal/18 text-teal-ink">
                        <Check className="size-2.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative pb-14 sm:pb-20">
        <div className={CONTAINER}>
          <Reveal className="group clay rounded-[2.5rem] p-2">
            <PreviewFrame
              url={template.url}
              slug={template.slug}
              heightClassName="h-[22rem] sm:h-[30rem]"
            />
          </Reveal>
          <p className="mt-3 text-center text-[0.76rem] text-muted-foreground">
            Template preview · every section shown is editable in Studio.
          </p>
        </div>
      </section>

      <section className="relative pb-14 sm:pb-20">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="The full page set"
            tone="teal"
            title="Every page a visitor needs to decide."
            description="Not just a homepage. Each template ships with the pages that move someone from curious to convinced."
          />

          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {template.pages.map((page, index) => (
              <Reveal key={page.name} as="li" delay={index * 60} className="h-full">
                <div className="clay-soft flex h-full flex-col rounded-[1.7rem] p-5">
                  <span className="clay-chip grid size-8 place-items-center rounded-xl text-[0.68rem] font-bold text-brand-ink">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display mt-3.5 text-[1.08rem] leading-tight font-semibold tracking-[-0.02em]">
                    {page.name}
                  </h3>
                  <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted-foreground">
                    {page.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative pb-14 sm:pb-20">
        <div className={CONTAINER}>
          <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <div className="clay h-full rounded-[2.1rem] p-6 sm:p-8">
                <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                  Sections included
                </p>
                <h2 className="font-display mt-3.5 text-[1.8rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[2.2rem]">
                  Built from blocks you can rearrange.
                </h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {template.sections.map((section) => (
                    <li
                      key={section}
                      className="clay-chip rounded-full px-3.5 py-2 text-[0.8rem] text-foreground/85"
                    >
                      {section}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="clay-soft h-full rounded-[2.1rem] p-6 sm:p-8">
                <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-teal-ink uppercase">
                  Editable in Studio
                </p>
                <h2 className="font-display mt-3.5 text-[1.8rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[2.2rem]">
                  Make it yours, section by section.
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {EDITABLE.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <ClayIcon
                        name={item.icon}
                        className="size-11 rounded-[1rem]"
                        iconClassName="size-5"
                      />
                      <span>
                        <span className="block text-[0.88rem] font-semibold">{item.title}</span>
                        <span className="mt-0.5 block text-[0.78rem] leading-relaxed text-muted-foreground">
                          {item.body}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative pb-6">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Keep browsing"
            title="More ways to start."
            description="Every template shares the same structured Studio engine — only the voice and layout change."
          />
          <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80} className="h-full">
                <TemplateCard template={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Launch with <span className="text-ember">{template.name}.</span>
          </>
        }
        body="Join early access and this template will be ready in your Studio the day your workspace opens — with your colours, your words and your domain."
      />
    </PageShell>
  )
}
