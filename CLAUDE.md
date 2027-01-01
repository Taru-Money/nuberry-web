# Nuberry website (nuberry.in)

Read this before changing anything. It is the source of truth for how this repo works.

## What this is

The public marketing site for Nuberry, a brand of NextGenOS Financial Services Private Limited (AMFI-registered mutual fund distributor, ARN 367667). It replaced the marketing pages of taru.money in October 2026.

It is **not** the app. The logged-in parent and child web app (login, signup, `/parent/*`, `/child/*`) still lives in the `taru-mvp` repo on taru.money. Don't add auth, Supabase or app screens here.

## Stack

- Astro 7, static output (`dist/`), deployed on Netlify. No server, apart from two Netlify functions in `netlify/functions/`: the IndexNow ping and the emailed PDF plan (`docs/child-cost-report.md`).
- React only for the two calculators, as islands (`src/islands/`, `client:load`). Everything else is plain Astro and HTML, so every page ships real HTML for search engines. Do not turn this into a SPA.
- `trailingSlash: 'always'`: every page URL ends in `/` and its canonical matches.
- Fonts are self-hosted from `@fontsource` (Baloo 2, Figtree). No Google Fonts request.

## Commands

```
npm install
npm run dev        # http://localhost:4321
npm run build      # builds, then runs scripts/check-build.mjs
npm run preview
node scripts/build-brand-images.mjs   # only after a logo change
```

`npm run build` fails if any page is missing a title, description, canonical, og:image, exactly one h1, the ARN, or the market-risk disclaimer, if any internal link is broken, or if the word "Taru" or "taru.money" appears anywhere, including the old taru@taru.money inbox. Fix the page, never the check.

## Design system: never hard-code a value

The Nuberry design system lives as a claude.ai artifact ("Nuberry", type Design System). This repo holds a copy of its exports in `design/`:

- `design/tokens.json`: colours (light and dark), type, spacing, radius. `scripts/build-tokens.mjs` turns it into `src/styles/tokens.css` on every dev and build. Never edit `tokens.css`.
- `design/components.css`: the system's component CSS (`nb-btn`, `nb-card`, `nb-acc`, `nb-portfolio`, `nb-goal`, `nb-garden`, `nb-task`, `nb-note`, `nb-input` and the rest). Copied to `src/styles/components.css`. Use these classes before writing new CSS.
- The full brand book and logo rules live in the design system artifact, not in this repo (it is public). The rules that matter for the website are summarised below.

When the design system changes, re-export `tokens.json` and `components.css` into `design/`, copy the CSS to `src/styles/`, and rebuild. Change the system and this repo together, never one without the other.

`src/styles/site.css` is the website layer. It may only use `var(--token)` values, except the few site-level variables at its top (page width, marketing type scale above 32px, phone frame colour). If you need a new colour, it belongs in the design system first.

### Brand rules that bite most often

- Raspberry (`--brand`) is the hero surface. Jamun (`--secondary`) frames it. Sunshine (`--highlight`) only ever sits on jamun or raspberry, never on paper or white, and never as text on raspberry.
- Never raspberry text on jamun or jamun text on raspberry.
- On a raspberry surface the button is `nb-btn--action` (jamun, sunshine label). Elsewhere the main button is `nb-btn--primary`.
- Borders, not shadows. Touch targets at least 44px. Focus ring is `--focus`, or `--focus-on-brand` on raspberry and jamun.
- Logos come from `public/brand/*.svg` via `src/components/Logo.astro`. Never live text, never redrawn. Primary on light grounds, reversed on dark grounds and in dark mode. The lockup (with "Paisa bhi. Samajh bhi.") is the website header logo; minimum 180px wide.
- Icons are Lucide (`lucide-static`, via `src/components/Icon.astro`), 1.8px stroke, 2.25px for kids. No emoji, no other icon set.
- Both themes must work. Check every change with the moon/sun toggle in the header.

## Copy and compliance

- Sentence case. No emoji. No em dashes in new copy.
- Money as ₹ with Indian grouping: ₹1,24,500.
- Never promise returns. Never put "grow", "grew", "guaranteed" or "ripen" next to a figure. Returns in calculators are always "assumed", with the assumptions spelled out on the page.
- No referral rewards, cashback, gifts or vouchers for investing or inviting (AMFI code for distributors).
- Every page keeps the footer: brand of NextGenOS, ARN, CIN, registered office, market-risk disclaimer, "app screens are illustrative".
- The product is not live yet. Every CTA goes to the page's own waitlist box (`#waitlist`), never to a signup page.
- Legal pages render `src/legal/*.md`. Don't edit legal text without sign-off.

## Where things live

| What | Where |
| --- | --- |
| Company facts, contact email, backend URL, analytics IDs | `src/lib/site.js` |
| Page shell, meta tags, JSON-LD, theme script, analytics | `src/layouts/Base.astro` |
| Header, footer, logo, icon, waitlist form | `src/components/` |
| Illustrative phone screens | `src/components/mock/` |
| Blog posts (block format) | `src/data/blogs.js`, rendered by `src/components/BlogBody.astro` |
| Home FAQs | `src/data/faqs.js` |
| Calculators | `src/islands/MilestoneCalculator.jsx`, `src/islands/TaxCalculator.jsx` |
| Cost of raising a child | `src/pages/cost-of-raising-a-child.astro`; prices per city in `src/data/childCost.json`, maths in `src/lib/childCost.js` (plain JS, no React, runs at build and in the browser), dates in `src/data/childCostDates.js`. The totals in the text, FAQs and city table are worked out from the prices at build; the share image is not, so remake it if they change |
| Client behaviour (theme, menu, waitlist, share, reveal) | `src/lib/client.js` |

