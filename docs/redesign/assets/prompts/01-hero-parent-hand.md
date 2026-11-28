# Asset 01: parent's hand holding the phone (home hero)

## What it is for

The home hero shows the parent app on a raspberry stage to the right of the headline. This photograph adds a parent's hand holding that phone, the way Lava's hero does. The app screen itself is not part of the photograph: it stays live HTML from the design system (theme-aware, readable by search engines), placed over a flat green screen in the image.

The stage colour is `--brand` (#D6336C), which is the same in light and dark themes, so one image serves both.

## Deliver

- File: `hero-parent-hand.png`, put it in `src/assets/redesign/`. Once it lands I measure the green screen and fit the live app screen to it (one small CSS change), then it ships.
- Size: 1600 x 2000 px (4:5, portrait), sRGB, PNG. A JPEG at quality 92 is fine too.
- Make three or four candidates and keep the one with the most natural hand and the cleanest green.

## Prompt

```
Photorealistic studio photograph, portrait 4:5. A single adult Indian hand, a parent's hand with warm medium-brown skin and short natural unpainted nails, holds a modern black smartphone upright from below and from the right side, the way a person holds a phone to show someone the screen. Only the hand, wrist and a soft plum-coloured cotton sleeve cuff are visible, entering from the bottom right corner of the frame. The phone is perfectly upright and faces the camera straight on, with no tilt and no perspective: its screen is a flat rectangle parallel to the image plane. The phone is centred horizontally and occupies about 46 percent of the image width; its top edge sits about 9 percent below the top of the frame and its bottom edge about 12 percent above the bottom of the frame. The thumb rests on the right edge of the phone and does not cover the screen. The phone has thin even black bezels, rounded corners and no visible logos, buttons or camera bump. The entire screen area is filled with a perfectly uniform flat chroma green, hex #00FF00, with no reflections, no glare, no gradient and no interface. The background is a seamless flat raspberry pink, hex #D6336C, evenly lit from edge to edge, with no vignette, no gradient, no texture and no shadow falling on it. Soft daylight from the upper left, gentle natural shading on the hand, a faint contact shadow only where fingers meet the phone. Sharp focus on the hand and phone, 85mm lens look, f/5.6, high detail skin texture, calm and warm, editorial product photography.
```

## Negative prompt

```
text, letters, numbers, logo, brand mark, app icons, user interface, reflections on the screen, glare, tilted phone, rotated phone, perspective distortion, two hands, extra fingers, missing fingers, fused fingers, long nails, nail polish, rings, bangles, watch, tattoo, heavy jewellery, background objects, gradient background, vignette, dark background, cast shadow on background, blur on the hand, cartoon, illustration, 3D render, plastic skin
```

## How it is used

- The image sits inside the raspberry stage, anchored to the bottom, at the stage's width. Its edges are feathered into the stage colour with a CSS mask, so a background that drifts a few shades from #D6336C still blends.
- The live phone screen (`src/components/mock/ParentHome.astro`) is positioned over the green rectangle. After the file lands I measure the green area and set four percentages in `site.css`. If the green spills onto the fingers or the phone edge, regenerate rather than colour-correct.
- The image is decorative (`alt=""`). The phone keeps its existing description, so no new words reach the page.
- Astro converts it to AVIF and WebP at build time and serves the right width. The headline stays the largest contentful paint.

## Check before handing over

- The green is one flat colour across the whole screen (sample a few points).
- The screen is a true rectangle, not a trapezoid.
- Five fingers, natural knuckles, no jewellery.
- The raspberry reaches every edge with no gradient.
