# Nuberry website redesign: report

Branch `redesign/ui-ux` (from `main` at `e441d6a`). Local commits only: nothing pushed, no PR, nothing deployed, `main` untouched. Brief: `docs/redesign/BRIEF.md` (its first section records the decisions made during the work).

## 1. Summary

The site keeps every word, number, link, head tag, form and analytics call it had on `main`, and the locked design system files are byte for byte the same. What changed is layout, hierarchy, states and motion, built only from the design system's tokens and `nb-*` classes:

- **Home.** Copy left, and on the right a parent's hand holding the phone, with the live app screen laid exactly on the photo's screen. The ARN line is a jamun glass shelf on that stage. The jamun band is an editorial spread. The two apps sit side by side on lavender and mint stages, and the features light up the part of the app they describe. A ruled index replaces four identical cards. Trust facts sit beside the FAQ as a ruled list.
- **Every page.** A glass header once the page scrolls, smooth page changes (no white flash, the calculator tabs slide), press and hover states on every control, GSAP scroll motion loaded only after interaction, a short loading screen on the first page of a visit, and one typography rhythm.
- **About, blog, articles, calculators, legal pages, 404.** The same grammar: ruled statements instead of boxes, a real timeline for the journey, text-only article cards with a magazine lead, a chart that draws itself, calculators that answer the hand, reading pages at a 68ch measure.

## 2. What changed, page by page, and why

| Page | Change | Why |
| --- | --- | --- |
| Header (all) | Paper glass (88% mix, 16px blur) once scrolled; solid where blur is unsupported or reduced transparency is asked for. Menu sheet is glass and opens on the drawer curve | Content stays legible under the sticky bar; glass only where something moves underneath |
| Home hero | Headline in two beats ("In their name." on its own line, same colour). Raspberry stage with the hand photo and the live `ParentHome` screen scaled onto its measured screen (`client.js`). ARN as a jamun glass shelf | Raspberry is the brand's hero surface; the product is the proof; the regulatory line is designed into the first screen (Mercury) |
| Home, why band | Spread: statement held on the left, the three points as numbered rows on the right | One clear job; the old three columns read as a template |
| Home, two apps | Side by side on lavender and mint stages, phones rising out of them. Features step through as you scroll (or on hover) and ring the matching part of the phone | "Two apps that work together" shown, not told. Akshay's favourite; kept as built |
| Home, different | Ruled two-by-two index with a sticky heading, not four identical cards | Removes the most generated-looking block on the page |
| Home, clarity | The two trust facts as a ruled list; FAQ answers settle in (opacity and 4px), never animate height | Trust signals designed in; nothing jumps |
| Waitlist band (all) | Statement left, form right on wide screens; success shows as a jamun note; error rings the field | States designed; also fixes a bug from `main` (below) |
| About | Same hero grammar for the guardian card; the gap and trust facts as ruled columns; parent and child sides on lavender and mint panels; the journey as a three-stop timeline whose line draws as it scrolls | Consistency with home; the journey is a real sequence, so it is drawn as one |
| Blog index | Latest article as a magazine lead (title left, summary right); text-only cards with topic and reading time, a hairline Read row, raspberry title on hover | Akshay preferred the site without photos; cards still feel finished |
| Articles | Larger, tighter title; the SIP study chart draws its lines once in view; explorer bars animate with clip-path, not width; legend fixed for contrast | Motion that explains the data; accessibility fix |
| Calculators | Steps light their border while a field has focus; choices and pills press; slider thumbs grow under the finger; the two tabs switch with a slide, not a reload | The tools respond to the hand; the "every click is a refresh" complaint |
| Legal, editorial, grievances | 68ch measure, each section opened by a hairline, the date set as meta | Long reading made calmer |
| 404 | The same head, its first action with the press and arrow states | Consistency |

## 3. Screenshots

Every page was captured at 375, 768 and 1440, light and dark, on `main` and on the branch (132 captures each, 22 pages). At Hardik's request the captures are not kept in the repository; the before and after pairs for home (1440 light and dark, 375), About, the blog index and the calculator were shared in the conversation. `.gitignore` still lists `docs/redesign/before/` and `docs/redesign/after/` so a new capture can never be committed by accident.

## 4. Metrics

### Lighthouse, mobile (default throttling), final build

Served locally with Brotli, as Netlify serves it. Median of three runs (the SIP article: five runs, nothing else running). `main` and the branch measured in the same session.

| Page | Performance (main → branch) | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 99 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 0.94s → 1.02s | 0 → 0 |
| SIP study article | 96 → 99 | 97 → **100** | 100 → 100 | 100 → 100 | 0.92s → 0.97s | 0 → 0 |
| Calculator | 100 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 1.00s → 0.97s | 0 → 0 |
| Blog index | 100 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 0.92s → 0.96s | 0.001 → 0 |
| About | 100 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 0.93s → 0.98s | 0 → 0 |

