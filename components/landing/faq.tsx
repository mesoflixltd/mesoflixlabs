import { Mail, Plus } from 'lucide-react'
import { Reveal } from '@/components/landing/reveal'

const QUESTIONS = [
  {
    q: 'Do I need to know how to code?',
    a: 'No. You pick a template, edit sections and write in plain language, then publish. The code stays ours to build and maintain.',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Yes, from the Growth plan upward. We show you the exact DNS records to add, verify them, and issue SSL automatically once your domain points to us. On Launch you get a MesoflixLabs subdomain.',
  },
  {
    q: 'Do I own my website and content?',
    a: 'Your content, media and domain are yours. You can export your content, and if you leave you take your domain with you. Templates and the platform itself stay licensed to MesoflixLabs.',
  },
  {
    q: 'Can I pay with M-Pesa?',
    a: 'Yes. Payments run through Paystack and support cards and M-Pesa. Every subscription payment and every ad wallet top-up appears in your billing history with a receipt.',
  },
  {
    q: 'Do you guarantee the top spot on Google?',
    a: 'No — and no honest platform can. We give you the crawl data, the fixes and keyword tracking so you can see what is working. AI-written titles, descriptions and FAQs are drafts you approve; nothing is auto-published, and we do not allow spam or black-hat tactics.',
  },
  {
    q: 'Do I need a broker account to use the platform?',
    a: 'Not to start. Studio, SEO and the ads desk work on their own. Broker and market-data links are optional connections you add later, with explicit permission.',
  },
  {
    q: 'What happens if I stop paying?',
    a: 'Your published pages stay online for a short grace period, so nothing disappears overnight. After that you can reactivate at any time — your content and published versions are kept for 90 days.',
  },
  {
    q: 'Is my data separate from other customers?',
    a: 'Yes. Every website, campaign and wallet belongs to your organization. Permissions are checked on the server for every read and write, and client-supplied identifiers are never trusted.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="text-[0.64rem] font-medium tracking-[0.24em] text-amber uppercase">
                Questions
              </p>
              <h2 className="font-display mt-4 text-[2.1rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-[2.9rem]">
                Straight answers, no small print.
              </h2>
              <p className="mt-5 max-w-md text-[0.93rem] leading-relaxed text-muted-foreground text-pretty">
                Everything you might reasonably want to know before handing us your
                website, your search traffic and your ad budget.
              </p>

              <a
                href="mailto:hello@mesoflixlabs.com"
                className="glass-mid mt-7 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.82rem] text-foreground transition-colors hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none"
              >
                <Mail className="size-4 text-mint" />
                hello@mesoflixlabs.com
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid gap-2.5">
              {QUESTIONS.map((item) => (
                <details
                  key={item.q}
                  className="glass-low group rounded-2xl px-5 transition-colors open:bg-white/[0.05] hover:bg-white/[0.04]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[0.95rem] leading-snug font-medium text-foreground focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/[0.06] text-mint transition-transform duration-300 group-open:rotate-45">
                      <Plus className="size-3.5" />
                    </span>
                  </summary>
                  <p className="max-w-2xl pr-8 pb-5 text-[0.87rem] leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
