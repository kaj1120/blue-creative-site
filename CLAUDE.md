# Blue Creative website

The company site, https://bluecreativeus.com, rebuilt from Framer as a
Next.js app. Two partners edit it, each with Claude Code, through the shared
GitHub repo `kaj1120/blue-creative-site`. Pushing `main` deploys production.

**This repository is public.** Anyone can read every file and every commit.

## Stack and commands

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4. Node 20+.

```bash
npm install
npm run dev              # http://localhost:3000 (the launch config uses 3011)
npx tsc --noEmit && npm run build   # run before every commit
```

## Where things are

| Change | File |
| --- | --- |
| Nav, contact details, services, features, workflow, stats, team, testimonials, pricing, FAQ, footer | `src/content/site.ts` |
| Case study pages (`/projects/<slug>`): hero, meta, every content block | `src/content/cases.ts` |
| Case list cards (`/projects`) and the home carousel | `src/content/projects.ts` |
| Blog posts (HTML body per post) | `src/content/blog-posts.json` |
| Image dimensions map used for `width/height` | `src/content/case-images.json` |
| Case images, blog images, client logos | `public/images/cases`, `public/images`, `public/logos` |
| Legal pages | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |
| Global styles, type scale (`t-h1` … `t-p`), colour tokens, animations | `src/app/globals.css` |

Sections of the home page are one component each in `src/components/home/`.
Case-study block renderers live in `src/components/case/` (`CaseParts.tsx`
maps a block `type` to markup; `CaseClient.tsx` has the interactive ones:
the auto-scrolling browser frame, the phone grid, the live-embed toggle).

## Rules

1. **Content edits go in `src/content/`, not in components.** A copy change,
   a new testimonial, a price, a new case block: it is data. Touch a
   component only when the layout itself must change.
2. **Adding an image**: put it under `public/images/...`, then add its pixel
   size to `src/content/case-images.json` (`"name.jpg": [width, height]`).
   Site screenshots are 2× captures (2880 px wide for full-width frames,
   1600 px wide for the long scrolling pages); crop on section boundaries with
   breathing room, never through a card or a button.
3. **Typography and spacing mirror the original Framer site.** Use the
   `t-*` classes and the colour tokens from `globals.css`; do not hard-code
   font sizes or hex colours in components. When unsure how something
   should look, compare with https://bluecreativeus.com.
4. **Animations** are `Reveal` / `RevealWords` (scroll-in), the `.marquee`
   tickers, `.page-slide` on detail pages, `HeroTags` (Matter.js physics).
   Keep them; do not add animation libraries.
5. **Nothing private goes in this repo, ever.** It is public. No API keys
   or passwords, no `.env` files (they are git-ignored), no client contracts,
   prices quoted to clients, invoices, internal notes or personal contact
   details. Only what the website itself shows. A secret pushed by mistake
   stays readable in history: rotate it immediately, then remove it. The
   contact form (`src/app/api/contact/route.ts`) reads `RESEND_API_KEY` and
   `CONTACT_TO` from Vercel's project environment variables.
6. Billing / invoicing has its own private repo,
   `kaj1120/blue-creative-invoice` (locally `~/Projects/blue-creative-invoice`).
   Nothing in this repo is about invoices.
7. **Commit email**: commits are public, so author emails must be GitHub
   no-reply addresses, not personal ones. Jasper's local config here uses
   `112519109+kaj1120@users.noreply.github.com`; both partners keep
   "Keep my email addresses private" on in GitHub → Settings → Emails so web
   merges use the no-reply address too.

## Working together (git)

Both partners can merge and deploy. Vercel's commit-author check only
applies to private repositories, so commits and merges by either partner
deploy normally.

- Start every session with `git pull --rebase origin main`.
- Small copy or content edits: commit on `main` and push.
- Anything larger (a new section, a layout change): work on a branch, open
  a PR, check the preview URL Vercel posts, then merge.
- Commit at the end of each round of work and push; a commit that only
  lives on one laptop is invisible to the other partner and to Vercel.
- Never run `vercel --prod` by hand. Production is whatever is on `main`.
- Pull requests from forks by people outside the team are not built until
  someone approves them in Vercel. Do not approve a fork PR from a stranger.

## Deploy

GitHub → Vercel is connected (project `blue-creative-site`, team owned by
Jasper).

- merge or push to `main` → production build → https://bluecreativeus.com
- push a branch / open a PR → preview deployment with its own URL

A build failure shows up on the commit in GitHub and in the Vercel
dashboard; `npm run build` locally reproduces it.

`kaj1120/blue-creative-site-private-archive` is the old private copy of this
repo, archived and read-only. Do not use it.
