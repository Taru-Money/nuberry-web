// The cost of raising a child: all the maths and wording that depends on what
// the parent picks. Used at build time by
// src/pages/cost-of-raising-a-child.astro, so the page ships real numbers in
// its HTML, and in the browser when a choice changes. The emailed PDF
// (src/lib/childCostPdf.js) uses plan() below, so it always matches. Prices per city live in
// src/data/childCost.json. Everything assumes a child born today.
import D from '../data/childCost.json'

export const { cities: CITIES, labels: LABELS, presets: PRESETS } = D
export const AVG = 'All 8 cities'
export const WAYS = ['Government', 'Essential', 'Premium', 'Global']
export const KEYS = ['birth', 'care', 'vacdoc', 'baby', 'school', 'tuition', 'coach', 'hobby', 'living', 'health', 'college', 'after']
export const RETURN = 0.1 // assumed yearly return in the saving illustration
export const DEFAULT_RISE = 0.06 // price rise used while the page shows today's prices

export const initialState = () => ({ way: 'Premium', city: AVG, rise: 0, picks: { ...PRESETS.Premium } })

// Weights that spread a cost over the years it is paid.
const SCHOOL_W = [0.71, 0.71, 0.71, 0.85, 0.85, 0.85, 0.85, 0.85, 1.1, 1.1, 1.1, 1.31, 1.31, 1.46, 1.46] // 3 to 17
const TUITION_W = [0.53, 0.53, 0.53, 0.53, 0.53, 0.99, 0.99, 0.99, 1.13, 1.13] // 6 to 15
const HOBBY_W = [1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1] // 4 to 17

const sum = (a) => a.reduce((s, x) => s + x, 0)
export const money = (x) =>
  x >= 1e7 ? '₹' + (x / 1e7).toFixed(2) + ' crore'
    : x >= 1e5 ? '₹' + (x / 1e5).toFixed(1) + ' lakh'
      : x > 0 ? '₹' + (Math.round(x / 100) * 100).toLocaleString('en-IN') : '₹0'
const monthly = (x) => (x >= 1e5 ? '₹' + (x / 1e5).toFixed(2) + ' lakh' : money(x))

const cityList = (city) => (city === AVG ? CITIES : [city])
export const optionCost = (city, key, option) => {
  const list = cityList(city)
  return sum(list.map((c) => D.city[c][key][option])) / list.length
}
const label = (key, option) => LABELS[key].find(([o]) => o === option)?.[1] ?? ''

function costs(city, picks) {
  const k = Object.fromEntries(KEYS.map((key) => [key, optionCost(city, key, picks[key])]))
  return { ...k, early: k.care + k.vacdoc + k.baby }
}

// Cost at today's prices for each age 0 to 22; index 23 is the degree after college.
function byYear(k) {
  const y = new Array(24).fill(0)
  const spread = (from, weights, total) => weights.forEach((w, i) => { y[from + i] += (total * w) / sum(weights) })
  const even = (from, to, total) => { for (let a = from; a <= to; a++) y[a] += total / (to - from + 1) }
  y[0] += k.birth
  even(0, 5, k.early)
  even(6, 22, k.health)
  spread(3, SCHOOL_W, k.school)
  spread(6, TUITION_W, k.tuition)
  even(16, 17, k.coach)
  spread(4, HOBBY_W, k.hobby)
  even(0, 17, k.living)
  even(18, 21, k.college)
  y[23] += k.after
  return y
}
const raise = (y, rate) => y.map((v, a) => v * Math.pow(1 + rate, a))
const rows = (y) => [...y.slice(0, 22), y[22] + y[23]]

// Monthly saving, from startAge to 18, that pays every bill from 18 onwards as it arrives.
function saving(y, rate, startAge) {
  const m = Math.pow(1 + RETURN, 1 / 12) - 1
  const need = sum(raise(y, rate).map((v, a) => (a >= 18 ? v / Math.pow(1 + RETURN, a - 18) : 0)))
  return (need * m) / (Math.pow(1 + m, (18 - startAge) * 12) - 1)
}

export function totals(city, picks, rate = DEFAULT_RISE) {
  const k = costs(city, picks)
  const y = byYear(k)
  const late = raise(y, rate).slice(18)
  return { k, y, today: sum(y), rising: sum(raise(y, rate)), late: sum(late), saveFromBirth: saving(y, rate, 0) }
}
export { monthly }

const STAGES = [[0, 'Birth and first year'], [2, 'Baby years'], [5, 'Nursery and KG'], [10, 'Primary school'], [15, 'Middle and high school'], [17, 'Class XI, XII and coaching'], [21, 'College'], [22, "MBA or master's"]]
const stage = (a) => STAGES.find(([to]) => a <= to)[1]
const STEP_NAMES = {
  birth: '1. Being born', care: '2. Childcare', vacdoc: '2. Vaccines and doctor', baby: '2. Baby things', school: '3. School',
  tuition: '4. Tuition', coach: '4. Coaching', hobby: '5. Hobby classes', living: '6. Clothes, phone, pocket money',
  health: '6. Doctor and dentist', college: '7. College', after: '8. After college',
}
const PARTS = [
  ['Being born', ['birth']], ['Baby years', ['early']], ['School', ['school']], ['Tuition, coaching, hobbies', ['tuition', 'coach', 'hobby']],
  ['Clothes, phone, doctor, birthdays', ['living', 'health']], ['College', ['college']], ['After college', ['after']],
]
const COLUMNS = [['birth', 'early'], ['school'], ['tuition', 'coach', 'hobby'], ['living', 'health'], ['college', 'after']]
const SUBTOTALS = { birth: ['birth'], baby: ['early'], school: ['school'], extra: ['tuition', 'coach'], hobby: ['hobby'], life: ['living', 'health'], college: ['college'], after: ['after'] }
const pick = (k, names) => sum(names.map((n) => k[n]))
const ZERO = { birth: 0, early: 0, school: 0, tuition: 0, coach: 0, hobby: 0, living: 0, health: 0, college: 0, after: 0 }

