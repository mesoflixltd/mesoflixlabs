import { AudienceStrip } from '@/components/home/audience-strip'
import { EnginesOverview } from '@/components/home/engines-overview'
import { FaqTeaser } from '@/components/home/faq-teaser'
import { HomeHero } from '@/components/home/hero'
import { HomeLoop } from '@/components/home/loop'
import { PlatformPillars } from '@/components/home/platform-pillars'
import { PricingTeaser } from '@/components/home/pricing-teaser'
import { TemplatesTeaser } from '@/components/home/templates-teaser'
import { WorkspaceShowcase } from '@/components/home/workspace'
import { CtaBand } from '@/components/site/cta-band'
import { PageShell } from '@/components/site/page-shell'

export default function Page() {
  return (
    <PageShell>
      <HomeHero />
      <AudienceStrip />
      <WorkspaceShowcase />
      <EnginesOverview />
      <HomeLoop />
      <TemplatesTeaser />
      <PlatformPillars />
      <PricingTeaser />
      <FaqTeaser />
      <CtaBand />
    </PageShell>
  )
}
