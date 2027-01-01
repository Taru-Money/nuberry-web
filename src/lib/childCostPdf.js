// Makes the "cost of raising your child" PDF that /api/child-cost-report emails.
// Figures come from plan() in childCost.js and colours from the design tokens,
// so a price or brand change reaches the PDF without editing this file.
import { PDFDocument, PDFString, rgb } from 'pdf-lib'
import fontkit from '@pdf-lib/fontkit'
import tokens from '../../design/tokens.json'
import { BODY, BOLD, DISPLAY, LOGO } from './pdfAssets.js'
import { money, monthly } from './childCost.js'
import { plan } from './childCostPlan.js'
import { COMPANY, CONTACT_EMAIL, RISK_DISCLAIMER } from './site.js'

const color = (name) => {
  const hex = tokens.color.tokens.find((t) => t.name === name).value.light
  return rgb(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255))
}
const W = 595.28, H = 841.89, M = 44, INNER = W - 2 * M
const BOTTOM = 74 // space kept for the footer

const LINK = 'nuberry.in/cost-of-raising-a-child'

export async function makePlanPdf(state, year = new Date(Date.now() + 5.5 * 3600e3).getUTCFullYear()) {
  const p = plan(state, year)
  const doc = await PDFDocument.create()
  doc.registerFontkit(fontkit)
  const [body, bold, display] = await Promise.all([BODY, BOLD, DISPLAY].map((f) => doc.embedFont(f)))
  const logo = await doc.embedPng(LOGO)
  doc.setTitle(`The money map for ${p.who}`)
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

  const link = (text, x, at, size, fill) => {
    put(text, x, at, { font: bold, size, fill })
    const note = doc.context.register(doc.context.obj({
      Type: 'Annot', Subtype: 'Link', Rect: [x, at - 3, x + bold.widthOfTextAtSize(text, size), at + size], Border: [0, 0, 0],
      A: { Type: 'Action', S: 'URI', URI: PDFString.of(`https://${LINK}/?utm_source=pdf`) },
    }))
    page.node.addAnnot(note)
  }
  const heading1 = (text, sub) => { para(text, { font: display, size: 23, fill: heading, gap: 2 }); if (sub) para(sub, { size: 11, fill: muted, gap: 12 }) }
  const panel = (h, fill = mist) => { box(M, y, INNER, h, fill); return y }

  // Page 1: the money map
  newPage()
  box(0, H, W, 196, jamun)
  page.drawImage(logo, { x: M, y: H - 54, width: 92, height: 92 * (logo.height / logo.width) })
  const site = bold.widthOfTextAtSize(LINK, 9)
  link(LINK, W - M - site, H - 46, 9, color('on-secondary-muted'))
  y = H - 72
  para(`The money map for ${p.who}`, { font: display, size: p.city.length > 11 ? 20 : 24, fill: color('on-secondary'), gap: 2 })
  const top = y - 12
  put(`${p.span}, at today's prices`, M, top, { size: 9.5, fill: color('on-secondary-muted') })
  put(money(p.today), M, top - 28, { font: display, size: 26, fill: sunshine })
  put(`If prices rise ${p.pct}% a year`, M + INNER * 0.6, top, { size: 9.5, fill: color('on-secondary-muted') })
  put(money(p.rising), M + INNER * 0.6, top - 28, { font: display, size: 26, fill: sunshine })
  y = H - 216
  const step = Math.min(68, (y - BOTTOM - 74) / p.phases.length)
  const most = Math.max(...p.phases.map((x) => x.cost))
  const rail = M + 7
  page.drawLine({ start: { x: rail, y: y - 12 }, end: { x: rail, y: y - 12 - step * (p.phases.length - 1) }, thickness: 2, color: jamun })
  for (const x of p.phases) {
    page.drawCircle({ x: rail, y: y - 12, size: 6, color: x.now ? berry : jamun })
    put(x.years, M + 26, y - 16, { font: bold, size: 10.5, fill: x.now ? color('brand-text') : muted })
    if (x.now) put('You are here', M + 26, y - 30, { font: bold, size: 9, fill: color('brand-text') })
    put(x.name, M + 132, y - 17, { font: display, size: 14, fill: heading })
    wrap(x.note, body, 9, 232).slice(0, 2).forEach((l, n) => put(l, M + 132, y - 31 - n * 11.5, { size: 9, fill: muted }))
    put(money(x.cost), W - M, y - 17, { font: display, size: 14, fill: heading, right: true })
    if (x.perYear) put(`about ${money(x.perYear)} a year`, W - M, y - 30, { size: 8.5, fill: muted, right: true })
    box(W - M - 110, y - 36, 110, 6, mist)
    const w = Math.max(110 * (x.cost / most), 2)
    box(W - M - 110, y - 36, w, 6, berry)
    y -= step
  }
  y -= 2
  if (p.jump) {
    const j = p.jump
    const text = `The biggest jump is in ${j.year}, when your child is about ${j.age}. The year's bill goes from ${money(j.before)} to ${money(j.after)}.`
    const at = panel(48)
    wrap(text, bold, 11, INNER - 32).forEach((l, n) => put(l, M + 16, at - 20 - n * 16, { font: bold, size: 11, fill: heading }))
    y -= 58
  }
  para(`These amounts include prices rising ${p.pct}% a year. Years are approximate: we count ${year} as ${p.age ? `the year your child is ${p.age}` : 'the year your child is born'}.`, { size: 8.5, fill: muted, gap: 0 })

  // Page 2: now, and the monthly saving
  newPage()
  heading1('What it means right now')
  title('Your next 12 months')
  para(`At today's prices, this year costs about ${money(p.next.total)}, or ${money(p.next.total / 12)} a month on average.`, { size: 11 })
  table([{ h: 'This year', w: INNER - 120 }, { h: 'Cost', w: 120, right: true }], p.next.items.map(([a, v]) => [a, money(v)]), { size: 10, pad: 7 })
  if (p.next.coming.length) {
    title('Coming up next')
    table([{ h: 'Year', w: 60 }, { h: 'What changes', w: INNER - 220 }, { h: "That year's bill", w: 160, right: true }], p.next.coming.map((x) => [String(x.year), `${x.text}, at about ${x.age}`, money(x.cost)]), { size: 10, pad: 7 })
  }
  title('What to save each month')
  para(`College and after will cost about ${money(p.late)} by the time the bills arrive, if prices rise ${p.pct}% a year. This is what you'd put away every month until your child turns 18 to pay for it.`)
  const q = INNER / 4
  table([{ h: 'When you start', w: q }, { h: 'Save each month', w: q, right: true }, { h: 'You put in', w: q, right: true }, { h: 'Gains at an assumed 10% a year', w: q, right: true }],
    p.starts.map((s) => [s.name, monthly(s.amount), money(s.put), money(s.gains)]), { size: 10.5, pad: 8 })
  para('The 10% is an assumption, before fund costs, exit load and tax, so a real plan would need more. It is not a promise of returns. Mutual funds can and do lose money.', { size: 9, fill: muted })

  // Page 3: what changes the number
  newPage()
  heading1('What changes your number', `The same child, with one choice changed at a time. Your total now is ${money(p.today)}, and the monthly saving is ${monthly(p.starts[0].amount)}.`)
  table([{ h: 'If you changed', w: 74 }, { h: 'To this', w: INNER - 264 }, { h: "Your total, today's prices", w: 100, right: true }, { h: 'Monthly saving becomes', w: 90, right: true }],
    p.swaps.map((s) => [s.name, s.to, `${s.by > 0 ? '+' : '-'} ${money(Math.abs(s.by))}`, s.save === null ? 'No change' : monthly(s.save)]), { size: 10, pad: 9 })
  para('The monthly saving is for college and after, so changing school, tuition or hobbies does not move it. It frees up money in those years instead.', { size: 9, fill: muted })
  title('The same choices in other cities', 190)
  const dearest = p.cities[0][1]
  for (const [name, v] of p.cities) {
    const mine = name === p.city
    put(name, M, y - 10, { font: mine ? bold : body, size: 10 })
    box(M + 100, y - 2, INNER - 190, 9, mist)
    box(M + 100, y - 2, (INNER - 190) * (v / dearest), 9, mine ? berry : jamun)
    put(money(v), W - M, y - 10, { font: mine ? bold : body, size: 10, right: true })
    y -= 18
  }
  y -= 6
  const close = p.cities.at(-1)[1] / dearest > 0.9
  para(close ? 'College and the degree after it cost the same wherever you live, which is why the cities are close.' : 'College and the degree after it cost the same wherever you live. Most of the gap comes from school fees.', { size: 9, fill: muted })

  // Page 4: for both parents
  newPage()
  heading1('Decide together', "Five questions to talk through. There are no right answers, only the ones you both agree on.")
  const ask = [
    'Look at the choices on the next page. Which would you change, and why?',
    'Would we pay for college abroad, or expect a loan or a scholarship?',
    "Is the degree after college ours to pay for, or our child's?",
    'If money gets tight, what goes first: hobby classes, tuition or the school?',
    'How much can we put away each month, starting when?',
  ]
  ask.forEach((text, n) => {
    page.drawCircle({ x: M + 12, y: y - 12, size: 12, color: jamun })
    const d = String(n + 1)
    put(d, M + 12 - display.widthOfTextAtSize(d, 13) / 2, y - 16.5, { font: display, size: 13, fill: color('on-secondary') })
    put(text, M + 36, y - 16, { font: bold, size: 12, fill: heading })
    for (const k of [0, 1]) page.drawLine({ start: { x: M + 36, y: y - 48 - k * 24 }, end: { x: W - M, y: y - 48 - k * 24 }, thickness: 0.8, color: color('border-strong') })
    y -= 92
  })
  const at = panel(112)
  put('Already saved something?', M + 16, at - 24, { font: display, size: 15, fill: heading })
  y = at - 34
  para(`Every ₹1 lakh you have already set aside for college takes about ${money(p.perLakh)} off the monthly saving, if it earns the same assumed 10% a year until your child is 18.`, { size: 10.5, x: M + 16, width: INNER - 32, gap: 0 })
  put('We have saved  ₹', M + 16, at - 92, { font: bold, size: 11 })
  page.drawLine({ start: { x: M + 112, y: at - 94 }, end: { x: M + 250, y: at - 94 }, thickness: 0.8, color: color('border-strong') })
  put('So we need  ₹', M + 272, at - 92, { font: bold, size: 11 })
  page.drawLine({ start: { x: M + 350, y: at - 94 }, end: { x: M + 430, y: at - 94 }, thickness: 0.8, color: color('border-strong') })
  put('a month', M + 436, at - 92, { font: bold, size: 11 })

  // Page 5: the choices
  newPage()
  heading1('Your choices')
  table([{ h: 'Cost', w: 150 }, { h: 'Your choice', w: INNER - 240 }, { h: "Today's prices", w: 90, right: true }],
    [...p.choices.map(([a, b, c]) => [a, b, money(c)]), ['Total', '', money(p.today)]], { size: 10, pad: 9, totals: 1 })
  title('If prices rise faster or slower')
  table([{ h: 'Prices rise', w: INNER / 2 }, { h: 'Your total', w: INNER / 2, right: true }], p.rises.map(([r, v]) => [`${r}% a year`, money(v)]), { size: 10, pad: 7 })

  // Page 6: year by year, and the method
  newPage()
  heading1('Every year, in detail')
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
    "Nuberry is building an app to help parents invest in their child's name. Join the waitlist at nuberry.in.",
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
