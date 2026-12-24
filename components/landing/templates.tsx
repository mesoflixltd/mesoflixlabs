import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/landing/reveal'
import { cn } from '@/lib/utils'

function AgencyPreview() {
  return (
    <div className="h-full bg-[#efeae1] px-4 pt-4 text-[#131211]">
      <div className="flex items-center justify-between">
        <span className="text-[0.55rem] font-semibold tracking-[0.16em] uppercase">
          Aurora
        </span>
        <div className="flex items-center gap-2.5 text-[0.5rem] text-black/55">
          <span>Work</span>
          <span>Services</span>
          <span>Studio</span>
        </div>
        <span className="rounded-full bg-[#131211] px-2 py-1 text-[0.5rem] font-medium text-[#efeae1]">
          Start a project
        </span>
      </div>

      <p className="font-display mt-5 max-w-[13rem] text-[1.35rem] leading-[0.98] font-semibold tracking-[-0.03em] text-balance">
        We make ambitious brands impossible to ignore.
      </p>
      <p className="mt-2 max-w-[12rem] text-[0.52rem] leading-relaxed text-black/55">
        Strategy, identity and growth for teams who refuse to blend in.
      </p>

      <div className="mt-3.5 flex items-center gap-1.5">
        <span className="rounded-full bg-[#ffb765] px-2.5 py-1 text-[0.5rem] font-semibold">
          Book a call
        </span>
        <span className="rounded-full border border-black/15 px-2.5 py-1 text-[0.5rem]">
          See the work
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {['Positioning', 'Identity', 'Growth'].map((item, index) => (
          <div
            key={item}
            className="rounded-lg border border-black/10 bg-black/[0.03] p-2"
          >
            <span
              className={cn(
                'block h-6 rounded-md',
                index === 0 && 'bg-[#131211]',
                index === 1 && 'bg-[#ffb765]',
                index === 2 && 'bg-black/15',
              )}
            />
            <span className="mt-1.5 block text-[0.52rem] font-medium">{item}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-2 text-[0.48rem] tracking-[0.14em] text-black/45 uppercase">
        <span>Strategy</span>
        <span>Design</span>
        <span>Growth</span>
        <span>Content</span>
      </div>
    </div>
  )
}

function MentorPreview() {
  return (
    <div className="relative h-full overflow-hidden bg-[#060b10] px-4 pt-4 text-foreground">
      <div
        aria-hidden
        className="absolute -top-10 right-0 size-40 rounded-full bg-[radial-gradient(circle,rgba(79,233,198,0.22),transparent_65%)] blur-xl"
      />
      <div className="relative flex items-center justify-between">
        <span className="text-[0.55rem] font-semibold tracking-[0.16em] text-mint uppercase">
          Desk / Mentor
        </span>
        <span className="rounded-full border border-white/12 px-2 py-1 text-[0.48rem] text-foreground/70">
          Join the desk
        </span>
      </div>

      <p className="font-display relative mt-5 max-w-[13rem] text-[1.3rem] leading-[1] font-semibold tracking-[-0.03em] text-balance">
        Learn the market from someone who shows the receipts.
      </p>

      <div className="relative mt-4 flex h-[5.2rem] items-end gap-1">
        {[34, 52, 41, 68, 56, 84, 62, 92, 74, 96].map((value, index) => (
          <span
            key={index}
            className={cn(
              'flex-1 rounded-t-sm',
              value > 70 ? 'bg-mint/80' : 'bg-white/12',
            )}
            style={{ height: `${value}%` }}
          />
        ))}
      </div>

      <div className="relative mt-3 grid grid-cols-3 gap-1.5">
        {[
          { label: 'Course', value: '6 weeks' },
          { label: 'Live desk', value: 'Daily' },
          { label: 'Risk plan', value: 'Included' },
        ].map((item) => (
          <div key={item.label} className="rounded-lg bg-white/[0.05] p-2">
            <span className="block text-[0.46rem] text-muted-foreground">
              {item.label}
            </span>
            <span className="mt-0.5 block text-[0.58rem] font-medium">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function CoachPreview() {
  return (
    <div className="h-full bg-[#0b1117] px-4 pt-4 text-foreground">
      <div className="flex items-center justify-between">
        <span className="font-display text-[0.62rem] font-semibold tracking-[-0.01em]">
          Nia Osei
        </span>
        <span className="text-[0.48rem] tracking-[0.14em] text-muted-foreground uppercase">
          Coaching
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-display text-[1.3rem] leading-[1] font-semibold tracking-[-0.03em] text-balance">
            Clarity for your next chapter.
          </p>
          <p className="mt-2 max-w-[11rem] text-[0.52rem] leading-relaxed text-muted-foreground">
            One-to-one coaching for founders who are done guessing.
          </p>
          <span className="clay-amber mt-3 inline-block rounded-full px-2.5 py-1 text-[0.5rem] font-semibold">
            Book a discovery call
          </span>
        </div>

        <div className="glass-low rounded-xl p-2.5">
          <span className="block text-[0.46rem] tracking-[0.14em] text-muted-foreground uppercase">
            Sessions
          </span>
          <ul className="mt-2 grid gap-1.5">
            {['Reset the plan', 'Fix the offer', 'Price with confidence'].map((line) => (
              <li
                key={line}
                className="flex items-center gap-1.5 text-[0.52rem] text-foreground/85"
              >
                <span className="size-1.5 rounded-full bg-amber" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[0.07] px-3 py-2">
        <span className="text-[0.5rem] text-muted-foreground">Next opening · Tuesday</span>
        <span className="text-[0.5rem] text-amber">Reserve a seat</span>
      </div>
    </div>
  )
}

const TEMPLATES = [
  {
    name: 'Marketing Agency Starter',
    tag: 'Featured',
    description:
      'A confident agency site with services, case studies, team and a lead capture flow — the first MesoflixLabs Studio starter.',
    chips: ['8 sections', 'Case studies', 'Lead form'],
    url: 'aurora.mesoflixlabs.com',
    preview: <AgencyPreview />,
  },
  {
    name: 'Trading Mentor',
    tag: 'Education',
    description:
      'Built for trading educators: course modules, a daily desk rhythm and room for results that stay compliant.',
    chips: ['Course modules', 'Results strip', 'Booking'],
    url: 'desk.mesoflixlabs.com',
    preview: <MentorPreview />,
  },
  {
    name: 'Coach & Consultant',
    tag: 'Services',
    description:
      'A calm, high-trust layout for coaches and consultants — offer, process, proof and one obvious next step.',
    chips: ['Offer blocks', 'Booking CTA', 'FAQ'],
    url: 'nia.mesoflixlabs.com',
    preview: <CoachPreview />,
  },
]

export function Templates() {
  return (
    <section id="templates" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.64rem] font-medium tracking-[0.24em] text-amber uppercase">
              Studio templates
            </p>
            <h2 className="font-display mt-4 text-[2.1rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-[3.1rem]">
              Start from a template that already looks expensive.
            </h2>
          </div>
          <p className="max-w-sm text-[0.9rem] leading-relaxed text-muted-foreground text-pretty">
            Every template is versioned, section-based and editable without code. Swap
            the words, colours and images — the structure stays clean.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {TEMPLATES.map((template, index) => (
            <Reveal key={template.name} delay={index * 100} className="h-full">
              <article className="glass group flex h-full flex-col gap-3 rounded-[1.9rem] p-2 transition-transform duration-500 hover:-translate-y-1">
                <div className="relative overflow-hidden rounded-[1.45rem] bg-[#050a0e]">
                  <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2">
                    <div className="flex items-center gap-1.5" aria-hidden>
                      <span className="size-2 rounded-full bg-white/15" />
                      <span className="size-2 rounded-full bg-white/10" />
                      <span className="size-2 rounded-full bg-white/[0.07]" />
                    </div>
                    <span className="truncate text-[0.62rem] text-muted-foreground">
                      {template.url}
                    </span>
                  </div>

                  <div className="h-[14.5rem] overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.02] sm:h-[15.5rem]">
                    {template.preview}
                  </div>
                </div>

                <div className="flex flex-1 flex-col px-2 pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.6rem] font-medium tracking-[0.2em] text-mint uppercase">
                      {template.tag}
                    </span>
                    <span className="text-[0.62rem] text-muted-foreground/70">
                      Studio template
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-[1.15rem] leading-tight font-semibold tracking-[-0.02em]">
                    {template.name}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-muted-foreground">
                    {template.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {template.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[0.68rem] text-foreground/75"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#early-access"
                    className="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-mint transition-colors hover:text-mint-soft focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none"
                  >
                    Get this template at launch
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
