# Karthik Anand: portfolio plan

The site in this folder implements this plan. This document is the thinking behind it.

**Positioning:** a product-minded IAM engineer who already ships AI products. The goal is that a hiring manager at Okta, Microsoft or CrowdStrike decides within 30 seconds: *this person can be an AI PM in identity security.*

---

## 1. Sitemap

```
/                         Home (single long page)
├─ #impact                KPI counters
├─ #about                 Story: PhishShield → … → Product
├─ #work                  Case studies (filterable)
├─ #journey               Experience timeline (scroll-drawn)
├─ #thinking              Product teardowns & analyses
├─ #skills                Skills by category
├─ (branding band)        "Building at the intersection of AI, Identity, and Product."
├─ #writing               Latest essays
└─ #contact               Drop a line (contact + newsletter)
/projects                 All case studies, filterable
/projects/[slug]          Case study detail (×6)
/writing                  All writing: teardowns + essays
/writing/[slug]           Article (Markdown)
/resume.pdf               Résumé download
/sitemap.xml, /robots.txt SEO
```

## 2. Information architecture

Ordered by what a recruiter needs to believe, in order:

| Order | Question in the recruiter's head | Answered by |
|---|---|---|
| 1 | Who is this, and is it memorable? | Hero: name, positioning line, the stretchable face |
| 2 | Has he had real impact? | Impact: six numbers, each tied to a source |
| 3 | Why product, why now? | About: an eight-step story |
| 4 | Can he do PM work? | Case studies: problem, users, discovery, decisions, results |
| 5 | Is the trajectory credible? | Journey: six stops drawn on scroll |
| 6 | Does he think like a PM? | Teardowns of Entra ID and Okta, plus analyses |
| 7 | What's the toolkit? | Skills: Product, AI, Cybersecurity, Technical |
| 8 | How do I reach him? | Contact: email, LinkedIn, GitHub, newsletter |

Content model: `src/content/site.ts` (home copy), `src/content/projects.ts` (case studies), `content/writing/*.md` (articles), `src/components/contact/content.ts` (contact section).

## 3. UX wireframe descriptions

- **Hero (one viewport).** A giant fitted "HEY, I'M KARTHIK" runs edge to edge with a mustard marker on the name. A cobalt disc holds a cartoon bust whose hair breaks over the type. Visitors can grab and stretch the face; the mood meter reacts. Left: kicker, positioning headline, subheadline. Right: mood meter, then three CTAs. Below: an "Experience across" wordmark strip.
- **Impact.** A 3×2 grid of hairline-divided tiles. Each tile has a big counting number, a label and a mono source line.
- **About.** Two columns. Left (sticky): the headline with its one serif word "why", plus an intro. Right: a vertical eight-step story on a hairline track; the final step is filled in the accent colour.
- **Case studies.** Filter pills (All, AI agents, Automation, Governance) with counts. The featured card is full width, with metrics and an agent-console mock-up. The other cards sit in a three-column grid, each showing one metric or a "+ add number" placeholder chip.
- **Journey (the scroll moment).** The stage pins for 420svh while a route from VIT to AI Product Manager draws itself leg by leg. A marker rides the line, the stop counter and readout tick, and the caption below swaps at each stop. On phones the route zig-zags upward.
- **Teardowns.** A 2×2 card grid with category badge, draft badge, title, summary and read time.
- **Skills.** Four cards, each holding pill chips.
- **Branding band.** Full-width statement type with the serif accent word "Identity".
- **Writing.** Editorial rows: category, title and summary, read time.
- **Contact.** A light or dark column (pitch, CTA, link index) beside a dark mesh-gradient panel. The panel holds the email with a copy button, a postcard newsletter, and a giant "Drop a line." with an inspect mode on hover.
- **Case study page.** Title block (badges, role, stack), product view (console plus results), then numbered blocks: Problem, Why it mattered, Users, Discovery, Product thinking, Design decisions, Workflow, Architecture diagram, Results, Lessons learned. Ends with a next-case-study card and the footer.

## 4. Component hierarchy

```
RootLayout
├─ SmoothScroll (Lenis, single loop)
├─ SiteHeader (nav, theme toggle)
└─ main
   ├─ Home
   │  ├─ Hero ─ FaceCanvas (WebGL2 engine) · MoodMeter · CTAs · wordmark strip
   │  ├─ Kpis ─ Counter ×6
   │  ├─ Story
   │  ├─ ProjectGrid ─ filter · Card ×6 (featured ─ AgentConsole)
   │  ├─ Journey (drawn SVG, scroll-driven)
   │  ├─ PostCards (teardowns)
   │  ├─ Skills
   │  ├─ Branding
   │  ├─ PostCards row (essays)
   │  └─ ContactSection ─ MagneticButton · WriteToUs · Postcard · Mist (WebGL2) · HelloInspector
   ├─ /projects/[slug] ─ AgentConsole · ArchitectureDiagram · Block ×n · PageFoot
   └─ /writing/[slug] ─ Markdown article · PageFoot
Shared: Reveal (Framer Motion), SectionHead, ui/Button, ui/Badge, Tbd
```

