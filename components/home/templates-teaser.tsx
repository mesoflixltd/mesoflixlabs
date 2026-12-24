import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { TemplateCard } from '@/components/templates/template-card'
import { CONTAINER } from '@/lib/site'
import { TEMPLATES } from '@/lib/templates'

const FEATURED = TEMPLATES.slice(0, 3)

export function TemplatesTeaser() {
  return (
    <section className="relative py-14 sm:py-20">
      <div className={CONTAINER}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Studio templates"
            tone="teal"
            title="Start from a template that already looks expensive."
            description="Every template is versioned, section-based and editable without code. Swap the words, colours and images — the structure stays clean."
          />
          <Reveal delay={80}>
            <Link
              href="/templates"
              className="clay-soft group inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-[0.85rem] font-semibold text-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              Browse all templates
              <ArrowUpRight className="size-4 text-brand-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((template, index) => (
            <Reveal key={template.slug} delay={index * 90} className="h-full">
              <TemplateCard template={template} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
