export type Faq = { q: string; a: string }

export const HOME_FAQS: Faq[] = [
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
    q: 'Do you guarantee the top spot on Google?',
    a: 'No — and no honest platform can. We give you the crawl data, the fixes and keyword tracking so you can see what is working. AI-written titles, descriptions and FAQs are drafts you approve; nothing is auto-published.',
  },
  {
    q: 'Can I pay with M-Pesa?',
    a: 'Yes. Payments run through Paystack and support cards and M-Pesa. Every subscription payment and every ad wallet top-up appears in your billing history with a receipt.',
  },
  {
    q: 'What happens if I stop paying?',
    a: 'Your published pages stay online through a short grace period, so nothing disappears overnight. After that publishing pauses and a professional paused page is shown. Your content and versions are kept, and publishing resumes once payment is confirmed.',
  },
]

export const FAQ_GROUPS: { title: string; intro: string; items: Faq[] }[] = [
  {
    title: 'Getting started',
    intro: 'What MesoflixLabs is, who it serves and how the first weeks look.',
    items: [
      {
        q: 'What exactly is MesoflixLabs?',
        a: 'A subscription platform that combines three engines in one workspace: Studio for building and publishing a professional website, SEO for technical audits, search data and approved AI drafts, and Ads for creating and monitoring paid campaigns. One login, one plan for your business.',
      },
      {
        q: 'Who is it built for?',
        a: 'Digital entrepreneurs: coaches and consultants, course creators, content creators, affiliate marketers, small businesses and — as an optional industry extension — trading mentors and educators.',
      },
      {
        q: 'Do I need a trading or broker account to use it?',
        a: 'No. Studio, SEO and the ads desk work on their own. Broker and partner links are optional connections you add later with explicit permission, and they are never required to create or run a website.',
      },
      {
        q: 'When can I start?',
        a: 'We are onboarding a first group of founding customers ahead of public launch. Join the early-access list and we will send an invite as soon as your workspace is ready.',
      },
    ],
  },
  {
    title: 'Studio & domains',
    intro: 'Building a site, publishing it and pointing your own domain at it.',
    items: [
      {
        q: 'Can I start without buying a domain?',
        a: 'Yes. Every published website gets a MesoflixLabs subdomain on Launch, and you can connect a custom domain later whenever you are ready. Nothing about your site depends on having your own domain.',
      },
      {
        q: 'How does the website editor work?',
        a: 'Editing is section-based, not a blank canvas. You add, remove and reorder structured sections, edit your text and images, adjust colours and typography, manage navigation, testimonials, service lists, calls to action and page metadata, then preview mobile and desktop before publishing.',
      },
      {
        q: 'How do custom domains get connected?',
        a: 'You add your domain, and we show the exact DNS records to set at your registrar. We verify ownership and routing, provision SSL, and monitor status. A domain is never marked active until ownership and routing are verified.',
      },
      {
        q: 'Are published sites crawlable by search engines?',
        a: 'Yes. Pages are rendered on the server with unique metadata, canonical URLs, XML sitemaps, structured data and proper HTTP status codes. Essential content never depends on client-side JavaScript alone.',
      },
      {
        q: 'What happens if my subscription lapses?',
        a: 'You enter a grace period and we notify you. If payment is still not confirmed, publishing is suspended and your address shows a calm, professional paused page. Nothing is deleted — your sites, media and published versions are preserved and come back as soon as payment is confirmed.',
      },
      {
        q: 'Can I undo a bad edit?',
        a: 'Every publish creates a new version. You can review publishing history and restore a previous version of your website without contacting support.',
      },
    ],
  },
  {
    title: 'SEO',
    intro: 'What the audit checks, what AI helps with and what nobody can promise.',
    items: [
      {
        q: 'Do you guarantee rankings on Google?',
        a: 'No. Nobody honestly can. We give you the crawl evidence, prioritised fixes, keyword tracking and Search Console data so you can make informed decisions and measure the effect over time.',
      },
      {
        q: 'What does a technical audit look at?',
        a: 'Crawling all your pages, broken links, missing or duplicate metadata, heading structure, sitemap validity, performance audits, Core Web Vitals and keyword positions. Results are presented as a prioritised list rather than a wall of data.',
      },
      {
        q: 'Do I have to connect Google Search Console?',
        a: 'No, but it makes the SEO workspace far more useful. You authorise access through Google OAuth, then see impressions, clicks, CTR, average position, indexing information and search history for the properties you connect.',
      },
      {
        q: 'Will AI write content and publish it for me?',
        a: 'AI generates drafts — titles, meta descriptions, FAQs, structured data, outlines, keyword and content-gap suggestions — built from your own business information. Nothing goes live until you review and approve it, and every plan has a clear monthly generation quota.',
      },
      {
        q: 'Will a crawl slow down my site or dashboard?',
        a: 'No. Crawls, audits and generation jobs run in the background with status tracking and retries. They never block your dashboard or your visitors.',
      },
    ],
  },
  {
    title: 'Ads & the wallet',
    intro: 'How campaigns are built, reviewed, paid for and accounted for.',
    items: [
      {
        q: 'How do ad campaigns get built?',
        a: 'In three stages: choose your objective and offer; set your audience, country and budget; then review your landing page and generated creatives. All charges and your estimated net advertising budget are shown before you pay anything.',
      },
      {
        q: 'What is the ad wallet?',
        a: 'A prepaid balance that belongs only to advertising. Deposits, payment fees, platform fees, campaign allocations, spending, refunds and credits each create an immutable ledger entry, so every shilling is traceable and reconcilable.',
      },
      {
        q: 'Does my subscription pay for ads?',
        a: 'No. Subscription money and ad wallet funds are kept completely separate. A lapsed wallet never pauses your website, and a lapsed subscription never touches your ad balance.',
      },
      {
        q: 'Which creative sizes are supported?',
        a: 'The banner studio renders 300 × 250, 300 × 600 and 728 × 90 creatives from your brand colours, logo, headline, description and call to action.',
      },
      {
        q: 'Which ad networks can I use?',
        a: 'Advertising providers sit behind an independent adapter interface. Bitmedia is the first network we support, and additional networks can be added without rebuilding the rest of the platform.',
      },
      {
        q: 'What is the compliance review?',
        a: 'Before a campaign launches, we review the product being advertised, the destination website, the creative, any financial claims, the target country and the network’s own restrictions. Campaigns that are rejected or not yet reviewed never launch automatically.',
      },
    ],
  },
  {
    title: 'Billing & payments',
    intro: 'Paystack, M-Pesa, receipts and what happens when you cancel.',
    items: [
      {
        q: 'How can I pay?',
        a: 'Subscriptions are billed in Kenyan shillings through Paystack, with cards and M-Pesa supported. Where recurring mobile-money authorisation is unavailable, we guide you through a manual M-Pesa renewal before your plan renews.',
      },
      {
        q: 'Is annual billing cheaper?',
        a: 'Yes. Annual plans save the equivalent of two months (about 20%) compared with paying monthly, and they are billed once per year.',
      },
      {
        q: 'Can I cancel at any time?',
        a: 'Yes. Cancelling stops future billing and your plan stays active until the end of the period you have paid for. After that, the standard grace period and pause rules apply — nothing is deleted.',
      },
      {
        q: 'What do I receive as proof of payment?',
        a: 'Every subscription charge and wallet top-up appears in your billing history with a receipt. Payment webhooks are verified and processed idempotently, so a retried callback never charges or credits twice.',
      },
      {
        q: 'Are domains included in my plan?',
        a: 'Custom domain connection is included from Growth upward. Registering or renewing a domain through us is billed separately at its registration cost, and you can also point a domain you already own.',
      },
    ],
  },
  {
    title: 'Trust & security',
    intro: 'Isolation, roles, credentials and the data that belongs to you.',
    items: [
      {
        q: 'Is my data separated from other customers?',
        a: 'Yes. Every website, audit, campaign and wallet belongs to your organization. Permissions are enforced on the server for every read and write, and a client-supplied organization identifier is never trusted on its own.',
      },
      {
        q: 'Can I invite teammates?',
        a: 'Yes. Organizations support owner, administrator, editor and analyst roles, so people can be given exactly the access they need — and nothing more.',
      },
      {
        q: 'How are integration credentials protected?',
        a: 'Third-party keys and tokens are stored encrypted on the server and never exposed in frontend code. Incoming webhooks are verified by signature, and integration health is visible in one place.',
      },
      {
        q: 'Can I take my content with me?',
        a: 'Your content, media and domain are yours. You can export your website content, and your domain can be transferred away if you leave. Templates and the platform remain licensed to MesoflixLabs.',
      },
    ],
  },
]
