import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PricingPlans } from '@/components/pricing/pricing-plans'
import { SectionHeading } from '@/components/site/section-heading'
import { CONTAINER } from '@/lib/site'

export function PricingTeaser() {
  return (
    <section id="pricing" className="relative scroll-mt-24 py-14 sm:py-20">
      <div className={CONTAINER}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Pricing"
            title="One subscription replaces three services."
            description="Studio, SEO and the ads desk are included in every plan — what changes is how much you run and how much you can automate."
          />
          <Link
            href="/pricing"
            className="clay-soft group inline-flex shrink-0 items-center gap-2 self-start rounded-full px-5 py-3 text-[0.85rem] font-semibold text-foreground transition-transform duration-300 hover:-translate-y-0.5 lg:self-auto"
          >
            Compare plans
            <ArrowUpRight className="size-4 text-brand-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-8">
          <PricingPlans />
        </div>
      </div>
    </section>
  )
}
