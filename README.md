Freelance portfolio site (Next.js 16 + TypeScript + Tailwind CSS v4).

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Before publishing — replace placeholder content

- **`lib/site-config.ts`** — social/profile links (`socialLinks`) are placeholders (`href: "#"`). Add your real Upwork, Malt, GitHub, and LinkedIn URLs.
- **`lib/projects.ts`** — the three case studies are illustrative samples. Replace `problem` / `solution` / `result` / `tech` / `href` with your real projects, and swap in real metrics.
- **`app/layout.tsx`** — update `metadataBase` to your real domain once you have one.

## Contact form setup

The contact form (`components/contact-form.tsx`) posts to `app/api/contact/route.ts`, which sends email via the [Resend](https://resend.com) HTTP API. Copy `.env.example` to `.env.local` and fill in:

- `RESEND_API_KEY` — from your Resend dashboard.
- `CONTACT_FROM_EMAIL` — a sender address on a domain you've verified with Resend.
- `CONTACT_TO_EMAIL` — optional, defaults to the email in `lib/site-config.ts`.

Until these are set, the form will show a friendly error asking visitors to email you directly — it won't crash the app.

## Stack notes

This project runs on Next.js 16 (App Router, Turbopack by default). See `node_modules/next/dist/docs/app/getting-started/` for framework docs specific to this version if you extend it.
