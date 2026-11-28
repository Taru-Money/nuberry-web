# Nuberry website redesign: brief

Branch `redesign/ui-ux`, cut from `main` at `e441d6a`. A proposal for Akshay, prepared for Hardik. UI and UX only: every word, figure, URL, compliance line and behaviour stays as it is on `main`.

## Decisions made after this brief was written

These came from Hardik and Akshay during the work and override the sections below where they differ. The full account is in `docs/redesign/REPORT.md`.

- **GSAP ScrollTrigger (Hardik).** The brief ruled out a heavy animation runtime and asked before any dependency over 5 KB. Hardik asked for GSAP scroll animation, so `gsap@3.15.1` is in, loaded as its own chunk only after the reader's first scroll, touch, key or pointer move, never for reduced motion. About 46 KB gzipped, after interaction. GSAP's licence is GreenSock's standard no-charge licence (free for commercial use), not MIT.
- **Smooth page changes (Hardik).** Clicking between pages, and between the two calculators, felt like a refresh. Cross-document view transitions (CSS, no JavaScript) and hover prefetch fix it without making the site a SPA.
- **Images (Akshay).** Eleven AI images were generated and placed; Akshay preferred the site without them. Only the home hero keeps one: a parent's hand holding the phone, with the live app screen laid on the photo. The founder's real photo stays.
- **Loading screen (Hardik).** A short branded loader on the first page of a visit, capped at 1.6s and hidden without JavaScript; later pages use the view transitions.
- **Akshay liked** the motion and the side-by-side two-app showcase; both stay as built.

## 1. Direction: held in their name

The site sells one idea: a mutual fund folio that sits in the child's name, which the parent runs until 18 and the child learns from. The redesign makes that idea visible instead of describing it.

- **The product is the hero.** The parent's app, held up on a raspberry stage, is the first thing a parent sees. Raspberry is the brand's hero surface (`CLAUDE.md`, brand rules); today it only appears in the closing band and inside the phone. In the build, a parent's hand holds that phone (the one photograph kept; see the decisions above).
- **Facts designed in, not bolted on.** The ARN line moves onto the hero stage as a jamun glass bar, the way Mercury sets its regulatory line inside the first screen. The two trust facts ("Nuberry never holds your money", "Free for parents") become a ruled list beside the FAQ rather than two more cards.
- **Two apps, side by side.** The parent app and the child's app sit next to each other on two tinted stages (lavender for the parent, mint for the child, both existing tokens), so "two apps that work together" is something you see at a glance instead of two long alternating rows.
- **Calm by subtraction.** Fewer boxes: the four identical feature cards become a ruled two-by-two index; tracked capital eyebrows become plain sentence-case labels; the decorative lavender disc behind the hero phone goes. Hierarchy comes from type scale and whitespace.
- **Motion that explains.** One hero moment (the phone rises onto its stage and the college goal bar fills to the 62% it states), a press response on every button, smooth accordions, a glass header once the page scrolls. Nothing loops, nothing bounces, everything respects reduced motion.

Mode: Persuade (impeccable). Genre: editorial with the brand's own playful display face (Hallmark). The design system is locked, so Hallmark's theme deal and scaffold do not run: the brand supplies the theme, the same way Hallmark treats a locked `design.md`.

## 2. Research

Visited live in this session (1440 x 900 screenshots): Wealthfront, Mercury, Groww, Jar, Greenlight, and the two Framer templates Hardik named, FintechX and Lava. Kuvera rendered a blank page in the headless browser and is left out rather than described from memory. Zerodha Varsity, INDmoney, smallcase, Betterment, Acorns Early, Stripe, Ramp and Revolut are summarised from prior knowledge, not re-checked today; treat those rows as background.

The full taste analysis of FintechX (Design Map and Taste DNA) is in `docs/redesign/research/fintechx-wbs.framer.website.md`.

### Five reference points and what we take