The brief's bar (performance 95 or more; accessibility, best practices and SEO 100 on home, an article and a calculator) is met. The article's runs vary on both branches (branch 87 to 100, `main` 91 to 97) because its React islands hydrate during load; that is unchanged from `main`.

### JavaScript shipped per page (uncompressed, from `dist/`)

| Page | main: scripts + inline | branch: scripts + inline | Difference |
| --- | --- | --- | --- |
| Home, About, blog index | 3,680 + 3,292 B | 5,646 + 5,065 B | +3.7 KB |
| SIP study article | 163,956 + 7,126 B | 165,954 + 8,899 B | +3.8 KB |
| Calculator | 157,430 + 6,884 B | 159,396 + 8,657 B | +3.7 KB |

Not met: "JS no bigger than today". The extra 3.7 KB (about 1.5 KB compressed) is the loading screen, the hero screen fit, the image fade-in and the motion loader. GSAP (`src/lib/motion.js` chunk, 118 KB, about 46 KB compressed) is not in these numbers: it is fetched only after the reader's first scroll, touch, key or pointer move, on pages that use it, and never with reduced motion.

### Other checks

- Text: 22 pages, 41,568 words, no differences (section 5).
- Hallmark linter, home page and `site.css`: `main` 15 FAIL, 6 REFLEX; branch 7 FAIL, 3 REFLEX. The 7 remaining are waived on the record in the `site.css` stamp: six are the locked eyebrow labels, one is the menu sheet width on phones. The 3 REFLEX are the phone mock's existing geometry and the slider thumb offset.
- Glass contrast, worked out for the worst backdrop: header text over the jamun band 11:1, the active nav link 4.7:1 (raised the glass from 80% to 88% to get there), white on the jamun trust shelf 8.4:1 over the phone screen.
- Loading screen: with JavaScript it leaves as soon as the first screen is ready and does not return on the next page; without JavaScript it hides itself by about 1.9s.

### Performance ledger