## 5. Page layouts

- **Grid:** content max width 1320px, gutters `clamp(16px, 3vw, 40px)`, section padding `clamp(72px, 12vw, 160px)`.
- **Home:** full-bleed hero, then alternating contained sections. Journey and contact run full width.
- **Case study:** a 220px label column next to a ≤68ch body column. The architecture block spans the full width.
- **Article:** a single 760px column.

## 6. Copywriting

All live copy is in the content files listed in §2. The key lines are:

- **Hero:** "Turning security problems into AI products." / "IAM Engineer building AI-powered solutions that improve security operations, reduce friction, and scale enterprise identity governance."
- **About:** "An engineer who keeps asking *why*."
- **Journey:** "Six stops, one line."
- **Branding:** "Building at the intersection of AI, *Identity*, and Product."
- **Contact:** "Let's build what identity needs *next*."

Copy marked DRAFT (case-study detail, the story steps, the articles) was written from the brief. Rewrite it in your own words, and replace every `TBD:` value with a real number.

## 7. UI design system

- **Shape:** actions are pills (999px), cards are 28px, technical parts (badges, diagram nodes) are 4–6px.
- **Accent:** one hue only, cobalt. It marks working parts: the primary CTA, progress, active states, the serif accent word. Mustard is reserved for the name marker and the "TBD" chips.
- **Motion:** entrances use `cubic-bezier(0.16, 1, 0.3, 1)` over 0.8s; hovers take 200ms; filters use `cubic-bezier(0.2, 0.7, 0.1, 1)`. Scroll-driven motion (the Journey) is arithmetic on progress, never a timed transition. Everything respects `prefers-reduced-motion`.
- **Components:** shadcn/ui-style `Button` and `Badge` (cva + tailwind-merge), restyled with the site's tokens.

## 8. Colour palette

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `page` | `#0e1015` | `#e8ebf1` | Ground: tinted ink, not black |
| `ink` | `#eef0f5` | `#12141b` | Text |
| `mute` | ink at 60% | ink at 60% | Secondary text |
| `line` | ink at 15% | ink at 12% | Hairlines |
| `field` | `#171a21` | `#f6f7fa` | Cards, inputs |
| `disc` | `#2f4bf0` | `#2f4bf0` | The one accent |
| `sun` | `#f2b31b` | `#f2b31b` | Name marker, placeholders |

## 9. Typography

| Role | Family | Settings |
|---|---|---|
| Display | Satoshi 700–900 | Tracking −0.03 to −0.045em, line height 0.84–1 |
| Text and UI | Inter 400–600 | 15–17px, line height 1.5–1.65 |
| The serif word | Instrument Serif italic | One word per headline |
| Labels and readouts | JetBrains Mono 500 | Uppercase, tracking +0.12 to +0.16em, tabular numbers |

Scale: hero fitted to width; section heads `clamp(34px, 5vw, 64px)`; branding `clamp(38px, 6.6vw, 104px)`.

## 10. Implementation plan

**Done (this build):**
1. Next.js 15 App Router, TypeScript, Tailwind v4, Framer Motion, Lenis.
2. Otis hero and Drop a Line contact, ported with their WebGL engines unchanged.
3. Home sections, six case-study pages and a Markdown blog CMS.
4. SEO: metadata, Open Graph, JSON-LD `Person`, sitemap and robots. Draft posts are `noindex`.
5. Dark/light mode (dark by default, remembered), project filtering, KPI counters, the scroll-drawn timeline and analytics (Plausible, behind an environment variable).

**Before launch:**
1. Content: replace placeholders (email, LinkedIn, GitHub, domain, city and time zone) and add `public/resume.pdf`.
2. Truth pass: rewrite the DRAFT copy and fill every `TBD:` number.
3. Portrait: replace the stand-in cartoon with your own (see the README).
4. Write the eight articles; set `draft: false` as each one ships.
5. Add a real screenshot to each case study when you have one.
6. Deploy to Vercel, set `NEXT_PUBLIC_SITE_URL`, and add a custom domain.
7. Optional: set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, an OG image, and a newsletter backend (Buttondown or ConvertKit) for the postcard form.
