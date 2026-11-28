# Design Map

Source: https://fintechx-wbs.framer.website/ (home only, captured 28 Nov 2026 at 1440 x 900). A Framer template for a finance and investment product.

## Spacing Scale
- Base unit 10px (225 of the sampled values)
- Small: 2px, 4px, 6px, 10px
- Medium: 20px, 30px, 40px, 50px
- Section: 100px (footer padding), 118px (hero to next section), 194px (hero top padding), 200px
- Lists and stacks use `gap` (70px on the main list, 10px in the nav)

## Font Hierarchy
- Hero h1: Bricolage Grotesque 100px / 100px, 600, -1.4px tracking
- h2: Bricolage Grotesque 48px / 57.6px, 600, -1px
- h3: Bricolage Grotesque 32px / 38.4px, 600
- h4: Bricolage Grotesque 28px / 33.6px, 600
- Lede: Inter Display 20px / 26px, 500
- Body: Inter Display 16px to 18px, 500
- Caption: Inter Display 14px, 500

## Color Palette
- Background #FFFFFF (87% of measured background area)
- Pill and panel surface #EDF1F4 (7.8%)
- Headings and dark buttons #1D1D1D
- Body text #4D585F (grey tinted toward blue)
- Faint text #BABABA
- Call to action blue, about #3A77E5 (fill and shadow tint of the primary button only)
- Photographs carry the rest: sky blue, grass green, meadow pink

## Image Ratios
- Hero product screenshot 1.73:1 at 1060px wide
- Full-bleed photo backdrops 1.2:1 at page width
- Landscape strip 2.56:1
- Portraits in the use-case carousel about 0.8:1, inside 30px radius cards

## Component Tokens
- Radius: 10px (small controls), 20px (inner panels), 30px (photo cards), 100px (pills: buttons, tags, nav), 50% (icons, avatars)
- Primary button shadow: `inset 4px 4px 8px rgba(255,255,255,.3), inset -4px -4px 8px rgba(255,255,255,.3), 0 8px 16px rgba(58,119,229,.5)`
- Dark button shadow: same insets, drop `0 8px 16px rgba(29,29,29,.5)`
- Nav: a white pill, 800px wide, floating 16px from the top, ringed by `0 0 0 4px rgba(221,229,237,.7)`
- Grid: two-column 380px + 380px with 30px gutter for feature pairs; content column about 1060px
- Alignment: hero and section heads centred; card and footer text left aligned
- Motion: `transition: all` on some elements, backdrop-filter 0.3s linear, colour 0.4s cubic-bezier(0.44, 0, 0.56, 1)
- Interaction: no `:focus-visible` rules, no `prefers-reduced-motion` rules found

---

# Taste DNA

### Weather, not circuitry, behind the money
- **Trigger**: When the hero had to sit a finance dashboard in front of cautious buyers.
- **Decision**: Daylight sky, grass and meadow photographs as full-bleed backdrops, over the dark gradient or abstract-mesh backdrops most finance and AI templates use.
- **Reason**: Someone about to trust a product with savings reads a calm outdoor scene as low threat, so the product appears inside something familiar rather than inside a machine.
- **Evidence**: hero backdrop is a 1440 x 1200 sky photograph (1.2:1); the dashboard rises out of a grass hill at the fold; the footer panel floats over a meadow photograph; white covers 87% of the measured background area between them.

### The product is the hero image
- **Trigger**: When choosing what fills the first screen under the headline.
- **Decision**: A 1060px wide screenshot of the actual dashboard with readable figures, over an illustration, a 3D object or a stock photograph of people.
- **Reason**: A buyer judging a money tool wants to see the screens they will use; a believable interface answers "what do I get" before any copy does.
- **Evidence**: hero image 1060 x 614 (1.73:1); values such as $58,420.00 legible at 1440; three more product crops at 1.67:1 to 2.17:1 further down.

### One blue, everything else ink and cool grey (restraint)
- **Trigger**: When deciding how much colour the interface chrome should carry.
- **Decision**: Near-black #1D1D1D headings, cool grey #4D585F body and #EDF1F4 pills, with blue spent only on the primary call to action, over colour-coded sections or multi-hue gradients.
- **Reason**: When the photographs already carry colour, keeping the chrome quiet leaves the one action unmistakable.
- **Evidence**: backgrounds #FFFFFF 87% and #EDF1F4 7.8% of area; text #4D585F x83 and #1D1D1D x80; blue appears only as the Get started fill and its rgba(58,119,229,.5) shadow tint.

### Buttons you can feel, pills everywhere
- **Trigger**: When styling the few controls on a mostly photographic page.
- **Decision**: 100px pills with three-layer shadows (two white inner highlights plus a drop tinted to the button colour), over flat filled buttons.
- **Reason**: Against busy photographs a flat button disappears; inner light and a tinted drop make it read as an object to press.
- **Evidence**: radius 100px on 60 elements (buttons, nav, tags); shadow stack as listed in Component Tokens; the nav pill carries a 4px pale ring instead of a hard border.

## Caveats
- It is a template: the stats strip (10,000+ users, 4.9 rating) is placeholder social proof, not evidence. Nuberry must never copy that pattern.
- No `:focus-visible` and no `prefers-reduced-motion` handling; `transition: all` is used. These are the parts not to take.
