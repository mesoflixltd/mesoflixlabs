import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Clock, Mail, MapPin } from 'lucide-react'
import { ContactForm } from '@/components/forms/contact-form'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CONTAINER, SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Talk to the MesoflixLabs team about Studio, SEO, Ads, integrations or early access. We reply within one business day.',
}

const QUICK_LINKS = [
  { href: '/faq', label: 'All frequently asked questions', note: 'Accounts, domains, SEO, ads, billing and security.' },
  { href: '/pricing', label: 'Plans and billing', note: 'What each plan includes, M-Pesa and card payments.' },
  { href: '/integrations', label: 'Integrations', note: 'Paystack, Search Console, domains, Bitmedia and more.' },
  { href: '/early-access', label: 'Join early access', note: 'Get an invite the moment your workspace is ready.' },
]

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to a <span className="text-ember">human.</span>
          </>
        }
        description="Questions about Studio, SEO, Ads or early access? Tell us what you are building and we will reply within one business day."
      />

      <section className="relative pt-6 pb-14 sm:pb-20">
        <div className={CONTAINER}>
          <div className="grid items-start gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="clay rounded-[2.3rem] p-6 sm:p-8">
              <h2 className="font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.025em]">
                Send us a message
              </h2>
              <p className="mt-2 text-[0.88rem] text-muted-foreground">
                Your name, email and a topic help us route your note to the right person.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </Reveal>

            <div className="grid gap-4">
              <Reveal delay={80} className="clay-soft rounded-[2rem] p-6">
                <h2 className="font-display text-[1.2rem] leading-tight font-semibold tracking-[-0.02em]">
                  Reach us directly
                </h2>
                <ul className="mt-4 grid gap-4">
                  <li className="flex items-start gap-3">
                    <span className="clay-icon-well grid size-10 shrink-0 place-items-center rounded-xl">
                      <Mail className="size-4 text-brand-ink" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[0.8rem] text-muted-foreground">Email</span>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="text-[0.92rem] font-semibold transition-colors hover:text-brand-ink"
                      >
                        {SITE.email}
                      </a>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="clay-icon-well grid size-10 shrink-0 place-items-center rounded-xl">
                      <MapPin className="size-4 text-brand-ink" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[0.8rem] text-muted-foreground">Based in</span>
                      <span className="text-[0.92rem] font-semibold">{SITE.location}</span>
                      <span className="block text-[0.78rem] text-muted-foreground">
                        East Africa Time · remote-friendly
                      </span>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="clay-icon-well grid size-10 shrink-0 place-items-center rounded-xl">
                      <Clock className="size-4 text-brand-ink" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-[0.8rem] text-muted-foreground">Response time</span>
                      <span className="text-[0.92rem] font-semibold">Within one business day</span>
                      <span className="block text-[0.78rem] text-muted-foreground">
                        Monday to Friday
                      </span>
                    </span>
                  </li>
                </ul>
              </Reveal>

              <Reveal delay={140} className="clay-soft rounded-[2rem] p-6">
                <h2 className="font-display text-[1.2rem] leading-tight font-semibold tracking-[-0.02em]">
                  Looking for a quick answer?
                </h2>
                <ul className="mt-4 grid gap-1">
                  {QUICK_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-start justify-between gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-foreground/[0.04]"
                      >
                        <span>
                          <span className="block text-[0.88rem] font-semibold">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block text-[0.78rem] text-muted-foreground">
                            {link.note}
                          </span>
                        </span>
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-brand-ink transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative pb-10 sm:pb-16">
        <div className={CONTAINER}>
          <SectionHeading
            align="center"
            eyebrow="Before you write"
            title="Details that help us help you faster."
            description="Share your website address if you have one, the plan you are considering and the outcome you are after. Screenshots are welcome."
          />
        </div>
      </section>
    </PageShell>
  )
}
