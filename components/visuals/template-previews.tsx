import type { ComponentType } from 'react'

function MarketingAgencyPreview() {
  return (
    <div className="flex h-full flex-col bg-[#f2ece1] px-4 pt-3.5 text-[#191411]">
      <div className="flex items-center justify-between">
        <span className="text-[0.56rem] font-bold tracking-[0.18em] uppercase">Aurora</span>
        <div className="hidden items-center gap-3 text-[0.5rem] text-black/55 sm:flex">
          <span>Work</span>
          <span>Services</span>
          <span>Studio</span>
          <span>Journal</span>
        </div>
        <span className="rounded-full bg-[#191411] px-2.5 py-1 text-[0.5rem] font-semibold text-[#f2ece1]">
          Start a project
        </span>
      </div>

      <p className="font-display mt-5 max-w-[15rem] text-[1.55rem] leading-[0.96] font-semibold tracking-[-0.035em] text-balance">
        We make ambitious brands impossible to ignore.
      </p>
      <p className="mt-2 max-w-[13rem] text-[0.55rem] leading-relaxed text-black/55">
        Strategy, identity and growth for teams who refuse to blend in.
      </p>

      <div className="mt-3 flex items-center gap-1.5">
        <span className="rounded-full bg-[#e8632c] px-2.5 py-1 text-[0.5rem] font-semibold">
          Book a call
        </span>
        <span className="rounded-full border border-black/20 px-2.5 py-1 text-[0.5rem]">
          See the work
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {[
          { label: 'Positioning', tone: 'bg-[#191411]' },
          { label: 'Identity', tone: 'bg-[#e8632c]' },
          { label: 'Growth', tone: 'bg-[#c9bfae]' },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-black/10 bg-black/[0.03] p-2">
            <span className={`block h-6 rounded-md ${item.tone}`} />
            <span className="mt-1.5 block text-[0.52rem] font-medium">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-black/10 py-2 text-[0.46rem] tracking-[0.14em] text-black/45 uppercase">
        <span>Strategy</span>
        <span>Design</span>
        <span>Growth</span>
        <span>Content</span>
      </div>
    </div>
  )
}

function TradingMentorPreview() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#16110d] px-4 pt-3.5 text-[#f7eee3]">
      <div
        aria-hidden
        className="absolute -top-12 right-0 size-40 rounded-full bg-[radial-gradient(circle,rgba(255,122,63,0.28),transparent_65%)] blur-xl"
      />
      <div className="relative flex items-center justify-between">
        <span className="text-[0.55rem] font-bold tracking-[0.16em] text-[#ff8a52] uppercase">
          Desk / Mentor
        </span>
        <span className="rounded-full border border-white/15 px-2 py-1 text-[0.48rem] text-white/75">
          Join the desk
        </span>
      </div>

      <p className="font-display relative mt-5 max-w-[14rem] text-[1.3rem] leading-[1] font-semibold tracking-[-0.03em] text-balance">
        Learn the market from someone who shows the receipts.
      </p>

      <div className="relative mt-4 flex h-[4.6rem] items-end gap-1">
        {[34, 52, 41, 68, 56, 84, 62, 92, 74, 96].map((value, index) => (
          <span
            key={index}
            className={index % 3 === 0 ? 'flex-1 rounded-t-sm bg-[#ff8a52]/80' : 'flex-1 rounded-t-sm bg-white/15'}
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
          <div key={item.label} className="rounded-lg bg-white/[0.06] p-2">
            <span className="block text-[0.46rem] text-white/50">{item.label}</span>
            <span className="mt-0.5 block text-[0.58rem] font-medium">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function CoachConsultantPreview() {
  return (
    <div className="flex h-full flex-col bg-[#f1ebdf] px-4 pt-3.5 text-[#17352c]">
      <div className="flex items-center justify-between">
        <span className="font-display text-[0.66rem] font-semibold tracking-[-0.01em]">
          Nia Osei
        </span>
        <span className="text-[0.48rem] tracking-[0.16em] text-black/45 uppercase">
          Coaching
        </span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-display text-[1.32rem] leading-[0.98] font-semibold tracking-[-0.03em] text-balance">
            Clarity for your next chapter.
          </p>
          <p className="mt-2 max-w-[11rem] text-[0.52rem] leading-relaxed text-black/55">
            One-to-one coaching for founders who are done guessing.
          </p>
          <span className="mt-3 inline-block rounded-full bg-[#c65f3a] px-2.5 py-1 text-[0.5rem] font-semibold text-[#fff7ef]">
            Book a discovery call
          </span>
        </div>

        <div className="rounded-xl border border-black/10 bg-white/55 p-2.5">
          <span className="block text-[0.46rem] tracking-[0.14em] text-black/45 uppercase">
            Sessions
          </span>
          <ul className="mt-2 grid gap-1.5">
            {['Reset the plan', 'Fix the offer', 'Price with confidence'].map((line) => (
              <li key={line} className="flex items-center gap-1.5 text-[0.52rem]">
                <span className="size-1.5 rounded-full bg-[#c65f3a]" />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-black/10 py-2 text-[0.5rem]">
        <span className="text-black/50">Next opening · Tuesday</span>
        <span className="font-semibold text-[#c65f3a]">Reserve a seat</span>
      </div>
    </div>
  )
}

function CourseCreatorPreview() {
  return (
    <div className="flex h-full flex-col bg-[#ffe7ad] px-4 pt-3.5 text-[#1d1812]">
      <div className="flex items-center justify-between">
        <span className="font-display text-[0.68rem] font-semibold tracking-[-0.02em]">
          The Offer Lab
        </span>
        <span className="rounded-full bg-[#1d1812] px-2.5 py-1 text-[0.48rem] font-semibold text-[#ffe7ad]">
          Enrol now
        </span>
      </div>

      <p className="font-display mt-5 max-w-[13rem] text-[1.38rem] leading-[0.98] font-semibold tracking-[-0.035em] text-balance">
        Ship an offer people actually buy.
      </p>

      <div className="mt-4 grid gap-2 sm:grid-cols-[1.25fr_0.75fr]">
        <ul className="grid gap-1">
          {[
            '01 · Find the sharp edge of your offer',
            '02 · Price it without flinching',
            '03 · Write a page that closes',
            '04 · Launch to your first ten buyers',
          ].map((module) => (
            <li
              key={module}
              className="flex items-center justify-between rounded-lg bg-white/65 px-2.5 py-1.5 text-[0.52rem] font-medium"
            >
              {module}
              <span className="size-1.5 rounded-full bg-[#0e8f80]" />
            </li>
          ))}
        </ul>

        <div className="rounded-xl border border-black/10 bg-[#1d1812] p-2.5 text-[#ffe7ad]">
          <span className="block text-[0.46rem] text-white/55">Self-paced</span>
          <span className="font-display mt-1 block text-[1rem] leading-none font-semibold">
            KSh 8,500
          </span>
          <span className="mt-2 block text-[0.46rem] text-white/60">
            4 modules · 12 lessons
          </span>
        </div>
      </div>
    </div>
  )
}

function AffiliateHubPreview() {
  return (
    <div className="flex h-full flex-col bg-[#0f3d3a] px-4 pt-3.5 text-[#f6f1e6]">
      <div className="flex items-center justify-between">
        <span className="font-display text-[0.68rem] font-semibold tracking-[-0.02em]">
          Stackwise
        </span>
        <div className="flex items-center gap-2.5 text-[0.48rem] text-white/55">
          <span>Reviews</span>
          <span>Compare</span>
          <span className="rounded-full bg-[#f6f1e6]/12 px-2 py-1 text-[#f6f1e6]">
            Newsletter
          </span>
        </div>
      </div>

      <p className="font-display mt-5 max-w-[14rem] text-[1.28rem] leading-[1] font-semibold tracking-[-0.03em] text-balance">
        Honest reviews of the tools we actually use.
      </p>
      <p className="mt-2 text-[0.5rem] text-white/55">
        Tested for 90 days. Scores never for sale.
      </p>

      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {[
          { name: 'Email tool', score: '9.2' },
          { name: 'Course host', score: '8.6' },
          { name: 'Ad manager', score: '8.1' },
        ].map((tool) => (
          <div key={tool.name} className="rounded-lg bg-white/[0.07] p-2">
            <span className="block text-[0.46rem] text-white/55">{tool.name}</span>
            <span className="mt-1 flex items-center gap-1 text-[0.86rem] leading-none font-semibold">
              {tool.score}
              <span className="text-[0.5rem] text-[#e0a63c]">★</span>
            </span>
            <span className="mt-1.5 flex gap-0.5">
              {[0, 1, 2, 3, 4].map((dot) => (
                <span key={dot} className="h-0.5 w-2.5 rounded-full bg-[#e0a63c]" />
              ))}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-white/10 py-2 text-[0.46rem] text-white/50">
        <span>Disclosure: some links earn commission</span>
        <span className="text-[#e0a63c]">Read the method</span>
      </div>
    </div>
  )
}

function CreatorPortfolioPreview() {
  return (
    <div className="flex h-full flex-col bg-[#f6e5da] px-4 pt-3.5 text-[#241812]">
      <div className="flex items-center justify-between">
        <span className="text-[0.56rem] font-semibold tracking-[0.14em] uppercase">
          Maya Otieno
        </span>
        <div className="flex items-center gap-2.5 text-[0.48rem] text-black/50">
          <span>Work</span>
          <span>Services</span>
          <span>Contact</span>
        </div>
      </div>

      <p className="font-display mt-6 max-w-[14rem] text-[1.6rem] leading-[0.94] font-semibold tracking-[-0.04em] text-balance">
        I make brands feel like themselves.
      </p>
      <p className="mt-2 max-w-[12rem] text-[0.52rem] leading-relaxed text-black/55">
        Brand designer and content creator working with founders across Africa.
      </p>

      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {['bg-[#241812]', 'bg-[#e2561c]', 'bg-[#f3c9b4]'].map((tone, index) => (
          <div key={tone} className={`relative h-[3.6rem] overflow-hidden rounded-lg ${tone}`}>
            <span
              className={`absolute right-1.5 bottom-1.5 size-3 rounded-full ${
                index === 0 ? 'bg-[#f6e5da]' : 'bg-[#241812]/70'
              }`}
            />
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-black/10 py-2 text-[0.48rem]">
        <span className="flex items-center gap-1.5 text-black/55">
          <span className="size-1.5 rounded-full bg-[#1f7a4d]" />
          Available for projects
        </span>
        <span className="font-semibold">hello@maya.studio</span>
      </div>
    </div>
  )
}

function LocalBusinessPreview() {
  return (
    <div className="flex h-full flex-col bg-[#173528] px-4 pt-3.5 text-[#f4eedf]">
      <div className="flex items-center justify-between">
        <span className="font-display text-[0.68rem] font-semibold tracking-[-0.02em]">
          Tembo Coffee
        </span>
        <span className="rounded-full bg-[#f0b95a] px-2.5 py-1 text-[0.48rem] font-semibold text-[#2a1c04]">
          Order ahead
        </span>
      </div>

      <p className="font-display mt-5 max-w-[13rem] text-[1.34rem] leading-[0.98] font-semibold tracking-[-0.035em] text-balance">
        Fresh roast, delivered across Nairobi.
      </p>

      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {[
          { name: 'House blend', price: 'KSh 850' },
          { name: 'Single origin', price: 'KSh 1,200' },
          { name: 'Cold brew pack', price: 'KSh 950' },
        ].map((item) => (
          <div key={item.name} className="rounded-lg bg-white/[0.07] p-2">
            <span className="block h-6 rounded-md bg-[#f0b95a]/30" />
            <span className="mt-1.5 block text-[0.5rem] font-medium">{item.name}</span>
            <span className="block text-[0.46rem] text-white/55">{item.price}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-white/10 py-2 text-[0.48rem] text-white/60">
        <span>Mon–Sat · 7am – 7pm</span>
        <span className="text-[#f0b95a]">Kilimani · Westlands</span>
      </div>
    </div>
  )
}

const PREVIEWS: Record<string, ComponentType> = {
  'marketing-agency': MarketingAgencyPreview,
  'trading-mentor': TradingMentorPreview,
  'coach-consultant': CoachConsultantPreview,
  'course-creator': CourseCreatorPreview,
  'affiliate-hub': AffiliateHubPreview,
  'creator-portfolio': CreatorPortfolioPreview,
  'local-business': LocalBusinessPreview,
}

export function TemplatePreview({ slug }: { slug: string }) {
  const Preview = PREVIEWS[slug] ?? MarketingAgencyPreview
  return <Preview />
}
