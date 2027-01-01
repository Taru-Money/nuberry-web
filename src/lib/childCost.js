// The cost of raising a child: all the maths and wording that depends on what
// the parent picks. Used at build time by
// src/pages/cost-of-raising-a-child.astro, so the page ships real numbers in
// its HTML, and in the browser when a choice changes. The emailed PDF
// (src/lib/childCostPdf.js) uses plan() below, so it always matches. Prices per city live in
// src/data/childCost.json. Only what is still to come is counted: years before the
// child's age are left out, and the current year counts in full.
import D from '../data/childCost.json'

export const { cities: CITIES, labels: LABELS, presets: PRESETS } = D
export const AVG = 'All 8 cities'
export const WAYS = ['Government', 'Essential', 'Premium', 'Global']
export const KEYS = ['birth', 'care', 'vacdoc', 'baby', 'school', 'tuition', 'coach', 'hobby', 'living', 'health', 'college', 'after']
export const RETURN = 0.1 // assumed yearly return in the saving illustration
export const DEFAULT_RISE = 0.06
export const RISES = [0.04, 0.06, 0.08]
export const MAX_AGE = 17
export const MAIN = ['school', 'college', 'after'] // asked up front; the other nine start at Essential

export const initialState = () => ({ age: 0, city: AVG, rise: DEFAULT_RISE, picks: { ...PRESETS.Essential } })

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

// The share of each cost that falls in each year: index 0 to 22 is the age,
// 23 is the degree after college. Each list adds up to 1.
const spread = (from, weights) => {
  const y = new Array(24).fill(0)
  weights.forEach((w, i) => { y[from + i] = w / sum(weights) })
  return y
}
const even = (from, to) => spread(from, new Array(to - from + 1).fill(1))
const SHARES = {
  birth: even(0, 0), care: even(0, 5), vacdoc: even(0, 5), baby: even(0, 5), school: spread(3, SCHOOL_W), tuition: spread(6, TUITION_W),
  coach: even(16, 17), hobby: spread(4, HOBBY_W), living: even(0, 17), health: even(6, 22), college: even(18, 21), after: even(23, 23),
}
// The published totals spread childcare and baby things evenly over 0 to 5. That
// is close enough from birth, but it would bill a 4-year-old for daycare they have
// finished. So once a child is 1 or older, childcare follows its real 30 months
// (6 months to 3 years) and baby things the first three years.
const SHARES_BORN = { ...SHARES, care: spread(0, [0.5, 1, 1]), baby: even(0, 2) }
const shares = (key, age) => (age ? SHARES_BORN : SHARES)[key]
export const left = (key, age) => sum(shares(key, age).slice(age))

const cityList = (city) => (city === AVG ? CITIES : [city])
const fullCost = (city, key, option) => {
  const list = cityList(city)
  return sum(list.map((c) => D.city[c][key][option])) / list.length
}
// What an option costs from the child's age on, at today's prices.
export const optionCost = (city, key, option, age = 0) => fullCost(city, key, option) * left(key, age)
const label = (key, option) => LABELS[key].find(([o]) => o === option)?.[1] ?? ''


// Cost at today's prices for each year still to come; earlier years are 0.
const byYear = (city, picks, keys, age) => {
  const y = new Array(24).fill(0)
  for (const key of keys) {
    const cost = fullCost(city, key, picks[key])
    shares(key, age).forEach((w, a) => { if (a >= age) y[a] += cost * w })
  }
  return y
}
const raise = (y, rate, age) => y.map((v, a) => (a < age ? 0 : v * Math.pow(1 + rate, a - age)))
const rows = (y, age) => [...y.slice(age, 22), y[22] + y[23]]

// Monthly saving, from startAge to 18, that pays every bill from 18 onwards as it arrives.
function saving(raised, startAge) {
  const m = Math.pow(1 + RETURN, 1 / 12) - 1
  const need = sum(raised.map((v, a) => (a >= 18 ? v / Math.pow(1 + RETURN, a - 18) : 0)))
  return (need * m) / (Math.pow(1 + m, (18 - startAge) * 12) - 1)
}

export function totals(city, picks, rate = DEFAULT_RISE, age = 0) {
  const k = Object.fromEntries(KEYS.map((key) => [key, optionCost(city, key, picks[key], age)]))
  const y = byYear(city, picks, KEYS, age)
  const raised = raise(y, rate, age)
  return { k, y, raised, today: sum(y), rising: sum(raised), late: sum(raised.slice(18)), saveNow: saving(raised, age) }
}
export { monthly }

const STAGES = [[0, 'Birth and first year'], [2, 'Baby years'], [5, 'Nursery and KG'], [10, 'Primary school'], [15, 'Middle and high school'], [17, 'Class XI, XII and coaching'], [21, 'College'], [22, "MBA or master's"]]
const stage = (a) => STAGES.find(([to]) => a <= to)[1]
export const NAMES = {
  birth: 'Being born', care: 'Childcare', vacdoc: 'Vaccines and doctor, to 5', baby: 'Baby things', school: 'School',
  tuition: 'Tuition', coach: 'Coaching', hobby: 'Hobby classes', living: 'Clothes, phone, pocket money, birthdays',
  health: 'Doctor and dentist, from 6', college: 'College', after: 'After college',
}
const PARTS = [
  ['Being born', ['birth']], ['Baby years', ['care', 'vacdoc', 'baby']], ['School', ['school']], ['Tuition, coaching, hobbies', ['tuition', 'coach', 'hobby']],
  ['Clothes, phone, doctor, birthdays', ['living', 'health']], ['College', ['college']], ['After college', ['after']],
]
const COLUMNS = [['birth', 'care', 'vacdoc', 'baby'], ['school'], ['tuition', 'coach', 'hobby'], ['living', 'health'], ['college', 'after']]
const pick = (k, names) => sum(names.map((n) => k[n]))

