import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description:
    'How MesoflixLabs collects, uses, protects and shares personal information, and the choices you have.',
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

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal · Privacy"
      title="Privacy policy"
      updated="24 December 2026"
      intro="This policy explains what information MesoflixLabs collects, why we collect it, how it is protected and the choices you have. We have written it in plain language on purpose — if anything is unclear, ask us."
      sections={[
        {
          id: 'who-we-are',
          title: 'Who we are',
          content: (
            <>
              <p>
                MesoflixLabs is a subscription platform for building and growing a digital
                business. It is operated from {SITE.location} and reachable any time at{' '}
                <a href={`mailto:${SITE.email}`} className="font-semibold text-brand-ink">
                  {SITE.email}
                </a>
                .
              </p>
              <p>
                This policy applies to mesoflixlabs.com, our customer application and any
                website published through Studio.
              </p>
            </>
          ),
        },
        {
          id: 'information-we-collect',
          title: 'Information we collect',
          content: (
            <>
              <p>We collect only what we need to run the platform and support you:</p>
              <Bullets
                items={[
                  'Account details: your name, email address, phone number and organization name.',
                  'Business information you enter: website content, template choices, brand assets, SEO drafts and campaign briefs.',
                  'Billing records: plan, invoices, receipts and payment references. Card and M-Pesa details are handled by Paystack, not stored by us.',
                  'Integration data: tokens and identifiers for services you connect, such as Google Search Console or an ad network. These are stored encrypted on the server.',
                  'Usage and technical data: pages visited in the dashboard, device and browser type, IP address and error logs needed to keep the service secure and reliable.',
                  'Communications: messages you send us by email or the contact form.',
                ]}
              />
            </>
          ),
        },
        {
          id: 'how-we-use-it',
          title: 'How we use information',
          content: (
            <Bullets
              items={[
                'To provide the service: render and publish your website, run audits, store drafts, track keywords and operate campaigns you create.',
                'To process payments: charge subscriptions and ad wallet top-ups, issue receipts and reconcile transactions.',
                'To run background work: schedule crawls, audits, banner renders and reports, with retries and failure handling.',
                'To keep the platform safe: verify webhooks, prevent abuse and fraud, apply rate limits and maintain audit logs.',
                'To communicate: send service messages, security notices and — only with your consent — product updates.',
                'To improve the product: understand which features are used and fix problems, using aggregated or de-identified data where possible.',
              ]}
            />
          ),
        },
        {
          id: 'sharing',
          title: 'Who we share it with',
          content: (
            <>
              <p>
                We do not sell personal information. We share it only with service providers
                that help us operate the platform, under agreements that limit their use:
              </p>
              <Bullets
                items={[
                  'Paystack — payment processing, cards and M-Pesa.',
                  'Cloudflare — website hosting, content delivery and custom domains.',
                  'Vultr — processing infrastructure for crawls, audits and banner rendering.',
                  'Google Search Console — only when you choose to connect a property.',
                  'Bitmedia and domain providers — only when you use advertising or register a domain.',
                  'AI providers — to generate drafts you request, under configured quotas.',
                ]}
              />
              <p>
                We may also disclose information when the law requires it, or to protect the
                rights and safety of our customers and the platform.
              </p>
            </>
          ),
        },
        {
          id: 'isolation-and-security',
          title: 'Isolation and security',
          content: (
            <Bullets
              items={[
                'Every website, audit, campaign and wallet belongs to an organization. Access is checked on the server for every read and write.',
                'Roles — owner, administrator, editor and analyst — limit what each person can do.',
                'Integration credentials are encrypted and never exposed in frontend code.',
                'Incoming webhooks are verified by signature, and financial transactions are processed idempotently.',
                'We keep audit logs, rate limits and automated backups to protect the platform.',
              ]}
            />
          ),
        },
        {
          id: 'retention',
          title: 'How long we keep it',
          content: (
            <p>
              We keep your account information while your account is active. If a
              subscription lapses, your websites, media and published versions are preserved
              and publishing pauses — nothing is deleted because a payment was late. We may
              retain billing records and audit logs for as long as required by law. When you
              ask us to delete your account, we remove or anonymise personal information
              within a reasonable period, except where we must keep it for legal or
              accounting reasons.
            </p>
          ),
        },
        {
          id: 'cookies',
          title: 'Cookies and preferences',
          content: (
            <>
              <p>
                We use essential cookies to keep you signed in and to protect forms. Your
                choice of light or dark theme is stored in your browser so the site loads the
                way you left it. We may use privacy-friendly analytics to understand how the
                public site is used.
              </p>
              <p>
                You can clear cookies and site data in your browser at any time. Essential
                cookies are required for signed-in features to work.
              </p>
            </>
          ),
        },
        {
          id: 'your-choices',
          title: 'Your choices and rights',
          content: (
            <>
              <p>Depending on where you live, you may have the right to:</p>
              <Bullets
                items={[
                  'Ask for a copy of the personal information we hold about you.',
                  'Correct information that is inaccurate or incomplete.',
                  'Export your website content and take your domain with you.',
                  'Ask us to delete your account and personal information.',
                  'Object to or withdraw consent for marketing messages.',
                ]}
              />
              <p>
                To exercise any of these, email{' '}
                <a href={`mailto:${SITE.email}`} className="font-semibold text-brand-ink">
                  {SITE.email}
                </a>{' '}
                from the address linked to your account. We will respond within a reasonable
                period.
              </p>
            </>
          ),
        },
        {
          id: 'changes',
          title: 'Changes to this policy',
          content: (
            <p>
              If we make a material change we will update the date above and notify you by
              email or in the dashboard before the change takes effect. Continuing to use
              MesoflixLabs after that date means you accept the updated policy.
            </p>
          ),
        },
      ]}
    />
  )
}
