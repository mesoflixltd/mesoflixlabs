import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { TemplatePreview } from '@/components/visuals/template-previews'
import type { Template } from '@/lib/templates'
import { cn } from '@/lib/utils'

export function PreviewFrame({
  url,
  slug,
  heightClassName = 'h-[13.5rem] sm:h-[14.5rem]',
  className,
}: {
  url: string
  slug: string
  heightClassName?: string
  className?: string
}) {
  return (
    <div className={cn('overflow-hidden rounded-[1.55rem] border border-border bg-card', className)}>
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-primary/70" />
          <span className="size-2 rounded-full bg-gold/80" />
          <span className="size-2 rounded-full bg-teal/60" />
        </div>
        <span className="truncate text-[0.62rem] text-muted-foreground">{url}</span>
      </div>
      <div className={cn('overflow-hidden', heightClassName)}>
        <div className="h-full transition-transform duration-700 ease-out group-hover:scale-[1.025]">
          <TemplatePreview slug={slug} />
        </div>
      </div>
    </div>
  )
}

export function TemplateCard({
  template,
  className,
}: {
  template: Template
  className?: string
}) {
  return (
    <article
      className={cn(
        'clay group flex h-full flex-col rounded-[2rem] p-2 transition-transform duration-500 hover:-translate-y-1',
        className,
      )}
    >
      <Link
        href={`/templates/${template.slug}`}
        className="flex h-full flex-col rounded-[1.7rem]"
      >
        <PreviewFrame url={template.url} slug={template.slug} />

        <div className="flex flex-1 flex-col px-3 pt-4 pb-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[0.62rem] font-semibold tracking-[0.2em] text-brand-ink uppercase">
              {template.tag}
            </span>
            <span className="text-[0.64rem] text-muted-foreground">{template.category}</span>
          </div>
          <h3 className="font-display mt-2 text-[1.22rem] leading-tight font-semibold tracking-[-0.025em]">
            {template.name}
          </h3>
          <p className="mt-2 text-[0.85rem] leading-relaxed text-muted-foreground">
            {template.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {template.chips.map((chip) => (
              <span
                key={chip}
                className="clay-chip rounded-full px-2.5 py-1 text-[0.68rem] text-foreground/80"
              >
                {chip}
              </span>
            ))}
          </div>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.82rem] font-semibold text-brand-ink transition-colors group-hover:text-foreground">
            Preview this template
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </article>
  )
}

export function FeaturedTemplateCard({ template }: { template: Template }) {
  return (
    <article className="clay group rounded-[2.3rem] p-2 transition-transform duration-500 hover:-translate-y-1">
      <div className="grid gap-2 lg:grid-cols-[1.25fr_0.75fr]">
        <PreviewFrame
          url={template.url}
          slug={template.slug}
          heightClassName="h-[15rem] sm:h-[19rem] lg:h-full lg:min-h-[21rem]"
        />

        <div className="flex flex-col justify-center px-4 py-6 sm:px-6 lg:py-8">
          <div className="flex items-center gap-2.5">
            <span className="clay-cta rounded-full px-2.5 py-1 text-[0.62rem] font-bold">
              {template.tag}
            </span>
            <span className="text-[0.64rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              {template.category}
            </span>
          </div>

          <h3 className="font-display mt-4 text-[1.9rem] leading-[1] font-semibold tracking-[-0.035em] text-balance sm:text-[2.3rem]">
            {template.name}
          </h3>
          <p className="font-display mt-2 text-[1.02rem] font-medium text-brand-ink">
            {template.tagline}
          </p>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground text-pretty">
            {template.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {template.chips.map((chip) => (
              <span
                key={chip}
                className="clay-chip rounded-full px-2.5 py-1 text-[0.68rem] text-foreground/80"
              >
                {chip}
              </span>
            ))}
          </div>

          <Link
            href={`/templates/${template.slug}`}
            className="clay-cta group/cta mt-7 inline-flex items-center justify-center gap-2 self-start rounded-full px-5 py-3 text-[0.86rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
          >
            Take the full tour
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
