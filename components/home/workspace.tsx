import { DashboardConsole } from '@/components/visuals/dashboard-console'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CONTAINER } from '@/lib/site'

const NOTES = [
  { label: 'Studio', body: 'Shape sections and publish a version in minutes.' },
  { label: 'SEO', body: 'Crawl, fix and approve drafts without leaving the tab.' },
  { label: 'Ads', body: 'Build a campaign, render banners and watch spend.' },
]

export function WorkspaceShowcase() {
  return (
    <section id="workspace" className="relative scroll-mt-24 py-14 sm:py-20">
      <div className={CONTAINER}>
        <SectionHeading
          align="center"
          eyebrow="One workspace"
          title="Your site, your search and your ads — side by side."
          description="No exports, no handoffs and no logging into four tools. The same dashboard carries everything you run, and each engine picks up where the last one finished."
        />

        <Reveal className="relative mt-10 sm:mt-14">
          <DashboardConsole />
        </Reveal>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {NOTES.map((note, index) => (
            <Reveal key={note.label} delay={index * 80}>
              <div className="clay-soft flex items-start gap-3 rounded-2xl px-4 py-3.5">
                <span className="mt-0.5 size-2 shrink-0 rounded-full bg-primary" />
                <p className="text-[0.84rem] leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">{note.label}</span> —{' '}
                  {note.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
