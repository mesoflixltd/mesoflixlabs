import type { ReactNode } from 'react'
import { AmbientField } from '@/components/site/ambient'
import { SiteFooter } from '@/components/site/footer'
import { SiteHeader } from '@/components/site/header'

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <AmbientField />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:text-foreground focus:shadow-lg"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  )
}
