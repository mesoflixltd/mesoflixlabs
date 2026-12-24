import { Audience } from '@/components/landing/audience'
import { Engines } from '@/components/landing/engines'
import { Faq } from '@/components/landing/faq'
import { Footer } from '@/components/landing/footer'
import { Hero } from '@/components/landing/hero'
import { Nav } from '@/components/landing/nav'
import { Platform } from '@/components/landing/platform'
import { Pricing } from '@/components/landing/pricing'
import { Templates } from '@/components/landing/templates'
import { EarlyAccess } from '@/components/landing/waitlist'

function AmbientField() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#05080d]" />
      <div className="drift absolute -top-56 left-1/2 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(79,233,198,0.17),transparent_62%)] blur-2xl" />
      <div className="drift-slow absolute top-[34rem] -left-40 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,183,101,0.10),transparent_64%)] blur-2xl" />
      <div className="drift-slow absolute top-[80rem] -right-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(79,233,198,0.10),transparent_64%)] blur-2xl" />
      <div className="absolute inset-0 grid-veil" />
    </div>
  )
}

export default function Page() {
  return (
    <>
      <AmbientField />
      <a
        href="#engines"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:text-foreground"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Audience />
        <Engines />
        <Templates />
        <Platform />
        <Pricing />
        <Faq />
        <EarlyAccess />
      </main>
      <Footer />
    </>
  )
}
