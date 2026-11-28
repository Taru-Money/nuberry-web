# Image prompts

One file per asset. Every image is optional: each page is complete without it, and each is decorative (`alt=""`), so no new words reach the page. Drop finished files where each prompt says; the next build optimises them (AVIF and WebP, responsive widths) with Astro's `sharp`.

| # | Asset | Page | File to deliver |
| --- | --- | --- | --- |
| 01 | Parent's hand holding the phone | Home hero | `src/assets/redesign/hero-parent-hand.png` |
| 02 | Parent and child at home | Home, jamun band | `src/assets/redesign/family-moment.jpg` |
| 03 | A child's hands holding a gullak | About hero | `src/assets/redesign/about-hero-gullak.png` |
| 04 | Cover: Complete guide | Blog cards, article head | `src/assets/redesign/covers/cover-complete-guide.jpg` |
| 05 | Cover: Comparison | Blog cards, article heads | `src/assets/redesign/covers/cover-comparison.jpg` |
| 06 | Cover: Research | Blog cards, article head | `src/assets/redesign/covers/cover-research.jpg` |
| 07 | Cover: Tax | Blog cards, article head | `src/assets/redesign/covers/cover-tax.jpg` |
| 08 | Cover: How it works | Blog cards, article heads | `src/assets/redesign/covers/cover-how-it-works.jpg` |
| 09 | Cover: The numbers | Blog cards, article head | `src/assets/redesign/covers/cover-the-numbers.jpg` |
| 10 | Cover: Getting started | Blog cards, article head | `src/assets/redesign/covers/cover-getting-started.jpg` |
| 11 | A paper boat | 404 | `src/assets/redesign/not-found-paper-boat.jpg` |

Never generate the founder's photograph or any real person, logo, certificate, screenshot or figure. The founder photo stays the real one in `public/brand/akshay-kumar.jpg`.
