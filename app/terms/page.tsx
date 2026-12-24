import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of service',
  description:
    'The terms that apply when you use MesoflixLabs: accounts, subscriptions, the ad wallet, domains, acceptable use and more.',
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid list-disc gap-2 pl-5 marker:text-brand-ink">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal · Terms"
      title="Terms of service"
      updated="24 December 2026"
      intro="These terms form the agreement between you and MesoflixLabs when you use the platform. We have kept them readable, but please read them carefully — they explain how billing, advertising funds and your content are handled."
      sections={[
        {
          id: 'agreement',
          title: 'The agreement',
          content: (
            <p>
              By creating an account, joining early access or using MesoflixLabs you agree to
              these terms. If you use the platform on behalf of a business or organization,
              you confirm that you are allowed to accept these terms for it.
            </p>
          ),
        },
        {
          id: 'accounts',
          title: 'Accounts and organizations',
          content: (
            <Bullets
              items={[
                'You are responsible for keeping your login details secure and for activity inside your organization.',
                'Organizations use roles — owner, administrator, editor and analyst — to decide who can do what.',
                'You must give accurate information when creating an account and keep it up to date.',
                'We may suspend an account that puts the platform, other customers or the law at risk.',
              ]}
            />
          ),
        },
        {
          id: 'subscriptions-and-billing',
          title: 'Subscriptions and billing',
          content: (
            <Bullets
              items={[
                'Plans are billed in Kenyan shillings, monthly or yearly, through Paystack by card or M-Pesa.',
                'Yearly plans are charged once per year and save the equivalent of two months.',
                'Where recurring mobile-money authorisation is not available you will be asked to renew manually before your plan expires.',
                'You can cancel at any time. Your plan stays active until the end of the period you have paid for.',
                'If a payment fails, a configurable grace period applies before publishing is paused. Your websites, media and published versions are preserved, and publishing resumes once payment is confirmed.',
                'We may change plan prices with advance notice; changes apply from your next billing period.',
              ]}
            />
          ),
        },
        {
          id: 'advertising-wallet',
          title: 'Advertising wallet',
          content: (
            <Bullets
              items={[
                'Advertising funds live in a prepaid wallet that is separate from your subscription. The two balances never pay for one another.',
                'All charges and fees are shown before you pay or allocate funds to a campaign.',
                'Every deposit, fee, allocation, spend, refund and credit creates an immutable ledger entry.',
                'Campaigns pass a compliance review before launch. We may reject, pause or remove a campaign that breaks the law or an ad network’s rules.',
                'We do not guarantee any particular reach, click-through rate, conversion or return from a campaign.',
                'Unused campaign budget is reconciled against the ad network and returned to your wallet where the network allows it.',
              ]}
            />
          ),
        },
        {
          id: 'domains',
          title: 'Domains',
          content: (
            <Bullets
              items={[
                'Connecting a domain you own is included on eligible plans; domain registration and renewal are billed separately.',
                'A domain only becomes active after ownership and routing are verified. You are responsible for DNS changes at your registrar.',
                'You own your domain and may transfer it away if you leave.',
              ]}
            />
          ),
        },
        {
          id: 'your-content',
          title: 'Your content',
          content: (
            <p>
              Your website copy, images, media, drafts and campaign creative belong to you.
              You give us permission to host, render, process and display that content only
              as needed to provide the service. Templates, the editor, the rendering engine
              and the platform itself remain licensed to MesoflixLabs and may not be copied
              or resold. You can export your content, and if you leave you may take your
              domain with you.
            </p>
          ),
        },
        {
          id: 'acceptable-use',
          title: 'Acceptable use',
          content: (
            <>
              <p>You agree not to use MesoflixLabs to:</p>
              <Bullets
                items={[
                  'Break the law, infringe rights or mislead people.',
                  'Publish illegal content, malware, phishing or deceptive financial claims.',
                  'Send spam or manipulate search engines with black-hat tactics.',
                  'Probe, overload or attempt to access another organization’s data.',
                  'Resell or redistribute the platform without our written permission.',
                ]}
              />
              <p>
                We may remove content or suspend access where these rules are broken, and
                we will tell you why unless the law prevents us.
              </p>
            </>
          ),
        },
        {
          id: 'third-party-services',
          title: 'Third-party services',
          content: (
            <p>
              Payments, search data, advertising, domains and AI generation depend on
              external providers such as Paystack, Google, Bitmedia and domain registrars.
              Their own terms also apply to your use of them. We choose providers carefully
              and keep them replaceable, but we are not responsible for their outages or
              decisions.
            </p>
          ),
        },
        {
          id: 'availability',
          title: 'Service availability and change',
          content: (
            <Bullets
              items={[
                'MesoflixLabs is in launch preparation. Features described on the site may change, arrive in phases or be refined before general availability.',
                'We work to keep the platform available and secure, but we do not promise uninterrupted service.',
                'SEO features provide evidence and tools. No platform can guarantee a search ranking position.',
              ]}
            />
          ),
        },
        {
          id: 'liability',
          title: 'Liability',
          content: (
            <p>
              To the extent the law allows, MesoflixLabs is not liable for indirect or
              consequential losses, or for lost profits, revenue or data. Our total liability
              for any claim connected to the service is limited to the amount you paid us in
              the three months before the claim arose. Nothing in these terms limits rights
              you have under law that cannot be limited.
            </p>
          ),
        },
        {
          id: 'termination-and-law',
          title: 'Termination, governing law and contact',
          content: (
            <>
              <p>
                You can stop using MesoflixLabs at any time. We may suspend or end access
                for serious breaches of these terms or for non-payment after the grace
                period. These terms are governed by the laws of Kenya.
              </p>
              <p>
                Questions about these terms? Email{' '}
                <a href={`mailto:${SITE.email}`} className="font-semibold text-brand-ink">
                  {SITE.email}
                </a>
                .
              </p>
            </>
          ),
        },
      ]}
    />
  )
}
