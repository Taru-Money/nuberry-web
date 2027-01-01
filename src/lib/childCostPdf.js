// Makes the "cost of raising your child" PDF that /api/child-cost-report emails.
// Figures come from plan() in childCost.js and colours from the design tokens,
// so a price or brand change reaches the PDF without editing this file.
import { PDFDocument, rgb } from 'pdf-lib'
import fontkit from '@pdf-lib/fontkit'
import tokens from '../../design/tokens.json'
import { BODY, BOLD, DISPLAY, LOGO } from './pdfAssets.js'
import { plan, money, monthly } from './childCost.js'
import { COMPANY, CONTACT_EMAIL, RISK_DISCLAIMER } from './site.js'

const color = (name) => {
  const hex = tokens.color.tokens.find((t) => t.name === name).value.light
  return rgb(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255))
}
const W = 595.28, H = 841.89, M = 44, INNER = W - 2 * M
const BOTTOM = 74 // space kept for the footer

export async function makePlanPdf(state) {
  const p = plan(state)
  const doc = await PDFDocument.create()
  doc.registerFontkit(fontkit)
  const [body, bold, display] = await Promise.all([BODY, BOLD, DISPLAY].map((f) => doc.embedFont(f)))
  const logo = await doc.embedPng(LOGO)
  doc.setTitle('What it costs to raise your child')
  doc.setAuthor('Nuberry')
  doc.setLanguage('en-IN')

  const ink = color('text'), muted = color('text-muted'), heading = color('heading'), line = color('border')
  const jamun = color('secondary'), sunshine = color('highlight'), berry = color('brand'), mist = color('surface-subtle')
  let page, y

  const wrap = (text, font, size, width) => {
    const lines = []
    let current = ''
    for (const word of text.split(' ')) {
      const next = current ? `${current} ${word}` : word
      if (current && font.widthOfTextAtSize(next, size) > width) { lines.push(current); current = word } else current = next
    }
    return [...lines, current]
  }
  const put = (text, x, at, { font = body, size = 10, fill = ink, right = false } = {}) =>
    page.drawText(text, { x: right ? x - font.widthOfTextAtSize(text, size) : x, y: at, font, size, color: fill })
  const para = (text, { font = body, size = 10, fill = ink, width = INNER, x = M, gap = 8 } = {}) => {
    for (const l of wrap(text, font, size, width)) { put(l, x, y - size, { font, size, fill }); y -= size * 1.45 }
    y -= gap
  }
  const newPage = () => { page = doc.addPage([W, H]); y = H - M }
  const room = (need) => { if (y - need < BOTTOM) newPage() }
  const title = (text, need = 120) => { room(need); y -= 10; para(text, { font: display, size: 17, fill: heading, gap: 4 }) }
  const box = (x, top, w, h, fill) => page.drawRectangle({ x, y: top - h, width: w, height: h, color: fill })

  // cols: [{ h, w, right }]; rows: arrays of text; the first column can be [text, small text].
  const table = (cols, rows, { size = 9.5, pad = 6, totals = 0 } = {}) => {
    const head = () => {
      const lines = cols.map((c) => wrap(c.h, bold, 8.5, c.w - 8))
      const h = Math.max(...lines.map((l) => l.length)) * 11 + 8
      box(M, y, INNER, h, mist)
      let x = M
      cols.forEach((c, i) => { lines[i].forEach((l, n) => put(l, c.right ? x + c.w - 4 : x + 4, y - 13 - n * 11, { font: bold, size: 8.5, fill: heading, right: c.right })); x += c.w })
      y -= h
    }
    head()
    rows.forEach((r, n) => {
      const total = n >= rows.length - totals
      const font = total ? bold : body
      const cells = r.map((v, i) => wrap(v, font, size, cols[i].w - 8))
      const h = Math.max(...cells.map((c) => c.length)) * size * 1.3 + pad
      if (y - h < BOTTOM) { newPage(); head() }
      let x = M
      cells.forEach((c, i) => { c.forEach((l, k) => put(l, cols[i].right ? x + cols[i].w - 4 : x + 4, y - pad / 2 - size - k * size * 1.3, { font, size, right: cols[i].right })); x += cols[i].w })
      y -= h
      page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.6, color: line })
    })
    y -= 12
  }

  // Page 1: the answer
  newPage()
  box(0, H, W, 218, jamun)
  page.drawImage(logo, { x: M, y: H - 62, width: 104, height: 104 * (logo.height / logo.width) })
  y = H - 82
  para('What it costs to raise your child', { font: display, size: 27, fill: color('on-secondary'), gap: 0 })
  para(`For ${p.who}. ${p.span}.`, { size: 11, fill: color('on-secondary-muted') })
  put("Total at today's prices", M, H - 158, { size: 10, fill: color('on-secondary-muted') })
  put(money(p.today), M, H - 188, { font: display, size: 28, fill: sunshine })
  put(`Total if prices rise ${p.pct}% a year`, M + INNER / 2, H - 158, { size: 10, fill: color('on-secondary-muted') })
  put(money(p.rising), M + INNER / 2, H - 188, { font: display, size: 28, fill: sunshine })
  y = H - 234

  title('What to save each month')
  para(`College and after will cost about ${money(p.late)} by the time the bills arrive, if prices rise ${p.pct}% a year. This is what you'd put away every month until your child turns 18 to pay for it.`)
  const q = INNER / 4
  table([{ h: 'When you start', w: q }, { h: 'Save each month', w: q, right: true }, { h: 'You put in', w: q, right: true }, { h: 'Gains at an assumed 10% a year', w: q, right: true }],
    p.starts.map((s) => [s.name, monthly(s.amount), money(s.put), money(s.gains)]), { size: 11, pad: 10 })
  para("The 10% is an assumption, before fund costs, exit load and tax, so a real plan would need more. It is not a promise of returns. Mutual funds can and do lose money. ", { size: 9, fill: muted })

  title('If prices rise faster or slower')
  table([{ h: 'Prices rise', w: INNER / 2 }, { h: 'Your total', w: INNER / 2, right: true }], p.rises.map(([r, v]) => [`${r}% a year`, money(v)]), { size: 11, pad: 8 })

  // Page 2: the choices, and where the money goes
  newPage()
  title('Your choices')
  table([{ h: 'Cost', w: 150 }, { h: 'Your choice', w: INNER - 240 }, { h: "Today's prices", w: 90, right: true }],
    [...p.choices.map(([a, b, c]) => [a, b, money(c)]), ['Total', '', money(p.today)]], { size: 10, pad: 9, totals: 1 })

  title('Where your money goes', 190)
  const biggest = Math.max(...p.parts.map(([, v]) => v))
  for (const [name, v] of p.parts) {
    put(name, M, y - 10, { size: 10 })
    box(M + 180, y - 2, 240, 9, mist)
    if (v > 0) box(M + 180, y - 2, Math.max(240 * (v / biggest), 1), 9, berry)
    put(money(v), W - M, y - 10, { font: bold, size: 10, right: true })
    y -= 18
  }

  // Page 3: year by year
  newPage()
  title('Your costs, year by year')
  para(`All columns are at today's prices except the last, which shows the same year if prices rise ${p.pct}% a year.`)
  const c = 61, first = INNER - c * 7
  table([{ h: 'Age', w: first }, ...['Birth and baby', 'School', 'Tuition, coaching, hobbies', 'Everyday and doctor', 'College and after', 'That year', `If prices rise ${p.pct}%`].map((h) => ({ h, w: c, right: true }))],
    [...p.years.map((r) => [r.age, ...r.columns.map((v) => (v > 0 ? money(v) : '-')), money(r.now), money(r.later)]),
      ['Total', ...p.columnTotals.map(money), money(p.today), money(p.rising)]], { size: 8.5, pad: 6.5, totals: 1 })

  // Last: how it was worked out
  title('How we worked this out', 170)
  for (const text of [
    'Prices are for the city you picked, or the average of eight big cities, in December 2026. Most come from government surveys and published fees; a few are our own estimates. College and the degree after it cost the same for every city.',
    "With rising prices, we multiply each year's cost by (1 + rate) for every year from today until you pay it. Most people work for a few years before the degree after college, so it has its own row. Its price is raised to age 23.",
    ...(p.age ? ['Years that have already passed are left out, and the year your child is in now is counted in full. Childcare is counted from 6 months to 3 years, and baby things over the first three years.'] : []),
    'Not counted: rent, food and household bills, health insurance, hospital stays, holidays, weddings, scholarships, loans, and income a parent gives up.',
    `For information only; not investment, tax or legal advice. Sources and full notes: nuberry.in/cost-of-raising-a-child. Questions: ${CONTACT_EMAIL}.`,
  ]) { room(30); para(text, { size: 9, fill: muted, gap: 4 }) }

  const pages = doc.getPages()
  pages.forEach((each, i) => {
    page = each
    page.drawLine({ start: { x: M, y: 58 }, end: { x: W - M, y: 58 }, thickness: 0.6, color: line })
    const note = `${RISK_DISCLAIMER} Nuberry is a brand of ${COMPANY.legalName}, an AMFI-registered mutual fund distributor (ARN ${COMPANY.arn}). CIN ${COMPANY.cin}. ${COMPANY.address}.`
    wrap(note, body, 7.5, INNER - 50).forEach((l, n) => put(l, M, 46 - n * 10, { size: 7.5, fill: muted }))
    put(`${i + 1} of ${pages.length}`, W - M, 46, { size: 7.5, fill: muted, right: true })
  })
  return { bytes: await doc.save(), summary: p }
}
