# Asset 02: a parent and child at home (home, "why their name matters")

## What it is for

The jamun band under the hero explains why the investment is made in the child's name ("Their name", "Their future", "Their story"). A quiet photograph of a parent and child together at home gives that section a human moment. It appears once, as a wide image with rounded corners between the heading and the three points. No caption, no name: it is a scene, not a testimonial.

The band is jamun (#3A1A4D) in light mode and a deeper jamun (#4A2560) in dark mode, so the photograph is graded warm with plum shadows to sit on both.

## Deliver

- File: `family-moment.jpg`, put it in `src/assets/redesign/` (picked up on the next build).
- Size: 2400 x 1350 px (16:9), sRGB, JPEG quality 90.
- Keep the two people inside the middle 60 percent of the width: on phones the image is cropped to 4:3 around the centre.
- Make three or four candidates; pick the least posed.

## Prompt

```
Candid documentary-style photograph, landscape 16:9. An Indian mother in her early thirties and her son of about eight sit side by side at a simple wooden dining table at home in a Mumbai apartment, early evening. The boy holds a small round terracotta gullak, a traditional clay piggy bank with a coin slot, in both hands and looks at it while his mother leans in and watches him with a calm, attentive expression, one hand resting on the table near a closed notebook. They are not looking at the camera. Natural ordinary clothes: she wears a plain plum cotton kurta, he wears a mustard yellow t-shirt. Warm low sunlight comes through a window on the left and falls across the table; the background is a softly out-of-focus wall with a single green plant, uncluttered. Shallow depth of field, 35mm lens look, f/2.8, gentle film grain. Colour grade: warm and muted, low saturation, soft plum tones in the shadows, highlights never pure white. Quiet, unhurried, real.
```

## Negative prompt

```
text, letters, numbers, logo, watermark, brand, smartphone screen with interface, money notes, coins spilling, gold jewellery heavy, posed smiles at camera, thumbs up, stock photo look, studio lighting, cluttered background, festival decorations, harsh flash, oversaturated colours, pure white highlights, cartoon, illustration, 3D render, extra fingers, deformed hands, distorted faces
```

## How it is used

- Shown once on the jamun band, full container width, `--radius-xl` corners, cropped to about 21:9 on wide screens and 4:3 on phones with `object-fit: cover`.
- Decorative (`alt=""`), so no new words reach the page.
- Lazy-loaded (it is below the first screen) and converted to AVIF and WebP at build time.

## Check before handing over

- Hands and faces are natural; the gullak reads as terracotta clay, not plastic.
- Nobody looks into the lens.
- The subjects stay inside the centre 60 percent of the frame.
