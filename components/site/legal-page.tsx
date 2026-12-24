import type { ReactNode } from 'react'
import Link from 'next/link'
import { Mail } from 'lucide-react'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SITE } from '@/lib/site'

const NARROW = 'mx-auto w-full max-w-3xl px-4 sm:px-6'

export type LegalSection = {
  id: string
  title: string
  content: ReactNode
}

export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}) {
  return (
    <PageShell>
      <section className="relative pt-28 pb-8 sm:pt-36 sm:pb-10">
        <div className={NARROW}>
          <p className="clay-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.72rem] text-foreground/85">
            <span className="size-1.5 rounded-full bg-primary" />
            {eyebrow}
          </p>
          <h1 className="font-display mt-5 text-[2.4rem] leading-[0.96] font-semibold tracking-[-0.045em] text-balance sm:text-[3.1rem]">
            {title}
          </h1>
          <p className="mt-4 text-[0.8rem] text-muted-foreground">Last updated {updated}</p>
          <p className="mt-4 text-[0.98rem] leading-relaxed text-muted-foreground text-pretty">
            {intro}
          </p>
        </div>
      </section>

      <section className="relative pb-14 sm:pb-20">
        <div className={NARROW}>
          <nav aria-label="On this page" className="clay-soft rounded-[1.75rem] p-5">
            <p className="text-[0.64rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              On this page
            </p>
            <ol className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-[0.86rem] text-foreground/80 transition-colors hover:text-brand-ink"
                  >
                    {index + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-5 grid gap-4">
            {sections.map((section) => (
              <Reveal key={section.id}>
                <section
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="clay-soft scroll-mt-28 rounded-[1.85rem] p-6 sm:p-7"
                >
                  <h2
                    id={`${section.id}-heading`}
                    className="font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.025em]"
                  >
                    {section.title}
                  </h2>
                  <div className="mt-3.5 grid gap-3 text-[0.92rem] leading-relaxed text-muted-foreground">
                    {section.content}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>

          <div className="clay mt-5 flex flex-col gap-4 rounded-[1.85rem] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <h2 className="font-display text-[1.2rem] leading-tight font-semibold tracking-[-0.02em]">
                Questions about this document?
              </h2>
              <p className="mt-1.5 text-[0.88rem] text-muted-foreground">
                Email us at {SITE.email} or use the contact page.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${SITE.email}`}
                className="clay-soft inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.82rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Mail className="size-4 text-brand-ink" />
                Email
              </a>
              <Link
                href="/contact"
                className="clay-cta inline-flex items-center rounded-full px-4 py-2.5 text-[0.82rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
              >
                Contact page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
