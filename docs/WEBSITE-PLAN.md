# MyMark.Business Website Plan

## Brand direction

An enterprise-grade, confident, approachable business software company. Use the quality bar of leading enterprise SaaS websites for clarity, hierarchy, interaction polish, and product storytelling, while maintaining a recognizably original MyMark identity.

Suggested visual direction:
- Deep navy / ink for authority
- Bright blue as the primary action color
- Warm neutral backgrounds and restrained gradients
- Strong editorial typography and generous whitespace
- Product UI imagery and purposeful diagrams rather than generic stock photography
- Subtle motion with reduced-motion support

## Information architecture

- Home
- Platform
  - MyMark ecosystem
  - AI and automation
  - Integrations
  - Security and trust
- Products
  - MyCuRe
  - MyResoPlan
  - MySource
  - MyPulse
  - MySignal
  - MyVoice
- Solutions
  - Small and medium businesses
  - Enterprise
  - Retail and supermarkets
  - Education
  - Hospitality
  - Manufacturing
  - Service businesses
- Resources
  - Product demos
  - Insights
  - Documentation
  - Help centre
- Company
  - About
  - Contact
  - Careers
- Primary actions: Request a demo, Explore products, Sign in (only link to real application destinations once confirmed)

## Homepage narrative

1. Navigation with clear product and solutions mega-menus.
2. Hero: "One ecosystem. Every business possibility." Explain that MyMark connects customers, operations, revenue, procurement, intelligence, and conversations.
3. Product ecosystem overview for the six products.
4. Unified platform story showing how data and workflows connect.
5. Product experience section with real UI screenshots when available.
6. Industry-specific use cases.
7. AI and automation capabilities with grounded, demonstrable claims only.
8. Security, privacy, and trust content based on verified implementation facts.
9. Company story and final demo/contact CTA.
10. Comprehensive footer with legal and contact links.

## Technical architecture

- Next.js App Router, React, TypeScript
- Tailwind CSS and shadcn/ui
- Prefer server components; use client components only for real interaction.
- CMS integration can be added when editorial publishing needs justify it.
- Lead forms must have server-side validation, spam protection, and a defined destination before launch.
- Analytics should be consent-aware and configured with a documented privacy notice.
- Deploy through Vercel connected to GitHub. DNS remains managed at the domain registrar.

## Quality gates

- Mobile-first responsive behavior
- Keyboard navigation and visible focus states
- Accessible labels, contrast, semantic landmarks, and reduced motion
- Metadata, canonical URLs, Open Graph, sitemap, robots.txt, structured data where appropriate
- Optimized images and fonts; monitor Core Web Vitals
- No invented customer logos, testimonials, certifications, uptime figures, security claims, or product capabilities
- No broken links, placeholder CTAs, or fake sign-in destinations
- Production build and route checks before launch

## Domain and deployment

Primary domain: https://www.mymark.business
Apex domain: https://mymark.business

Recommended hosting: Vercel. Configure both domain variants in the Vercel project and choose one canonical host with a redirect from the other. Do not change registrar nameservers or DNS records until Vercel provides the exact records for this project.

## Current status

Planning document only. Confirm product destinations, approved brand assets, contact details, and any existing application screenshots before production launch.
