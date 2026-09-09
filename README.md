# Blue Creative website

Next.js (App Router) + Tailwind CSS v4 rebuild of https://bluecreativeus.com, migrated off Framer.

## Develop

```bash
npm install
npm run dev
```

## Content

Everything editable lives in `src/content/`:

- `site.ts` – nav, contact details, services, workflow, stats, testimonials, pricing, FAQ
- `projects.ts` – case studies (cards + detail pages)
- `blog-posts.json` – blog posts (HTML body), `blog.ts` – helpers
- images under `public/images` and client logos under `public/logos`

## Contact form

`/api/contact` emails every "Get My FREE Audit" submission to `CONTACT_TO` (default info@bluecreativeus.com).
Configure ONE provider in `.env.local` (see `.env.example`):

- **SMTP** (`SMTP_HOST/USER/PASS`) – e.g. a Google Workspace app password for info@bluecreativeus.com, or
- **Resend** (`RESEND_API_KEY`).

Without either, submissions are only logged server-side.

## Deploy

Static-friendly; deploys to Vercel with zero config (`vercel`), or any Node host with `npm run build && npm start`.
