import Link from 'next/link'
import { ArrowUpRight, Mail } from 'lucide-react'
import { FaqList } from '@/components/site/faq-list'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { HOME_FAQS } from '@/lib/faqs'
import { CONTAINER, SITE } from '@/lib/site'

export function FaqTeaser() {
  return (
    <section className="relative py-14 sm:py-20">
      <div className={CONTAINER}>
        <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Questions"
                tone="teal"
                title="Straight answers, no small print."
                description="Everything you might reasonably want to know before handing us your website, your search traffic and your ad budget."
              />

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/faq"
                  className="clay-soft inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.82rem] font-semibold text-foreground transition-transform duration-300 hover:-translate-y-0.5"
                >
                  All questions
                  <ArrowUpRight className="size-3.5 text-brand-ink" />
                </Link>
                <a
                  href={`mailto:${SITE.email}`}
                  className="clay-chip inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.82rem] text-foreground/85 transition-colors hover:text-foreground"
                >
                  <Mail className="size-4 text-brand-ink" />
                  {SITE.email}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <FaqList items={HOME_FAQS} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