// Everything on the page that depends on the state, as HTML keyed by the
// data-cc attribute of the element it goes into. No user text ends up in here:
// every string comes from this file or childCost.json.
export function view({ way, city, rise, picks }) {
  const rate = rise || DEFAULT_RISE
  const pct = Math.round(rate * 100)
  const t = totals(city, picks, rate)
  const { k, y } = t
  const same = KEYS.every((key) => picks[key] === PRESETS[way][key])
  const mix = same ? `${way === 'Government' ? 'Government only' : way} way` : `Your own mix, started from ${way === 'Government' ? 'Government only' : way}`
  const place = city === AVG ? 'average of eight cities' : city
  const yearly = rows(rise ? raise(y, rise) : y)
  const max = Math.max(...yearly)
  const out = {}

  out.name = `${mix}, ${place}`
  out.today = money(t.today)
  out.risingLabel = `If prices rise ${pct}% a year`
  out.rising = money(t.rising)
  out.report = `${same ? 'The ' : ''}${mix}${city === AVG ? ', average of eight cities' : ` in ${city}`}: ${money(t.today)} at today's prices, or about ${money(t.rising)} if prices rise ${pct}% a year. College and after make up ${Math.round(((k.college + k.after) / t.today) * 100)}% of the cost at today's prices.`
  out.reportCards = [["Total, today's prices", t.today], [`Total, prices rising ${pct}% a year`, t.rising]]
    .map(([a, b]) => `<div>${a}<b>${money(b)}</b></div>`).join('')
  out.reportRows = KEYS.map((key) => `<tr><th scope="row">${STEP_NAMES[key]}</th><td class="cc-l">${label(key, picks[key])}</td><td>${money(k[key])}</td></tr>`).join('') +
    `<tr class="cc-total"><th scope="row" colspan="2">Total, today's prices</th><td>${money(t.today)}</td></tr>` +
    `<tr class="cc-total"><th scope="row" colspan="2">Total if prices rise ${pct}% a year</th><td>${money(t.rising)}</td></tr>`
  for (const [id, names] of Object.entries(SUBTOTALS)) out[`sub-${id}`] = money(pick(k, names))

  out.bars = yearly.map((v) => `<div style="height:${Math.max((v / max) * 100, 0.6).toFixed(1)}%"></div>`).join('')

  const parts = PARTS.map(([name, names]) => [name, pick(k, names)])
  const biggest = parts.reduce((a, b) => (b[1] > a[1] ? b : a))
  out.biggest = `The biggest part of your bill is ${biggest[0].toLowerCase()}, at ${Math.round((biggest[1] / t.today) * 100)}% of the total.`
  out.parts = parts.map(([name, v]) => `<li><span>${name}</span><b>${money(v)}</b><i><i style="width:${((v / biggest[1]) * 100).toFixed(1)}%"></i></i></li>`).join('')

  out.late = `College and after will cost about <b>${money(t.late)}</b> by the time the bills arrive, if prices rise ${pct}% a year. Your plan shows how much to put away each month to be ready for it.`
  return out
}

// Checks choices that arrive from outside (the report form) and returns a clean
// state, or null if anything isn't one of the options on the page.
export function readState(input) {
  const { way, city, rise, picks } = input ?? {}
  if (!WAYS.includes(way) || !(city === AVG || CITIES.includes(city)) || ![0, 0.04, 0.06, 0.08].includes(rise)) return null
  const clean = {}
  for (const key of KEYS) {
    if (!LABELS[key].some(([o]) => o === picks?.[key])) return null
    clean[key] = picks[key]
  }
  return { way, city, rise, picks: clean }
}

// The detailed plan in the emailed PDF: the same figures as the page, plus the
// year-by-year costs and the monthly saving, as plain data.
export function plan(state) {
  const { city, rise, picks } = state
  const rate = rise || DEFAULT_RISE
  const t = totals(city, picks, rate)
  const { k, y } = t
  const columns = COLUMNS.map((names) => rows(byYear({ ...ZERO, ...Object.fromEntries(names.map((n) => [n, k[n]])) })))
  const now = rows(y)
  const later = rows(raise(y, rate))
  return {
    name: view(state).name,
    pct: Math.round(rate * 100),
    today: t.today,
    rising: t.rising,
    late: t.late,
    choices: KEYS.map((key) => [STEP_NAMES[key], label(key, picks[key]), k[key]]),
    parts: PARTS.map(([name, names]) => [name, pick(k, names)]),
    rises: [0.04, 0.06, 0.08].map((r) => [Math.round(r * 100), sum(raise(y, r))]),
    starts: [[0, 'At birth'], [8, 'At age 8'], [12, 'At age 12']].map(([age, name]) => {
      const amount = saving(y, rate, age)
      const put = amount * (18 - age) * 12
      return { name, amount, put, gains: t.late - put }
    }),
    years: now.map((v, a) => ({ age: a < 22 ? String(a) : 'After college', stage: stage(a), columns: columns.map((c) => c[a]), now: v, later: later[a] })),
    columnTotals: columns.map(sum),
  }
}