| Idea | Baseline → result | Verdict | Why |
| --- | --- | --- | --- |
| Cover image above the article on phones | LCP 3.70s → 1.97s without it (uncompressed runs) | Kept (cover shown on wide screens only); later moot | All covers were removed with the other images |
| Loading screen | Article, blog, About 88 / 93 / 93 with it, 87 / 92 / 93 without | Kept | A requested feature; no measurable cost |
| `text-wrap: pretty` on every paragraph and list item | Article blocking time 300 to 400ms → 16ms | Kept, limited to short blocks | Not attributable on its own: my background servers were stopped at the same time |
| Images on blog and About (Akshay's call) | Performance 92 / 92 with them → 100 / 99 without | Removed | Design decision, not an optimisation |
| Brotli on the local server | Method change | n/a | The uncompressed server over-penalised any page whose largest element waited behind the 134 KB stylesheet |

## 5. Behaviour checks

| Check | How | Result |
| --- | --- | --- |
| Words, links, head, forms | `docs/redesign/scripts/textdiff.mjs` on `dist/` from `main` and the branch: body text (source text, so CSS case changes cannot hide anything), alt, aria-label, placeholder and title attributes, title, meta, canonical, JSON-LD, every href, form sources, input names, ids, script hooks | 22 pages, 41,568 words: no differences. The script was checked against a deliberately changed word and link, and caught both |
| Build | `npm run build`; the post-build checks run unchanged in `node:22-alpine` (see risks) | Passes: 22 pages |
| Waitlist | Throwaway build pointed at a local stub (never the real backend). Hero "Join the waitlist" scrolls to the band and focuses the field; an invalid email shows the error and does not post; a valid one posts | Body `{"email":"redesign-test@example.com","source":"landing"}`, `Content-Type: application/json`, one request. `client.js` waitlist code is unchanged from `main` |
| Analytics | On localhost: `dataLayer`, `gtag`, `fbq` undefined, `nbTrack` a no-op, no vendor script or request | Gated as before; the analytics block in `Base.astro` is unchanged. Prefetch never prerenders, so no page's analytics runs before it is opened |
| Page transitions | Puppeteer in installed Chrome 158 across 8 page pairs, including both calculator tabs | 8 of 8 transitions finish |
| Locked files | `git diff main -- design/ src/styles/components.css src/lib/site.js netlify.toml netlify/ src/data/ src/legal/ public/ scripts/ astro.config.mjs` | Empty. `tokens.json` and `components.css` hash identically to `main` |

## 6. Site-level variables added (`src/styles/site.css`, top `:root`)

Motion: `--site-ease-out` `cubic-bezier(0.23, 1, 0.32, 1)`, `--site-ease-in-out` `cubic-bezier(0.77, 0, 0.175, 1)`, `--site-ease-drawer` `cubic-bezier(0.32, 0.72, 0, 1)`, `--site-dur-press` 160ms, `--site-dur-ui` 220ms, `--site-dur-hero` 900ms. Glass: `--site-glass-blur` 16px, `--site-glass-saturate` 1.4, `--site-glass-paper`, `--site-glass-sheet`, `--site-glass-jamun`, `--site-glass-edge` (all `color-mix()` of tokens). Type and layout: `--site-display`, `--site-measure`, `--site-stage-h`. No raw hex was added; `--device-frame` was already there.

## 7. For the design system later (proposals; nothing changed)

1. Motion tokens (the three curves and three durations above) so the apps and the site move alike.
2. Glass tokens for light and dark instead of site-level mixes.
3. A display size above 44px for marketing heroes.
4. A stated focus-ring rule for glass surfaces.
5. A parent and child stage pair (`--stage-parent`, `--stage-child`) if the two-stage pattern stays; today it reuses `--surface-subtle` and `--kids-surface`.

Proposals that touch the locked list are in the brief, section 9 (hero email field, eyebrow labels, the 01 / 02 / 03 numerals, the middle dot in the ARN line, a fraud notice).

## 8. Bugs found on `main` and fixed

- After a successful waitlist sign-up the form stayed on screen: `client.js` sets `hidden`, but `.waitlist__form { display: flex }` overrode it (`site.css:181` on `main`).
- The SIP study chart's FD legend label was `#2e9c78` text at 3.41:1 on white (WCAG 1.4.3); Lighthouse accessibility on that article was 97, now 100.

## 9. Borrowed patterns, sources and licences

| What | Source | Licence | How used |
| --- | --- | --- | --- |
| Easing curves, 0.97 press scale, UI durations | Emil Kowalski, `emilkowalski/skills` | MIT | Values only, as site variables |
| Drawer curve `cubic-bezier(0.32, 0.72, 0, 1)` | Vaul (Emil Kowalski) | MIT | Menu sheet timing |
| Accordion content settling instead of height animation | shadcn/ui behaviour | MIT | Rebuilt in CSS |
| Scroll motion | GSAP 3.15.1 + ScrollTrigger, GreenSock | Standard no-charge licence (free for commercial use; not MIT) | `src/lib/motion.js`, lazy chunk; asked for by Hardik |
| Page transitions, prefetch | Web platform (cross-document view transitions, Speculation Rules) | n/a | CSS and a JSON hint, no library |
| Scrolltide library | scrolltide.co | Paid, personal and client use only, no redistribution | Not used: fails the brief's licence and stack rules |

No code was copied from any component library.

## 10. Skills used

`hallmark` (redesign; its linter), `impeccable` (context, persuade mode, craft floor), `frontend-design`, `taste` (FintechX analysis in `docs/redesign/research/`), `emil-design-eng`, `gsap-scrolltrigger`, `gsap-performance`, `glassmorphism`, `scroll-animations`, `web-design-guidelines`, `performance-optimization`, `design:design-critique`, `design:accessibility-review`.

Installed for this work (user level only), each scanned with SkillSpector 2.13.6 first: eleven of Emil Kowalski's skills (`emilkowalski/skills`, MIT), `web-design-guidelines` (Vercel), `glassmorphism` (iart-ai, MIT), `scroll-animations` (dylantarre, MIT), `performance-optimization` (Addy Osmani, MIT), and six GSAP skills (`greensock/gsap-skills`, MIT; the one flag was the skill telling the agent not to write an `.npmrc` token). Refused: `design-taste-frontend`, which registers a Stop hook. Details in the brief, section 12.

## 11. Not done, or not verified

- **Real devices.** Everything was checked in desktop Chrome with phone emulation, not on a mid-range Android phone.
- **Other browsers.** Cross-document view transitions run in Chromium and recent Safari; Firefox navigates normally. Not tested in Safari or Firefox here.
- **Screen readers.** No NVDA or VoiceOver pass. Structure was checked instead: headings unchanged, mocks keep their labels, decorative images `alt=""`, motion respects reduced motion.
- **Lighthouse coverage.** Measured on five pages, not all 22.
- **Local build on Windows.** `scripts/check-build.mjs:7` resolves `dist/` with `new URL(...).pathname`, which becomes `C:\C:\...` on Windows, so `npm run build` fails locally at the post-build step while passing on Netlify. The check was not changed; it was run unchanged in Linux.
- **Images.** Only the hero photograph is in the repository. Its background was colour-corrected to exactly `--brand` and its green screen replaced with the phone's dark glass before it was added; the prompt files, the preparation script and the raw originals were removed at Hardik's request, so it cannot be regenerated from the repository.

## 12. What I would do next

1. A real-device pass on a mid-range Android phone (motion smoothness, the glass header, tap targets).
2. Akshay's call on the locked-copy proposals; dropping the eyebrow labels would clear the last Hallmark findings.
3. Field data: add `web-vitals` attribution to GA4 so LCP and INP are watched on real traffic.
4. If the images return, serve each page's largest image only on wide screens, as the article cover was (see the performance ledger).
