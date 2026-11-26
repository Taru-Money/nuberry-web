import { useRef, useState } from 'react'
import data from '../data/eduInflation.json'

/* Education inflation study: one state at a time. Every figure comes from
   src/data/eduInflation.json (built by scripts/research/education-inflation).
   Nothing is projected: these are what the official index recorded. */

const C = Object.fromEntries(data.cols.map((c, i) => [c, i]))
const ROWS = data.rows.map((r) => Object.fromEntries(data.cols.map((c) => [c, r[C[c]]])))
const STATES = [...ROWS].sort((a, b) => (a.state === 'All India' ? -1 : b.state === 'All India' ? 1 : a.state.localeCompare(b.state)))
const S = data.summary
const YEARS = S.years
const SECTORS = [['edu', 'Rural and urban'], ['edu_urban', 'Urban'], ['edu_rural', 'Rural']]
// Rupee figures use the exact index ratio (rs_* columns), not the rounded rate.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const latestLabel = `${MONTHS[+S.latest_month.slice(5) - 1]} ${S.latest_month.slice(0, 4)}`

const pct = (v) => `${v.toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
const after = (rate) => 100000 * (1 + rate / 100) ** YEARS

export default function EduStatePicker() {
  const [state, setState] = useState('Maharashtra')
  const [sector, setSector] = useState('edu')
  const used = useRef(false)
  const touch = () => {
    if (used.current) return
    used.current = true
    window.nbTrack?.('calculator_used', { calculator: 'edu-inflation' })
  }
  const r = ROWS.find((x) => x.state === state)
  const rate = r[sector]
  const rank = ROWS.filter((x) => x.state !== 'All India').sort((a, b) => b.edu - a.edu).findIndex((x) => x.state === state) + 1
  const ten = after(10)

  return (
    <div className="edux">
      <div className="ask">
        <span className="ask__n">1</span>
        <div className="ask__body">
          <label className="ask__q" htmlFor="edux-state">Your state</label>
          <select id="edux-state" className="nb-input edux__select" value={state} onChange={(e) => { touch(); setState(e.target.value) }}>
            {STATES.map((x) => <option key={x.state} value={x.state}>{x.state}</option>)}
          </select>
          <span className="ask__q" id="edux-sector">Where you live</span>
          <div className="seg" role="group" aria-labelledby="edux-sector">
            {SECTORS.map(([k, label]) => (
              <button type="button" key={k} aria-pressed={sector === k} onClick={() => { touch(); setSector(k) }}>{label}</button>
            ))}
          </div>
          <p className="sipx__hint">MoSPI publishes 22 states plus All India at this level. Urban and rural figures rest on smaller samples than the combined one, so they swing more.</p>
        </div>
      </div>

      <div className="edux__result" aria-live="polite">
        <span className="sipx__label">{state}{sector !== 'edu' ? `, ${sector === 'edu_urban' ? 'urban' : 'rural'}` : ''}</span>
        <p className="edux__big"><b>{pct(rate)}</b> a year</p>
        <p className="sipx__sub">
          Average rise in the CPI education index from 2013 to 2025. Prices overall in {state} rose {pct(r.gen)} a year
          {rate > r.gen ? ', so education ran ahead of them.' : rate < r.gen ? ', so education ran behind them.' : '.'}
          {state !== 'All India' && (rank === 1 ? ' The fastest of 22 states.' : rank === ROWS.length - 1 ? ' The slowest of 22 states.' : ` It ranks ${rank} of 22 states, fastest first.`)}
        </p>
        <ul className="edux__compare">
          <li><span>Education costs of {inr(100000)} in 2013 had become, by 2025</span><b>{inr(r['rs_' + sector])}</b></li>
          <li><span>At the 10% a year many calculators assume, they would have become</span><b>{inr(ten)}</b></li>
        </ul>
        <p className="sipx__foot">
          {r.latest != null
            ? `Latest year: ${pct(r.latest)} in the 12 months to ${latestLabel}, on MoSPI's new 2024=100 series (rural and urban combined). One year swings more than a 12-year average.`
            : 'The new 2024=100 series has no figure for this choice yet.'}
        </p>
      </div>
    </div>
  )
}
