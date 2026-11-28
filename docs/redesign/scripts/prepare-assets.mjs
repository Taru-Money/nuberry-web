// Prepares the AI-generated images in docs/redesign/redesign/ for the site.
// Run once after new images land:  node docs/redesign/scripts/prepare-assets.mjs
// - Renames them to the slots the pages look for (src/assets/redesign/...).
// - On the two pink-backed images, moves pixels close to the generated pink
//   onto the brand raspberry token (#d6336c, the same in both themes), with a
//   soft falloff, so the photo and the raspberry stage are one colour. Skin,
//   clay and fabric are far from that pink and are not touched.
// - On the hero hand, replaces the chroma green screen with the phone's dark
//   glass (so no green can ever fringe the live screen laid over it) and
//   prints the screen rectangle as percentages for site.css / index.astro.
// Sources are stored as WebP; Astro serves AVIF first, WebP as the fallback,
// at the widths each page asks for. The founder photo is copied from
// public/brand (which JSON-LD keeps pointing at) so pages can serve it optimised.
import { copyFileSync } from 'node:fs'
import sharp from 'sharp'
import { readdirSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const SRC = 'docs/redesign/redesign'
const OUT = 'src/assets/redesign'
const BRAND = [0xd6, 0x33, 0x6c] // --brand
const GLASS = [0x24, 0x12, 0x2f] // --device-frame (jamun ink)
mkdirSync(join(OUT, 'covers'), { recursive: true })

const slots = [
  [/Green-Screen Smartphone/i, 'hero-parent-hand.webp', 'hand'],
  [/Child Holding Terracotta/i, 'about-hero-gullak.webp', 'pink'],
  [/Mother and Son/i, 'family-moment.webp'],
  [/Origami Boat/i, 'not-found-paper-boat.webp'],
  [/Sketchbook, Pencil/i, 'covers/cover-complete-guide.webp'],
  [/Terracotta Piggy Banks on Cloth/i, 'covers/cover-comparison.webp'],
  [/Magnifying Glass/i, 'covers/cover-research.webp'],
  [/Fountain Pen/i, 'covers/cover-tax.webp'],
  [/Wooden Block Tower/i, 'covers/cover-how-it-works.webp'],
  [/Hourglass/i, 'covers/cover-the-numbers.webp'],
  [/Sneakers/i, 'covers/cover-getting-started.webp'],
]

const files = readdirSync(SRC)
for (const [re, out, mode] of slots) {
  const file = files.find((f) => re.test(f))
  if (!file) { console.log(`missing source for ${out}`); continue }
  const img = sharp(join(SRC, file))
  if (!mode) {
    await img.webp({ quality: 88, effort: 6 }).toFile(join(OUT, out))
    console.log(`${out}  <-  ${file}`)
    continue
  }
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true })
  // The generated background colour: the median of the four corners.
  const px = (x, y) => { const i = (y * info.width + x) * 3; return [data[i], data[i + 1], data[i + 2]] }
  const corners = [px(8, 8), px(info.width - 9, 8), px(8, 60), px(info.width - 9, 60)]
  const bg = [0, 1, 2].map((c) => corners.map((p) => p[c]).sort((a, b) => a - b)[1])
  const shift = BRAND.map((v, c) => v - bg[c])
  let minX = info.width, minY = info.height, maxX = 0, maxY = 0
  for (let i = 0; i < data.length; i += 3) {
    const r = data[i], g = data[i + 1], b = data[i + 2]
    // Pink background, with a soft edge so antialiased outlines blend too.
    const d = Math.hypot(r - bg[0], g - bg[1], b - bg[2])
    const w = Math.max(0, Math.min(1, 1 - (d - 18) / 50))
    if (w > 0) for (let c = 0; c < 3; c++) data[i + c] = Math.max(0, Math.min(255, Math.round(data[i + c] + w * shift[c])))
    // Chroma green (hand image only) becomes the phone's dark glass.
    if (mode === 'hand') {
      const green = Math.max(0, Math.min(1, (g - Math.max(r, b) - 60) / 80))
      if (green > 0) {
        for (let c = 0; c < 3; c++) data[i + c] = Math.round(data[i + c] * (1 - green) + GLASS[c] * green)
        if (green > 0.9) { const p = i / 3, x = p % info.width, y = Math.floor(p / info.width); minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y) }
      }
    }
  }
  // Near-lossless keeps the corrected raspberry exact enough to sit flush on the stage.
  await sharp(data, { raw: info }).webp({ nearLossless: true, quality: 85, effort: 6 }).toFile(join(OUT, out))
  console.log(`${out}  <-  ${file}  (background #${bg.map((v) => v.toString(16).padStart(2, '0')).join('')} -> #d6336c)`)
  if (mode === 'hand') {
    const pct = (v, total) => +(v / total * 100).toFixed(2)
    console.log(`  screen: left ${pct(minX, info.width)}%  top ${pct(minY, info.height)}%  width ${pct(maxX - minX + 1, info.width)}%  height ${pct(maxY - minY + 1, info.height)}%  (${maxX - minX + 1} x ${maxY - minY + 1} of ${info.width} x ${info.height})`)
  }
}

await sharp('public/brand/akshay-kumar.jpg').webp({ quality: 88, effort: 6 }).toFile(join(OUT, 'akshay-kumar.webp'))
console.log('akshay-kumar.webp  <-  public/brand/akshay-kumar.jpg (the public file is unchanged)')