export const ageLabel = (age) => (age ? `${age} ${age === 1 ? 'year' : 'years'} old` : 'Under 1, or not born yet')
const who = ({ age, city }) => `${age ? `${age === 8 || age === 11 ? 'an' : 'a'} ${age}-year-old` : 'a new baby'} ${city === AVG ? 'in a big city (average of eight)' : `in ${city}`}`
const span = (age) => (age ? `From age ${age} to the end of studies` : 'From birth to the end of studies')

// Everything on the page that depends on the state, as HTML keyed by the
// data-cc attribute of the element it goes into. No user text ends up in here:
// every string comes from this file or childCost.json.
export function view({ age, city, rise, picks }) {
  const pct = Math.round(rise * 100)
  const t = totals(city, picks, rise, age)
  const out = {}
  out.who = `For ${who({ age, city })}`
  out.span = `${span(age)}, this is what you'd pay for the choices below.${age ? ' Money you have already spent is not counted.' : ''}`
  out.today = money(t.today)
  out.rising = money(t.rising)
  out.risingLabel = `If prices rise ${pct}% a year`

  const parts = PARTS.map(([name, names]) => [name, pick(t.k, names)]).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1])
  out.top = parts.slice(0, 3).map(([name, v]) => `<li><span>${name}</span><b>${money(v)}</b><i><i style="width:${((v / parts[0][1]) * 100).toFixed(1)}%"></i></i></li>`).join('')
  out.rows = KEYS.filter((key) => left(key, age) > 0).map((key) => `<tr><th scope="row">${NAMES[key]}</th><td class="cc-l">${label(key, picks[key])}</td><td>${money(t.k[key])}</td></tr>`).join('') +
    `<tr class="cc-total"><th scope="row" colspan="2">Total, today's prices</th><td>${money(t.today)}</td></tr>`

  const others = KEYS.filter((key) => !MAIN.includes(key) && left(key, age) > 0)
  const mid = others.filter((key) => picks[key] === PRESETS.Essential[key]).length
  out.mid = mid === others.length ? `We used mid-range costs for the other ${others.length} things you'll pay for, such as tuition, clothes and doctor visits. Yours may be different.`
    : mid ? `You've changed ${others.length - mid} of the other ${others.length} costs. The rest are our mid-range ones.` : `You've changed all ${others.length} of the other costs.`

  out['a-age'] = ageLabel(age)
  out['a-city'] = city === AVG ? 'Other city (average of eight)' : city
  for (const key of MAIN) out[`a-${key}`] = label(key, picks[key])

  const yearly = rows(t.raised, age)
  const max = Math.max(...yearly)
  out.bars = yearly.map((v) => `<div style="height:${Math.max((v / max) * 100, 0.6).toFixed(1)}%"></div>`).join('')
  out.axis = yearly.map((_, i) => `<span>${i + age < 22 ? i + age : 'PG'}</span>`).join('')
  out.late = `College and after will cost about <b>${money(t.late)}</b> by the time the bills arrive, if prices rise ${pct}% a year. Your plan shows how much to put away each month to be ready for it.`
  return out
}

// Checks choices that arrive from outside (the report form) and returns a clean
// state, or null if anything isn't one of the options on the page.
export function readState(input) {
  const { age, city, rise, picks } = input ?? {}
  if (!Number.isInteger(age) || age < 0 || age > MAX_AGE || !(city === AVG || CITIES.includes(city)) || !RISES.includes(rise)) return null
  const clean = {}
  for (const key of KEYS) {
    if (!LABELS[key].some(([o]) => o === picks?.[key])) return null
    clean[key] = picks[key]
  }
  return { age, city, rise, picks: clean }
}

// The detailed plan in the emailed PDF: the same figures as the page, plus the
// year-by-year costs and the monthly saving, as plain data.
export function plan({ age, city, rise, picks }) {
  const t = totals(city, picks, rise, age)
  const columns = COLUMNS.map((names) => rows(byYear(city, picks, names, age), age))
  const now = rows(t.y, age)
  const later = rows(t.raised, age)
  const startAges = [age, ...[8, 12, 15].filter((a) => a > age).slice(0, 2)]
  return {
    age,
    who: who({ age, city }),
    span: span(age),
    pct: Math.round(rise * 100),
    today: t.today,
    rising: t.rising,
    late: t.late,
    choices: KEYS.filter((key) => left(key, age) > 0).map((key) => [NAMES[key], label(key, picks[key]), t.k[key]]),
    parts: PARTS.map(([name, names]) => [name, pick(t.k, names)]).filter(([, v]) => v > 0),
    rises: RISES.map((r) => [Math.round(r * 100), sum(raise(t.y, r, age))]),
    starts: startAges.map((from, i) => {
      const amount = saving(t.raised, from)
      const put = amount * (18 - from) * 12
      return { name: i ? `At age ${from}` : age ? `Now, at age ${age}` : 'At birth', amount, put, gains: t.late - put }
    }),
    years: now.map((v, i) => ({ age: i + age < 22 ? String(i + age) : 'After college', stage: stage(i + age), columns: columns.map((c) => c[i]), now: v, later: later[i] })),
    columnTotals: columns.map(sum),
  }
}