## Waitlist

Every page has its own email box with `id="waitlist"`, and every "Join the waitlist" link is `#waitlist`: it scrolls there and focuses the email field, never sends people to another page. Pages with their own form (home, articles, About, both calculators) pass `ownWaitlist` to `Base`; every other page gets `src/components/WaitlistBand.astro` at the bottom. Never add a "Join the waitlist" button without an email box on the same page.

Forms post `{ email, source }` to `${BACKEND_URL}/api/waitlist` (the existing Render backend in `taru-mvp`). That backend's CORS allow-list must include `https://nuberry.in` and `https://www.nuberry.in`. If forms fail with "Could not connect", check CORS first.

## The cost of raising a child calculator

Five questions, one at a time (age, city, school, college, after college), then the result. The other nine costs start at the Essential choice and can be changed under "Fine-tune your number"; the page must keep saying that mid-range costs were used (not "typical": the study doesn't show what most families pick). Costs before the child's age are left out. At age 0 the figures are the published study's, so a change to the maths must leave age 0 alone. The notes on sources and method stay in the page's HTML, in closed `details`.

## The emailed plan (cost of raising a child)

The page shows the total, the choices and where the money goes for free. The money map, the monthly saving, what-if changes, questions for both parents and year-by-year costs are in a 6-page PDF sent by email: the form posts the parent's choices to `/api/child-cost-report` (`netlify/functions/child-cost-report.mjs`), which works the figures out again with `src/lib/childCost.js`, gathers the plan with `src/lib/childCostPlan.js`, makes the PDF with `src/lib/childCostPdf.js` and sends it through MSG91. Only the live site sends email; previews hand the PDF back to the page. Keep the total free: the gate is for the detail. Leads are saved with source `report:child-cost`, and `consent_given` is true only if they ticked the updates box. Never send marketing to the ones who didn't. Setup: `docs/child-cost-report.md`.

## Research and data downloads

Research posts live in `src/data/blogs.js` like any article, and can use three extra blocks: `sip_chart` (static SVG, `src/components/SipChart.astro`), `sip_explorer` (`src/islands/SipExplorer.jsx`) and `data_download` (`src/islands/DataDownload.jsx`). Islands in articles use `client:visible`, so the page stays light until they scroll into view.

The 18-year SIP study's numbers come from `src/data/sip18.json` (per ₹1,000 a month) and the files in `public/data/sip-18-study/`. Both are generated by the study's analysis scripts, not edited by hand; if a figure in the article changes, regenerate them together and update the copy.

`data_download` posts `{ email, source: 'data:<study>' }` to the waitlist API, then shows the file links. The files are public under `/data/` (served with `X-Robots-Tag: noindex`), so this is a light gate, not access control. The `data:` source tells the backend these people asked for data, not only the waitlist. Never ship third-party raw data we don't have rights to redistribute (for example NSE index series); ship our derived results and link to the source.

## Analytics

**On** since 11 Dec 2026 (`ANALYTICS.enabled` is `true` in `src/lib/site.js`; it was off from 29 Nov). Set it to `false` to stop all three loading.

Google Ads, GA4 and the Meta pixel load only when `location.hostname` is `nuberry.in`, so local builds and Netlify previews never fire events. Calls are queued at once, but the vendor scripts are fetched only on the first interaction (pointer, key, scroll, touch) or 3.5s after `load`, whichever comes first, so they never compete with the page. IDs live in `ANALYTICS` in `src/lib/site.js`; GA4 is skipped while `ga4Id` is null.

GA4 events (send them through `window.nbTrack(name, params)`, never call `gtag` directly):

| Event | When | Params |
| --- | --- | --- |
| `generate_lead` | Waitlist sign-up succeeds, via `window.nbTrackLead(source)`, which also fires the Ads conversion and Meta `Lead` | `lead_source`: `landing`, `calculator`, `article:<slug>`, `about`, `tax-calculator`, `report:child-cost` (the emailed plan) or `page:<path>` (the band Base.astro adds to pages without their own form) |
| `calculator_used` | First interaction with a calculator, once per page view | `calculator`: `milestone`, `tax`, `child-cost` or `sip18` (the start-month explorer in the 18-year SIP study) |
| `calculator_result` | The child-cost result is shown, once per page view | `calculator`: `child-cost` |
| `share` | Share button on an article, or "Share this as a picture" on the child-cost result | `content_type`, `item_id`, `method` |

Page views, scrolls and outbound clicks come from GA4's enhanced measurement. Never send email addresses or any personal data in event params.

## Adding a blog post

Add an object to `src/data/blogs.js` with a unique `slug`, `datePublished`, `title`, `subtitle`, `topic`, `readingTime`, `metaDescription` (under 170 characters) an optional `seoTitle` (the full `<title>`, used when `title | Nuberry` would run past about 65 characters) and `body` blocks (`paragraph`, `heading`, `pull_quote`, `bullet_list`, `table`, `assume`, `callout`, `step`). The page, sitemap entry and JSON-LD are generated.
