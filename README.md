# Karthik Anand: portfolio

Next.js 15 · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis. The plan behind the site is in [docs/PORTFOLIO_PLAN.md](docs/PORTFOLIO_PLAN.md).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run lint         # type check
```

## Publish (GitHub Pages)

Every push to `main` builds the site and publishes it to **https://k4rthicc.github.io/karthik_portfolio/** (`.github/workflows/deploy.yml`).

One-time setup: the repository must be public (Pages is free for public repos), and under **Settings → Pages**, set **Source** to **GitHub Actions**.

To test the Pages build locally: `GITHUB_PAGES=true npm run build` writes the static site to `out/`.

## Where to edit

| What | File |
|---|---|
| Name, links, hero, KPIs, story, journey, skills | `src/content/site.ts` |
| Case studies | `src/content/projects.ts` |
| Articles (blog CMS) | `content/writing/*.md`: add a file to add a post |
| Contact section copy | `src/components/contact/content.ts` |
| Portrait expressions | `public/faces/*.webp` (originals in `d:/claude code/my-faces`); landmarks in `src/components/hero/faces.ts` |
| Colours and type | `src/app/globals.css` (`:root` and `[data-theme='dark']`) |

`TBD:` values show on the page as dashed "+ add number" chips until you replace them.

## Before you publish

- [ ] Email, LinkedIn, GitHub and domain in `src/content/site.ts` (they are placeholders now)
- [ ] `public/resume.pdf` (the résumé buttons link to it)
- [ ] City and time zone in `src/components/contact/content.ts`
- [ ] Rewrite the DRAFT copy and fill every `TBD:` number with real figures
- [ ] Finish the articles and set `draft: false`
- [ ] Optional: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` for analytics; a newsletter endpoint for the postcard form (it's front-end only now)
