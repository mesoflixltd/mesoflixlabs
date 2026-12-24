import { CONTAINER } from '@/lib/site'

const AUDIENCES = [
  'Trading mentors',
  'Business coaches',
  'Consultants',
  'Course creators',
  'Content creators',
  'Affiliate marketers',
  'Small businesses',
]

export function AudienceStrip() {
  const loop = [...AUDIENCES, ...AUDIENCES]

  return (
    <section aria-label="Who MesoflixLabs is built for" className="relative py-6 sm:py-10">
      <div className={CONTAINER}>
        <div className="clay-soft flex flex-col gap-4 rounded-[1.75rem] p-4 sm:flex-row sm:items-center sm:gap-6 sm:rounded-full sm:py-3 sm:pr-6 sm:pl-5">
          <p className="shrink-0 text-[0.62rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            Built for
          </p>
          <div className="marquee-host edge-fade relative min-w-0 flex-1 overflow-hidden">
            <ul className="marquee-track flex w-max items-center gap-2.5">
              {loop.map((audience, index) => (
                <li
                  key={`${audience}-${index}`}
                  aria-hidden={index >= AUDIENCES.length}
                  className="clay-chip shrink-0 rounded-full px-3.5 py-1.5 text-[0.78rem] whitespace-nowrap text-foreground/85"
                >
                  {audience}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
