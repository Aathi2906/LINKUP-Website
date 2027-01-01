# LINKUP Digital Solutions

A responsive company website built with Next.js App Router, React, TypeScript, Tailwind CSS and Motion. The visual system is implemented with project-owned components and CSS tokens; no external component service or paid service is required.

## Local development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Project commands

- `pnpm dev` — local development server
- `pnpm lint` — ESLint checks
- `pnpm typecheck` — TypeScript checks
- `pnpm build` — production build
- `pnpm start` — serve the production build locally

## Contact configuration

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_CONTACT_EMAIL` — email recipient for the enquiry form. When set, submission opens a prefilled email draft for the visitor to review and send.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — business number in international format. When set, the WhatsApp chat link appears.

Until these business contact details are supplied, the form copies a clearly labelled, ready-to-send enquiry instead of claiming delivery, and the WhatsApp link stays hidden.

## Site structure

- `src/app` — route, metadata, global styles and route states
- `src/components` — navigation, theme, motion reveal, hero visual and enquiry form
- `public` — lightweight brand assets

Portfolio pieces are labelled demonstration concepts. No client names, testimonials, outcomes or statistics are invented.
