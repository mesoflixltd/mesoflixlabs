import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { PageShell } from '@/components/site/page-shell'
import { CONTAINER } from '@/lib/site'
import { btnPrimary, btnSecondary } from '@/lib/ui'

const LINKS = [
  { href: '/studio', label: 'Studio' },
  { href: '/seo', label: 'SEO' },
  { href: '/ads', label: 'Ads' },
  { href: '/templates', label: 'Templates' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/faq', label: 'FAQ' },
]

export default function NotFound() {
  return (
    <PageShell>
      <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-28">
        <div className={`${CONTAINER} text-center`}>
          <p className="clay-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.72rem] text-foreground/85">
            <span className="size-1.5 rounded-full bg-primary" />
            Error 404
          </p>
          <h1 className="font-display mx-auto mt-6 max-w-2xl text-[2.8rem] leading-[0.95] font-semibold tracking-[-0.045em] text-balance sm:text-[3.6rem]">
            This page took a <span className="text-ember">wrong turn.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-[0.98rem] leading-relaxed text-muted-foreground text-pretty">
            The address you followed does not exist — or it moved while we were building.
            Here is the quickest way back to something useful.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className={btnPrimary}>
              Back to home
              <ArrowUpRight className="size-4" />
            </Link>
            <Link href="/contact" className={btnSecondary}>
              Report a broken link
            </Link>
          </div>

          <ul className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="clay-chip inline-flex rounded-full px-4 py-2 text-[0.82rem] font-medium text-foreground/85 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  )
}
