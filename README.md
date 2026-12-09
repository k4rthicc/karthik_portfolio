# Karthik Anand: portfolio

Next.js 15 · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis. The plan behind the site is in [docs/PORTFOLIO_PLAN.md](docs/PORTFOLIO_PLAN.md).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run lint         # type check
```

## Where to edit

| What | File |
|---|---|
| Name, links, hero, KPIs, story, journey, skills | `src/content/site.ts` |
| Case studies | `src/content/projects.ts` |
| Articles (blog CMS) | `content/writing/*.md`: add a file to add a post |
| Contact section copy | `src/components/contact/content.ts` |
| Colours and type | `src/app/globals.css` (`:root` and `[data-theme='dark']`) |

`TBD:` values show on the page as dashed "+ add number" chips until you replace them.

## Before you publish

- [ ] Email, LinkedIn, GitHub and domain in `src/content/site.ts` (they are placeholders now)
- [ ] `public/resume.pdf` (the résumé buttons link to it)
- [ ] City and time zone in `src/components/contact/content.ts`
- [ ] Rewrite the DRAFT copy and fill every `TBD:` number with real figures
- [ ] Replace the stand-in portrait (below)
- [ ] Finish the articles and set `draft: false`
- [ ] Optional: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` for analytics; a newsletter endpoint for the postcard form (it's front-end only now)

## The portrait

The hero face is the stand-in cartoon from the starting build (`public/faces/`, 14 expressions). To use your own, make 14 matching 1024×1024 transparent WebP cut-outs with the same names and framing. Then re-measure the landmarks in `rig` (`src/components/hero/faces.ts`) on your images.
