# M2 Creative & Consulting — Portfolio

**Status:** Production
**Organization:** M2 Creative & Consulting
**Founder / Lead:** Mohamoud Mohamed Awaleh
**Positioning:** Strategic Digital Transformation • Creative Technology • Institutional Intelligence
**Location:** Hargeisa, Republic of Somaliland

## What is it?

The official portfolio and professional record of M2 Creative & Consulting and its founder, Mohamoud Mohamed Awaleh. It presents selected work for national institutions and public programmes, writing on design and public technology, and the practice's capabilities and approach.

## Why does it exist?

To give M2 one authoritative, evidence-minded public surface — instead of scattered profiles — and to make the practice's identity, work and claims verifiable in one place.

## What works

- Homepage: positioning, profile, about, work process, selected projects, design showcase, publications, writing, capabilities, clients, testimonials and contact.
- Paginated indexes: `/portfolio`, `/blog` and `/sitemap` with `?page=` navigation.
- Case studies and articles, each with its own route and metadata.
- Machine-readable outputs: `/sitemap.xml`, `/robots.txt` and `/identity.json`.
- Accessible navigation (skip link, `aria-current`, keyboard focus states) and reduced-motion support.

## Identity registry (single source of truth)

`m2-identity.json` is the canonical M2 identity registry: organization name, founder, positioning, principles, links, brand palette, typography and documentation standards. The site reads it through `lib/identity.ts`, so metadata, footer, hero, profile card and page titles cannot drift apart.

- Source: [`m2-identity.json`](./m2-identity.json)
- Public endpoint: [`/identity.json`](https://m2awaleh.vercel.app/identity.json)
- Never hard-code an M2 URL or canonical name in a new component — read it from the registry.

## Technology

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 3 with shadcn/ui and Radix primitives
- lucide-react icons
- next/font: Lexend (headings) and Krub (body)

## Run locally

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
```

## Structure

```text
app/                 routes, metadata, sitemap, robots, identity.json endpoint
components/          page sections and UI primitives
lib/identity.ts      typed access to the M2 identity registry
lib/site.ts          site configuration and destination index
lib/content.ts       projects, case studies and writing
lib/pagination.ts    pagination helpers
public/              images and static assets
m2-identity.json     M2 canonical identity registry
```

## Links

- Website: https://m2awaleh.vercel.app
- GitHub: https://github.com/mahmoudawaleh
- M2 on GitHub: https://github.com/m2creativeplus
- LinkedIn: https://linkedin.com/in/mahmoudawaleh

---

**M2 Creative & Consulting**
Strategic Digital Transformation • Creative Technology • Institutional Intelligence
Republic of Somaliland

**Design is Policy. | Build > Plan.**

© 2026 M2 Creative & Consulting. All rights reserved.
