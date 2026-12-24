import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ClayIcon } from '@/components/site/clay-icon'
import { CtaBand } from '@/components/site/cta-band'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { TemplateGallery } from '@/components/templates/template-gallery'
import { CONTAINER } from '@/lib/site'
import { btnPrimary, btnSecondary } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'Templates',
  description:
    'Studio-grade, section-based website templates for agencies, coaches, course creators, creators, affiliate marketers and local businesses.',
}

const INCLUDED = [
  {
    icon: 'picture',
    title: 'Structured sections',
    body: 'Every block is a reusable section with clear fields, so editing never breaks your layout.',
  },
  {
    icon: 'mobile',
    title: 'Mobile and desktop layouts',
    body: 'Each page is tuned for the phone first and checked on desktop before it reaches the library.',
  },
  {
    icon: 'palette',
    title: 'Editable theme tokens',
    body: 'Change colours, typography and spacing once and the whole template follows in Studio.',
  },
  {
    icon: 'zoom',
    title: 'SEO fields on every page',
    body: 'Titles, descriptions, canonical URLs and social cards are part of each page from the start.',
  },
  {
    icon: 'notebook',
    title: 'Lead form and calls to action',
    body: 'Conversion sections arrive wired with copy you can edit and CTAs you can point anywhere.',
  },
  {
    icon: 'clock',
    title: 'Versioned publishing',
    body: 'Publishing creates a version you can roll back to, so a bad afternoon never becomes a lost page.',
  },
]

export default function TemplatesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Studio templates"
        title={
          <>
            Start from a template that already looks{' '}
            <span className="text-ember">expensive.</span>
          </>
        }
        description="Versioned, section-based and editable without code. Pick a starting point, then make every word, colour and image your own."
        actions={
          <>
            <Link href="/early-access" className={btnPrimary}>
              Claim early access
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/studio" className={btnSecondary}>
              How Studio works
            </Link>
          </>
        }
        art={{
          src: '/images/templates-3d.png',
          alt: 'Clay illustration of three website template cards fanned out like a deck',
          width: 1344,
          height: 756,
        }}
      />

      <section className="relative py-8 sm:py-12">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="The library"
            tone="teal"
            title="Pick the shape of your site."
            description="Filter by the kind of business you run. Every template opens with a full page set, not just a homepage."
          />
          <div className="mt-8">
            <TemplateGallery />
          </div>
        </div>
      </section>

      <section className="relative py-14 sm:py-20">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="In every template"
            title="The boring things are already done."
            description="Typography scales, responsive behaviour, metadata and conversion sections come built in, so you spend your time on the message."
          />
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map((item, index) => (
              <Reveal key={item.title} delay={index * 70}>
                <article className="clay-soft flex h-full flex-col gap-4 rounded-[1.8rem] p-6">
                  <ClayIcon name={item.icon} />
                  <h3 className="font-display text-[1.2rem] leading-tight font-semibold tracking-[-0.025em]">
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

      <CtaBand
        title={
          <>
            Your template is waiting <span className="text-ember">in Studio.</span>
          </>
        }
        body="Join early access and tell us which template you want to start with. Founding members get first pick when the library opens."
      />
    </PageShell>
  )
}
