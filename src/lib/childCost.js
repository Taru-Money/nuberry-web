// The cost of raising a child: all the maths and wording that depends on what
// the parent picks. Used twice: at build time by
// src/pages/cost-of-raising-a-child.astro, so the page ships real numbers in
// its HTML, and in the browser when a choice changes. Prices per city live in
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
  const shown = rise ? raise(y, rise) : y
  const yearly = rows(shown)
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

  out.years = `Here is what your choices cost each year, ${rise ? `with prices rising ${pct}% a year` : "at today's prices"}. The last column shows how much you will have spent by the end of that year.`
  out.bars = yearly.map((v, a) => `<div title="${a < 22 ? 'Age ' + a : 'After college'}: ${money(v)}" style="height:${Math.max((v / max) * 100, 0.6).toFixed(1)}%"></div>`).join('')
  const columns = COLUMNS.map((names) => {
    const part = byYear({ ...ZERO, ...Object.fromEntries(names.map((n) => [n, k[n]])) })
    return rows(rise ? raise(part, rise) : part)
  })
  let run = 0
  out.yearRows = yearly.map((v, a) => {
    run += v
    return `<tr><th scope="row">${a < 22 ? 'Age ' + a : 'After college'}<small>${stage(a)}</small></th>${columns.map((c) => `<td>${c[a] > 0 ? money(c[a]) : '-'}</td>`).join('')}<td><b>${money(v)}</b></td><td>${money(run)}</td></tr>`
  }).join('') + `<tr class="cc-total"><th scope="row">Total</th>${columns.map((c) => `<td>${money(sum(c))}</td>`).join('')}<td>${money(run)}</td><td></td></tr>`

  const parts = PARTS.map(([name, names]) => [name, pick(k, names)])
  const biggest = parts.reduce((a, b) => (b[1] > a[1] ? b : a))
  out.biggest = `The biggest part of your bill is ${biggest[0].toLowerCase()}, at ${Math.round((biggest[1] / t.today) * 100)}% of the total.`
  out.parts = parts.map(([name, v]) => `<li><span>${name}</span><b>${money(v)}</b><i><i style="width:${((v / biggest[1]) * 100).toFixed(1)}%"></i></i></li>`).join('')

  out.inflation = `If prices rise 6% a year, what costs ₹100 today will cost ₹179 in 10 years and ₹321 in 20. Your bill of ${money(t.today)} at today's prices becomes:`
  out.inflationCards = [0.04, 0.06, 0.08].map((r) => `<div>Prices rise ${Math.round(r * 100)}% a year<b>${money(sum(raise(y, r)))}</b></div>`).join('')
  const starts = [[0, 'Start at birth'], [8, 'Start at age 8'], [12, 'Start at age 12']].map(([age, name]) => {
    const amount = saving(y, rate, age)
    const put = amount * (18 - age) * 12
    return { name, amount, put, gains: t.late - put }
  })
  out.saveCards = starts.map((s) => `<div>${s.name}<b>${monthly(s.amount)}</b>a month</div>`).join('')
  out.mean = `For your choices, college and after will cost <b>${money(t.late)}</b> by the time the bills arrive, with prices rising ${pct}% a year. All of it comes after your child turns 18, within a few years.`
  out.meanBars = starts.map((s) => `<div class="cc-start"><div class="cc-start__top"><b>${s.name}</b><span>save ${monthly(s.amount)} a month</span></div><div class="cc-split" role="img" aria-label="${s.name}: you put in ${money(s.put)}, gains at the assumed rate ${money(s.gains)}"><i style="width:${((s.put / t.late) * 100).toFixed(1)}%"></i></div><div class="cc-start__legs"><span>You put in <b>${money(s.put)}</b></span><span>Gains at the assumed rate <b>${money(s.gains)}</b></span></div></div>`).join('')
  out.wait = `If you wait until your child is 12, you put in ${money(starts[2].put - starts[0].put)} more of your own money for the same bills.`
  return out
}
