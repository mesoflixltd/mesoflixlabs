import { ClayIcon } from '@/components/site/clay-icon'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CONTAINER } from '@/lib/site'

const STEPS = [
  {
    icon: 'picture',
    title: 'Pick a template',
    body: 'Choose from the Studio library and shape it section by section.',
  },
  {
    icon: 'computer',
    title: 'Publish to your address',
    body: 'Go live on a MesoflixLabs subdomain or connect a domain you own.',
  },
  {
    icon: 'zoom',
    title: 'Optimise what you have',
    body: 'Crawl your site, fix what matters, track keywords and approve AI drafts.',
  },
  {
    icon: 'megaphone',
    title: 'Promote and measure',
    body: 'Launch campaigns from your wallet and follow spend, clicks and enquiries.',
  },
]

export function HomeLoop() {
  return (
    <section className="relative py-14 sm:py-20">
      <div className={CONTAINER}>
        <div className="clay relative overflow-hidden rounded-[2.3rem] p-6 sm:p-9">
          <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:gap-10">
            <SectionHeading
              eyebrow="The loop"
              title="From blank page to live business in one afternoon."
            />
            <p className="max-w-md text-[0.94rem] leading-relaxed text-muted-foreground text-pretty lg:justify-self-end">
              The same workspace carries your site, your search work and your ad spend.
              Each step feeds the next, so nothing has to be rebuilt or re-explained.
            </p>
          </div>

          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <Reveal key={step.title} as="li" delay={index * 90} className="h-full">
                <div className="clay-soft flex h-full flex-col rounded-[1.7rem] p-4">
                  <div className="flex items-center justify-between">
                    <ClayIcon name={step.icon} />
                    <span className="font-display text-[0.8rem] font-semibold text-muted-foreground/70 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-[1.06rem] leading-snug font-semibold tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
