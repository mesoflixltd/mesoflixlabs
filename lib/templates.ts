export type TemplateCategory =
  | 'Agency'
  | 'Education'
  | 'Coaching'
  | 'Creator'
  | 'Affiliate'
  | 'Business'

export type Template = {
  slug: string
  name: string
  tag: string
  category: TemplateCategory
  featured?: boolean
  tagline: string
  description: string
  longDescription: string[]
  chips: string[]
  url: string
  pages: { name: string; summary: string }[]
  sections: string[]
  palette: { name: string; hex: string }[]
  bestFor: string[]
}

export const TEMPLATE_CATEGORIES: ('All' | TemplateCategory)[] = [
  'All',
  'Agency',
  'Education',
  'Coaching',
  'Creator',
  'Affiliate',
  'Business',
]

export const TEMPLATES: Template[] = [
  {
    slug: 'marketing-agency',
    name: 'Marketing Agency Starter',
    tag: 'Featured starter',
    category: 'Agency',
    featured: true,
    tagline: 'Win trust before the first call.',
    description:
      'A confident agency site with services, case studies, team and a lead capture flow — the first MesoflixLabs Studio starter.',
    longDescription: [
      'Built as the flagship MesoflixLabs starter, this template gives a marketing agency everything it needs to look established from day one: a sharp positioning statement, clear service pages, proof in the form of case studies, and a lead journey that ends in a booked call.',
      'Every section is structured, so you edit words, images and brand colours without breaking the layout. The page set follows how real prospects decide — work, services, proof, people, then contact — with a consistent call to action on every page and SEO fields wired into each one.',
    ],
    chips: ['8 pages', '11 sections', 'Case studies', 'Lead form'],
    url: 'aurora.mesoflixlabs.com',
    pages: [
      { name: 'Home', summary: 'Hero, services overview, results, featured case studies, testimonials and lead form.' },
      { name: 'Services', summary: 'What you do, who it is for, how engagements work and what is included.' },
      { name: 'Service detail', summary: 'Problem, deliverables, proof, common questions and a clear next step.' },
      { name: 'Case studies', summary: 'A filterable grid of client results with headline outcomes.' },
      { name: 'Case study', summary: 'The challenge, the approach, the result and a client quote.' },
      { name: 'About', summary: 'Your story, operating principles and the numbers behind the studio.' },
      { name: 'Team', summary: 'People grid with roles, short bios and links.' },
      { name: 'Contact', summary: 'Enquiry form, availability and what happens after you get in touch.' },
    ],
    sections: [
      'Hero with dual call to action',
      'Client logo strip',
      'Services grid',
      'Results and metrics',
      'Case study cards',
      'Testimonial quotes',
      'Team grid',
      'Process timeline',
      'FAQ accordion',
      'Lead capture form',
      'Footer with sitemap',
    ],
    palette: [
      { name: 'Ink', hex: '#191411' },
      { name: 'Paper', hex: '#F2ECE1' },
      { name: 'Clay orange', hex: '#E8632C' },
      { name: 'Stone', hex: '#C9BFAE' },
    ],
    bestFor: ['Marketing agencies', 'Brand studios', 'Growth consultancies'],
  },
  {
    slug: 'trading-mentor',
    name: 'Trading Mentor',
    tag: 'Education',
    category: 'Education',
    tagline: 'Teach the market with receipts, not hype.',
    description:
      'Built for trading educators: course modules, a daily desk rhythm and room for results that stay compliant.',
    longDescription: [
      'This template is designed for trading mentors and market educators who want to look credible and calm in an industry full of noise. It leads with evidence — a clear curriculum, a daily desk schedule and a space for student outcomes — while keeping risk and compliance notes visible.',
      'The structure works as a course sales page and a community home at the same time. Any broker or partner connection stays optional, so you can run the site without it.',
    ],
    chips: ['6 pages', 'Course modules', 'Live desk', 'Booking'],
    url: 'desk.mesoflixlabs.com',
    pages: [
      { name: 'Home', summary: 'Hero, proof strip, curriculum snapshot and live desk rhythm.' },
      { name: 'Course', summary: 'Modules, lessons, outcomes and what is included.' },
      { name: 'Live desk', summary: 'Weekly schedule, session format and how to join.' },
      { name: 'Results', summary: 'Student outcomes with a visible risk disclaimer.' },
      { name: 'About', summary: 'Mentor story, approach and market experience.' },
      { name: 'Book a call', summary: 'Application form and next steps before joining.' },
    ],
    sections: [
      'Hero with proof strip',
      'Market chart highlights',
      'Course modules',
      'Live desk schedule',
      'Risk and compliance note',
      'Student outcomes',
      'Booking form',
      'FAQ accordion',
    ],
    palette: [
      { name: 'Espresso', hex: '#16110D' },
      { name: 'Cream', hex: '#F7EEE3' },
      { name: 'Clay orange', hex: '#FF7A3F' },
      { name: 'Signal teal', hex: '#3ECBB5' },
    ],
    bestFor: ['Trading educators', 'Market analysts', 'Finance coaches'],
  },
  {
    slug: 'coach-consultant',
    name: 'Coach & Consultant',
    tag: 'Coaching',
    category: 'Coaching',
    tagline: 'A calm, high-trust site for one-to-one expertise.',
    description:
      'A calm, high-trust layout for coaches and consultants — offer, process, proof and one obvious next step.',
    longDescription: [
      'Coaching is sold on trust, and this template is built to earn it quietly. A single clear promise, a short explanation of how you work, session formats and a handful of honest testimonials lead to one obvious action: booking a discovery call.',
      'The warm, editorial layout suits practitioners who want to feel established rather than salesy, and every block can be reordered or removed in Studio to match your process.',
    ],
    chips: ['6 pages', 'Offer blocks', 'Booking CTA', 'FAQ'],
    url: 'nia.mesoflixlabs.com',
    pages: [
      { name: 'Home', summary: 'Promise, offer overview, process and booking CTA.' },
      { name: 'Services', summary: 'Programmes, session formats, pricing guidance and inclusions.' },
      { name: 'About', summary: 'Background, credentials and coaching philosophy.' },
      { name: 'Testimonials', summary: 'Client stories grouped by outcome.' },
      { name: 'FAQ', summary: 'Answers about sessions, commitment and confidentiality.' },
      { name: 'Contact', summary: 'Discovery call request form with availability.' },
    ],
    sections: [
      'Hero with booking CTA',
      'Offer blocks',
      'Process steps',
      'Session formats',
      'Testimonials',
      'FAQ accordion',
      'Discovery call form',
    ],
    palette: [
      { name: 'Forest', hex: '#17352C' },
      { name: 'Oat', hex: '#F1EBDF' },
      { name: 'Terracotta', hex: '#C65F3A' },
    ],
    bestFor: ['Business coaches', 'Consultants', 'Advisors & mentors'],
  },
  {
    slug: 'course-creator',
    name: 'Course Creator',
    tag: 'Courses',
    category: 'Education',
    tagline: 'Sell your course with a page that explains the transformation.',
    description:
      'A bright, structured layout for course creators: curriculum, outcomes, pricing and a clear enrolment path.',
    longDescription: [
      'Course buyers need to see the path before they pay. This template lays out outcomes first, then the curriculum module by module, then the instructor, price and guarantees — so visitors can picture themselves finishing the course.',
      'It is equally comfortable as a live-cohort landing page or a self-paced course storefront, with an enrolment form, FAQ and student stories ready to fill in.',
    ],
    chips: ['6 pages', 'Curriculum', 'Pricing card', 'Enrol form'],
    url: 'offerlab.mesoflixlabs.com',
    pages: [
      { name: 'Home', summary: 'Outcome-led hero, curriculum preview, pricing and enrolment CTA.' },
      { name: 'Curriculum', summary: 'Modules, lessons, duration and downloadable outline.' },
      { name: 'Instructor', summary: 'Bio, results, past students and a personal invitation.' },
      { name: 'Pricing', summary: 'One or more options, what is included and refund guidance.' },
      { name: 'FAQ', summary: 'Access length, cohort dates, support and payment answers.' },
      { name: 'Enrol', summary: 'Enrolment form with plan selection and confirmation steps.' },
    ],
    sections: [
      'Hero with enrolment CTA',
      'Outcomes grid',
      'Curriculum accordion',
      'Instructor bio',
      'Pricing card',
      'Student stories',
      'FAQ accordion',
      'Enrol form',
    ],
    palette: [
      { name: 'Ink', hex: '#1D1812' },
      { name: 'Butter', hex: '#FFE7AD' },
      { name: 'Deep teal', hex: '#0E8F80' },
    ],
    bestFor: ['Course creators', 'Cohort educators', 'Workshop hosts'],
  },
  {
    slug: 'affiliate-hub',
    name: 'Affiliate Review Hub',
    tag: 'Affiliate',
    category: 'Affiliate',
    tagline: 'Review pages that earn trust before they earn a click.',
    description:
      'For affiliate marketers: comparison tables, honest review scores and disclosure built into every section.',
    longDescription: [
      'Affiliate growth comes from trust, so this template is organized around transparent reviews: scores with a stated method, comparisons that are easy to skim, and disclosure placed where readers actually see it.',
      'Every review page is built from the same structured sections — verdict, pros and cons, pricing and alternatives — so you can publish a new review in minutes without writing code.',
    ],
    chips: ['5 pages', 'Compare table', 'Rating cards', 'Disclosures'],
    url: 'stackwise.mesoflixlabs.com',
    pages: [
      { name: 'Home', summary: 'Featured picks, rating cards and latest reviews.' },
      { name: 'Reviews', summary: 'A filterable library of reviews by category and score.' },
      { name: 'Compare', summary: 'Side-by-side comparison table of shortlisted tools.' },
      { name: 'Resources', summary: 'Buyer guides, templates and a newsletter sign-up.' },
      { name: 'About', summary: 'How testing works and how the site earns money.' },
    ],
    sections: [
      'Hero with featured picks',
      'Rating cards',
      'Comparison table',
      'Review summary',
      'Disclosure bar',
      'Newsletter form',
      'FAQ accordion',
    ],
    palette: [
      { name: 'Deep teal', hex: '#0F3D3A' },
      { name: 'Paper', hex: '#F6F1E6' },
      { name: 'Gold', hex: '#E0A63C' },
    ],
    bestFor: ['Affiliate marketers', 'Review publishers', 'Niche site owners'],
  },
  {
    slug: 'creator-portfolio',
    name: 'Creator Portfolio',
    tag: 'Portfolio',
    category: 'Creator',
    tagline: 'A portfolio that turns attention into work.',
    description:
      'A personality-forward layout for content creators and freelancers: selected work, services, rates and a simple contact path.',
    longDescription: [
      'Designed for creators who are more than a logo grid, this template puts a point of view first. A bold introduction, a curated work wall, services with starting rates and a short about section do the selling before a call even happens.',
      'It stays light enough for a personal brand but structured enough to grow into a small studio — add team members and more case studies without changing the layout.',
    ],
    chips: ['5 pages', 'Work grid', 'Rate card', 'Contact'],
    url: 'maya.mesoflixlabs.com',
    pages: [
      { name: 'Home', summary: 'Personal intro, selected work, services and availability.' },
      { name: 'Work', summary: 'A filterable grid of projects with short project pages.' },
      { name: 'Services', summary: 'Packages, starting rates and how a project runs.' },
      { name: 'About', summary: 'Story, experience, press mentions and clients.' },
      { name: 'Contact', summary: 'Project enquiry form with budget and timeline fields.' },
    ],
    sections: [
      'Hero with availability chip',
      'Work grid',
      'Services and rates',
      'Client logos',
      'About and press',
      'Contact form',
    ],
    palette: [
      { name: 'Ink', hex: '#241812' },
      { name: 'Blush', hex: '#F6E5DA' },
      { name: 'Clay orange', hex: '#E2561C' },
    ],
    bestFor: ['Content creators', 'Freelance designers', 'Photographers'],
  },
  {
    slug: 'local-business',
    name: 'Local Business',
    tag: 'Local',
    category: 'Business',
    tagline: 'A neighbourhood business that looks open for business.',
    description:
      'For local shops and service businesses: menu or services, hours, location and an order or booking call to action.',
    longDescription: [
      'Local customers decide quickly: what do you offer, are you open, and where are you? This template answers those three questions above the fold, then backs them up with products or services, prices, reviews and a simple contact form.',
      'It is quick to update from a phone, so a change in hours or a new seasonal offer can go live in a couple of taps.',
    ],
    chips: ['5 pages', 'Menu cards', 'Hours card', 'Order CTA'],
    url: 'tembo.mesoflixlabs.com',
    pages: [
      { name: 'Home', summary: 'Hero with order CTA, menu highlights, reviews and location card.' },
      { name: 'Services', summary: 'Products or services with photos, descriptions and prices.' },
      { name: 'Pricing', summary: 'Price list grouped by category with seasonal notes.' },
      { name: 'Reviews', summary: 'Customer reviews and community mentions.' },
      { name: 'Visit', summary: 'Hours, directions, parking notes and a contact form.' },
    ],
    sections: [
      'Hero with order CTA',
      'Menu or service cards',
      'Price list',
      'Customer reviews',
      'Hours and location card',
      'Map block',
      'Contact form',
    ],
    palette: [
      { name: 'Forest', hex: '#173528' },
      { name: 'Cream', hex: '#F4EEDF' },
      { name: 'Harvest gold', hex: '#F0B95A' },
    ],
    bestFor: ['Cafés & shops', 'Salons & studios', 'Local service businesses'],
  },
]

export function getTemplate(slug: string) {
  return TEMPLATES.find((template) => template.slug === slug)
}
