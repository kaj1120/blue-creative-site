# Blue Creative website

The company site, https://bluecreativeus.com, rebuilt from Framer as a
Next.js app. Two partners edit it, each with Claude Code, through the shared
GitHub repo `kaj1120/blue-creative-site`. Pushing `main` deploys production.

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
5. **No secrets in the repo.** `.env*` is git-ignored. The contact form
   (`src/app/api/contact/route.ts`) reads `SMTP_*` or `RESEND_API_KEY` from
   the environment; on Vercel these are project environment variables. With
   none set the form only logs submissions server-side.
6. Billing / invoicing has its own repo, `kaj1120/blue-creative-invoice`
   (locally `~/Projects/blue-creative-invoice`). Nothing in this repo is
   about invoices.

## Working together (git)

Vercel (Pro team, owner Jasper / GitHub `kaj1120`) only deploys commits
whose **author** is a member of the Vercel team. Jasper is the only member,
so production must always be an owner-authored commit. The workflow that
satisfies this:

- **Mike (`miketjyang-jpg`) never pushes to `main`.** Every change goes on a
  branch and becomes a pull request. Preview deployments for the branch work
  as usual. Pushing to `main` directly would be blocked by Vercel, not
  deployed.
- **Jasper merges the PR** on GitHub with "Merge pull request" (the repo
  only allows merge commits; squash and rebase are disabled). The merge
  commit is authored by Jasper, so Vercel deploys it to production.
- Jasper's own small edits can be committed on `main` and pushed directly.
- Start every session with `git pull --rebase origin main`.
- Commit at the end of each round of work and push; a commit that only
  lives on one laptop is invisible to the other partner and to Vercel.
- Never run `vercel --prod` by hand. Production is whatever is on `main`.

## Deploy

GitHub → Vercel is connected (project `blue-creative-site`).

- merge (or push) to `main` as Jasper → production build →
  https://blue-creative-site.vercel.app
- push a branch / open a PR → preview deployment with its own URL
- a commit by anyone who is not a Vercel team member → Vercel marks it
  BLOCKED ("Git author must have access"); fix by having Jasper merge it

A build failure shows up on the commit in GitHub and in the Vercel
dashboard; `npm run build` locally reproduces it.
