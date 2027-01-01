// Everything in the emailed PDF, as plain data. Kept apart from childCost.js so
// the page doesn't download it. `year` is the calendar year the child is `age`.
import {
  CITIES, COLUMNS, KEYS, MAIN, NAMES, PARTS, RETURN, RISES,
  byYear, label, left, pick, raise, rows, saving, span, stage, sum, totals, who,
} from './childCost.js'

// The years ahead, in stretches a parent thinks in. 23 is the degree after college.
const PHASES = [
  [0, 2, 'Baby years'], [3, 5, 'Nursery and KG'], [6, 10, 'Class I to V'], [11, 15, 'Class VI to X'],
  [16, 17, 'Class XI and XII'], [18, 21, 'College'], [22, 23, 'After college'],
]
const has = (picks, key) => !['none', 'family'].includes(picks[key])
const note = (from, picks, age) => {
  const list = (items) => items.filter(Boolean).join(', ')
  if (from === 0) return list([has(picks, 'care') ? label('care', picks.care) : 'Family looks after the baby', 'vaccines', 'baby things'])
  if (from === 3) return list([age > 3 ? 'School fees' : 'School fees start', has(picks, 'hobby') && (age > 3 ? 'hobby classes' : 'hobby classes from 4')])
  if (from === 6) return list([has(picks, 'tuition') ? (age > 6 ? 'School fees, tuition' : 'Tuition starts') : 'School fees', has(picks, 'hobby') && 'hobby classes'])
  if (from === 11) return list([age > 11 ? 'School fees' : 'School fees step up', has(picks, 'tuition') && (age > 11 ? 'tuition' : 'tuition costs more')])
  if (from === 16) return has(picks, 'coach') ? `${label('coach', picks.coach)}, with the highest school fees` : 'The highest school fees'
  if (from === 18) return label('college', picks.college) + (picks.college.startsWith('mbbs') ? '. It takes about five and a half years; we count the cost over the first four' : '')
  return has(picks, 'after') ? label('after', picks.after) : 'Nothing planned after college'
}

function map({ age, picks }, t, year) {
  const at = (a) => year + a - age
  const phases = PHASES.filter(([, to]) => to >= age).map(([from, to, name]) => {
    const start = Math.max(from, age)
    const cost = sum(t.raised.slice(start, to + 1))
    const last = from === 22
    const years = last ? `${at(23)} or later` : at(start) === at(to) ? String(at(to)) : `${at(start)} to ${at(to)}`
    return { name, years, now: start === age, note: note(from, picks, age), cost, perYear: last || start === to ? null : cost / (to - start + 1) }
  })
  let jump = null
  for (let a = age + 1; a <= 21; a++) {
    const by = t.raised[a] - t.raised[a - 1]
    if (by > 0 && (!jump || by > jump.by)) jump = { by, age: a, year: at(a), before: t.raised[a - 1], after: t.raised[a] }
  }
  // Only loose change is left after college when no degree is planned.
  return { phases: phases.filter((x) => x.cost > 1000), jump }
}

// This year's costs at today's prices, and the next things that start.
const STARTS = [[3, 'school', 'Nursery starts'], [4, 'hobby', 'Hobby classes start'], [6, 'tuition', 'Class I and tuition start'], [6, null, 'Class I starts'], [11, null, 'Class VI starts'], [14, null, 'Class IX starts'], [16, 'coach', 'Class XI and coaching start'], [16, null, 'Class XI starts'], [18, 'college', 'College starts']]
function nextYear({ age, city, picks }, t, year) {
  const items = KEYS.map((key) => [NAMES[key], byYear(city, picks, [key], age)[age]]).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1])
  const seen = new Set()
  const coming = STARTS.filter(([a, key]) => {
    if (a <= age || seen.has(a) || (key && !has(picks, key))) return false
    seen.add(a)
    return true
  }).slice(0, 3).map(([a, , text]) => ({ year: year + a - age, age: a, text, cost: t.raised[a] }))
  return { items, total: t.y[age], coming }
}

// The same child with one choice moved a step up or down. Doctors and everyone
// else have separate ladders, so nobody is told to swap an MBA for an MD.
const LADDERS = {
  school: [['gov', 'low', 'reg', 'upp', 'brand', 'intl']],
  college: [['aided', 'iit', 'state', 'top', 'usba'], ['mbbsg', 'mbbsp', 'mbbsd']],
  after: [['none', 'mtech', 'mbal', 'mbat', 'usms', 'usmba'], ['none', 'mdg', 'mdp', 'mdd']],
}
function swaps({ age, city, rise, picks }, t) {
  const change = (key, option) => {
    const s = totals(city, { ...picks, [key]: option }, rise, age)
    return { key, name: NAMES[key], to: label(key, option), by: s.today - t.today, save: MAIN.includes(key) && key !== 'school' ? s.saveNow : null }
  }
  const out = []
  for (const key of MAIN) {
    if (key === 'school' && age > 15) continue // too late to change schools
    const doctor = picks.college.startsWith('mbbs')
    const ladder = key === 'after' ? LADDERS.after.find((l) => l.includes(picks.after) && (picks.after !== 'none' || l.includes('mdg') === doctor)) : LADDERS[key].find((l) => l.includes(picks[key]))
    const i = ladder.indexOf(picks[key])
    for (const option of [key === 'school' && ladder[i + 2], ladder[i + 1], ladder[i - 1]]) if (option) out.push(change(key, option))
  }
  for (const key of ['coach', 'hobby', 'tuition']) if (age < 17 && left(key, age) > 0 && has(picks, key)) out.push(change(key, 'none'))
  return out.sort((a, b) => b.by - a.by)
}

// How much ₹1 lakh already set aside takes off the monthly saving.
function lumpSum(age) {
  const m = Math.pow(1 + RETURN, 1 / 12) - 1
  const months = (18 - age) * 12
  return (1e5 * Math.pow(1 + m, months) * m) / (Math.pow(1 + m, months) - 1)
}

// The detailed plan in the emailed PDF: the same figures as the page, plus the
// year-by-year costs and the monthly saving, as plain data.
export function plan({ age, city, rise, picks }, year) {
  const t = totals(city, picks, rise, age)
  const columns = COLUMNS.map((names) => rows(byYear(city, picks, names, age), age))
  const now = rows(t.y, age)
  const later = rows(t.raised, age)
  const startAges = [age, ...[8, 12, 15].filter((a) => a > age).slice(0, 2)]
  return {
    age,
    city,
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
    ...map({ age, city, rise, picks }, t, year),
    next: nextYear({ age, city, rise, picks }, t, year),
    swaps: swaps({ age, city, rise, picks }, t),
    cities: CITIES.map((c) => [c, totals(c, picks, rise, age).today]).sort((a, b) => b[1] - a[1]),
    perLakh: lumpSum(age),
  }
}