| Reference | What it does right | What we take | What we leave |
| --- | --- | --- | --- |
| Lava (Hardik's pick) | Left-aligned two-line headline, one pill action, a phone held in a real hand, generous paper | The composition: copy left, a held phone right; the hand photograph as a later asset | The "15 Million+" avatar row. We have no such figure, and invented proof is banned |
| FintechX (Hardik's pick) | Calm photography as a backdrop for money; one accent colour; the product rising out of a surface; a floating nav pill | The phone rising out of a coloured stage, cropped by its bottom edge; colour restraint around one accent | Missing `:focus-visible`, no reduced motion, `transition: all`, placeholder stats |
| Mercury | Regulatory statement set as a designed bar inside the first screen; email capture in the hero | The ARN line as a glass bar on the hero stage | Hero email field: proposed to Akshay, not built (it moves the locked waitlist box) |
| Wealthfront | The disclosure sits directly under the claim it qualifies, small but set with care | Keeping "Going live soon" and the ARN line next to the action, never only in the footer | The headline APY number as hero: we never lead with a return |
| Greenlight | Parent and child named as two audiences; the app shown doing its job | The two-app duet: each app on its own stage, side by side | Its stats strip of audited figures; we have none to show |

### What the rest do right and wrong

| Site | Right | Wrong, or wrong for us |
| --- | --- | --- |
| Groww | One very large headline and one action; nothing competes | Isometric illustration city: a drawn picture standing in for the product |
| Jar | Speaks to Indian users plainly; a fraud warning ("we do not ask for OTP") as a trust signal | Purple gradient, floating coins, cut-out people collage: loud, and hard to trust with savings |
| Zerodha Varsity | Long-form reading done well: measure, headings, plain diagrams | Very little product presence; it is a library, not a pitch |
| Kuvera, INDmoney, smallcase | Plain statements of cost ("free", "direct"), real screens | Dense feature grids that read like a spec sheet |
| Betterment, Acorns Early | Family photography that shows a moment, not a stock smile; disclosures linked from the claim | Long pages of identical feature cards |
| Stripe | Type and motion that explain a system; precise spacing | Gradient-wave spectacle that a children's finance brand should not borrow |
| Ramp, Revolut | Confident numbers and product UI as proof | Speed and spend language that is the opposite of patient investing |

The thread across the good ones: show the actual product, keep one accent, put the regulatory line next to the claim, and let parents read at their own pace on a phone.

### Libraries looked at for patterns

Motion Primitives, Kokonut UI, Magic UI, Aceternity UI, shadcn/ui, Emil Kowalski's work (Sonner, Vaul, animations.dev), motion.dev and Scrolltide. All of them are React, Tailwind, or both; Scrolltide is also a paid, account-gated licence ("personal and client use only", no redistribution) built on GSAP and WebGL. Nothing is copied from any of them. What is borrowed is timing and pattern knowledge, rebuilt in Astro, `nb-*` classes and `site.css`:

- Emil Kowalski (`emil-design-eng`, MIT): the easing curves, the 0.97 press scale, durations under 300ms for UI, "never animate from scale(0)".
- Vaul and Sonner (MIT, Emil Kowalski): the drawer curve `cubic-bezier(0.32, 0.72, 0, 1)` for the mobile menu sheet.
- shadcn/ui accordion (MIT): content that fades and slides 4px when a FAQ opens, instead of animating height.

No new dependency. No `motion` package: every effect is CSS transitions, `@starting-style`, scroll-driven animation where supported, and the existing `client.js`.

## 3. Page by page

| Page | Plan |
| --- | --- |
| Home (this pass) | Hero: copy left, raspberry stage right with the parent app rising out of it and the ARN glass bar. Jamun "why their name matters" band reset as a large statement and three ruled columns. Two-app duet on lavender and mint stages. "What makes Nuberry different" as a ruled two-by-two index on mist. Clarity: facts as a ruled list, FAQ accordions that animate opacity and transform. Guides: two cards with a quieter hover. Closing raspberry waitlist band split left and right on wide screens |
| About | Same hero grammar (copy left, stage right) for the guardian card mock; "the gap" and "what we're building" as two-column statements; principles on jamun as a ruled list; founder story with the sticky photo kept; trust tiles as a ruled list; mission band |
| Calculator | Inputs and the result card keep their maths. Result card gets a calmer number reveal (opacity, no counting), sticky result on desktop, clearer step numbering, slider thumbs with press feedback, assumptions set as a designed note under the result |
| Tax calculator | Same treatment; the comparison table gets tabular numerals, row rules, and a mobile card layout check |
| Blog index | An editorial index: topic, title, subtitle, reading time, as ruled rows on wide screens and cards on phones |
| Article (SIP study) | Reading measure of about 68ch, quieter byline, the `sip_chart` drawing its lines in once on view (stroke-dashoffset, reduced-motion safe), `sip_explorer` bars animating with transform, `data_download` with clear success and error states |
| Author | Photo and bio composition, posts as the same ruled list as the blog index |
| Legal pages | A reading layout with a sticky table of contents built from the existing headings (no new words), measure and spacing fixed |
| 404 | The existing three actions, set with the hero grammar |

## 4. Components

| Component | Built from | Pattern source |
| --- | --- | --- |
| Glass header | `.site-header`, existing `is-scrolled` class from `src/lib/client.js:12` | Glass rule from the `glassmorphism` skill; floating nav idea from FintechX |
| Hero stage | New `.stage` in `site.css`, `--brand` surface, existing `ParentHome` mock | Lava (held phone), FintechX (product rising from a surface) |
| Trust bar | Existing ARN `<p class="trust">`, restyled as jamun glass | Mercury's in-hero regulatory bar |
| App duet | Existing `ParentGoal` and `ChildToday` mocks on `--surface-subtle` and `--kids-surface` stages | Greenlight's two audiences |
| Ruled index | Existing `different` data, `.tile__icon` | Editorial index layouts (Varsity, Stripe docs) |
| Accordion motion | `nb-acc` unchanged; site layer adds the open transition | shadcn/ui accordion behaviour, rebuilt in CSS |
| Button press | `nb-btn` unchanged; site layer adds `:active` scale | Emil Kowalski |
| Mobile menu sheet | Existing `<details class="site-menu">`, glass panel, `@starting-style` entrance | Vaul curve |
| Labels | `.eyebrow` restyled: body face, sentence case as written, untracked | Hallmark floor 9, impeccable craft floor |

## 5. Motion

Principles: motion explains a change or confirms an action; one authored moment per page; only `transform` and `opacity` move (no layout shift); every animation has a reduced-motion fallback; content is visible with scripting off.

| Token | Value | Used for |
| --- | --- | --- |
| `--site-ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Entrances, presses, hovers that move |
| `--site-ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | On-screen movement (the goal bar fill) |
| `--site-ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | Mobile menu sheet |
| `--site-dur-press` | `160ms` | Button and card press |
| `--site-dur-ui` | `220ms` | Hovers, accordion content, menu |
| `--site-dur-hero` | `900ms` | The hero phone rising (the one long moment) |

## 6. Where glass goes

- The sticky header, once the page has scrolled (it sits over raspberry, jamun and photographs).
- The ARN trust bar on the hero stage, over the phone and the raspberry.
- The mobile menu sheet.

Nowhere else. Every glass surface has a solid fallback through `@supports not (backdrop-filter: blur(1px))` and `prefers-reduced-transparency: reduce`, a 1px border instead of a shadow, and text that passes AA against the darkest and lightest thing that can sit behind it in both themes.

## 7. Site-level variables added to `site.css`

All in the `:root` block at the top of `src/styles/site.css`, next to the variables `CLAUDE.md` already allows. Colours are derived from tokens with `color-mix()`; no raw hex is added.

- Motion: `--site-ease-out`, `--site-ease-in-out`, `--site-ease-drawer`, `--site-dur-press`, `--site-dur-ui`, `--site-dur-hero`.
- Glass: `--site-glass-blur` (16px), `--site-glass-saturate` (1.4), `--site-glass-paper` and `--site-glass-jamun` (token mixes).
- Type: `--site-display` (the hero size, clamp to 72px), `--site-measure` (65ch).
- Layout: `--site-stage-h` (the hero stage height).

## 8. For the design system later (proposals only, nothing changed)

1. A motion token set (the three curves and three durations above) so the apps and the site move alike.
2. Glass tokens for light and dark (`--glass-paper`, `--glass-jamun`) instead of site-level mixes.
3. A display size above 44px (`--type-display-xxl`) for marketing heroes, so the site's `clamp()` sizes can become tokens.
4. A focus ring token for glass surfaces (today `--focus` on paper glass and `--focus-on-brand` on jamun glass both work, but the rule is implicit).
5. A `--stage-*` pair (parent and child surfaces) if the two-stage pattern is kept; today it reuses `--surface-subtle` and `--kids-surface`.

## 9. Proposals that touch the locked list (not done; Akshay decides)

- **Hero email field.** Put the home page's waitlist box in the hero (Mercury pattern). It would move `id="waitlist"` and change where "Join the waitlist" scrolls to.
- **Eyebrows.** The craft rules used here ban labels above headings. The text is kept and only restyled; folding each label into its heading, or dropping it, needs a copy decision.
- **The 01 / 02 / 03 numerals** in "why their name matters" are not a sequence. Kept as written, made quieter; dropping them is a copy decision.
- **The middle dot** in "AMFI-registered Mutual Fund Distributor · ARN 367667" reads as a template tell. Kept.
- **A fraud notice** in Jar's manner ("Nuberry will never ask for your OTP") would suit Indian parents. New copy, so only a suggestion.

## 10. Risks

- **Shared chrome.** Header, footer and the waitlist band are shared, so the home pass changes them on every page before those pages get their own pass. They are checked on every page at each step.
- **Text diff.** Visible text is compared from `dist/` on `main` and on the branch with `textContent` (so CSS `text-transform` cannot hide a change). Moving an element in the DOM shows up as a diff, so content keeps its source order and layout is done in CSS.
- **Windows build.** `scripts/check-build.mjs:7` turns `new URL('../dist/', import.meta.url).pathname` into `C:\C:\...` on Windows, so `npm run build` fails at the post-build step locally while passing on Netlify. The check is not touched; it is run unchanged in a `node:22-alpine` container.
- **Scroll-driven animation** is Chromium-only today. Where it is unsupported the content is simply static.
- **Image assets** are optional slots. The page is complete without them; once Hardik supplies files they are optimised by Astro's `sharp` at build time. Hero LCP must stay text.
- **Performance.** Lighthouse mobile today: home 96, article 98, calculator 100 (performance). The redesign adds CSS, not JavaScript; the target is JS bytes equal to or below today.

## 11. Baseline (main, 28 Nov 2026)

Lighthouse mobile, median of three runs, local static server:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 96 | 100 | 100 | 100 | 1.53s | 0 | 211ms |
| SIP study article | 98 | 97 | 100 | 100 | 1.81s | 0 | 0ms |
| Calculator | 100 | 100 | 100 | 100 | 1.36s | 0 | 25ms |

The article loses accessibility points on one `color-contrast` audit; the redesign fixes it.

JS shipped per page (uncompressed, from `dist/`): home 3.7 KB of scripts plus 3.3 KB inline; article 164 KB plus 7.1 KB inline (React islands); calculator 157 KB plus 6.9 KB inline.

Screenshots: `docs/redesign/before/` (132 files: 22 pages at 375, 768 and 1440 in light and dark; ignored by git).

## 12. Skills

Used: `hallmark` (redesign), `impeccable` (context, persuade mode, craft floor), `frontend-design`, `taste` (FintechX analysis), `emil-design-eng`, `glassmorphism`, `scroll-animations`, `web-design-guidelines`, `performance-optimization`; `design:design-critique` and `design:accessibility-review` run after each page.

Installed for this work, user level only (`~/.claude/skills/`), each scanned with SkillSpector 2.13.6 (`--no-llm`) before install:

| Skill | Source (confirmed on GitHub) | Licence | Scan |
| --- | --- | --- | --- |
| emil-design-eng, animate, choreograph, review-animations, improve-animations, find-animation-opportunities, animation-performance, animation-vocabulary, remove-animations, mobile-native, break-ui | `emilkowalski/skills` at `64eb3de` (Emil Kowalski) | MIT | Safe or flagged only for false positives: the "ignore previous instructions" hits are the skills telling the agent to ignore injected instructions; the zero-width characters escape nested code fences and a ZWJ emoji test string. No network, no settings, no hooks, no secrets |
| web-design-guidelines | `vercel-labs/agent-skills` at `5a37a63` | None declared | Safe; rules are bundled and the skill says not to fetch them |
| glassmorphism | `iart-ai/web-animation-skills` at `ed3a045` | MIT | Low; flags an unpinned `npx playwright` example, which is never run |
| scroll-animations | `dylantarre/animation-principles` at `83597134` | MIT | Safe, no findings |
| performance-optimization | `addyosmani/agent-skills` at `e997ac5` | MIT | Medium; flags unpinned `npx lighthouse` examples, which are never run (Lighthouse is pinned at 13.6.0 in a scratch folder) |

Refused: `design-taste-frontend` (`leonxlnx/taste-skill`). Its front matter registers a Stop hook that runs a Node script for up to ten minutes at the end of every session, which is the "writes Claude hooks" case, and SkillSpector could not parse it. It was not installed.

## 13. Image assets

Eleven images were generated from prompts and placed during the work; Akshay preferred the site without them, so only the home hero photograph remains (`src/assets/redesign/hero-parent-hand.webp`, decorative, `alt=""`). The prompt files, the preparation script and the other images were removed from the repository at Hardik's request.
