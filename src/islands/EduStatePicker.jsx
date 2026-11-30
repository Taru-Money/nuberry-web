import { useRef, useState } from 'react'
import data from '../data/eduInflation.json'

/* Education inflation study: one state at a time, in plain words. Every figure
   comes from src/data/eduInflation.json (built by scripts/research/education-inflation).
   Nothing is projected: these are what the official price data recorded. */

const C = Object.fromEntries(data.cols.map((c, i) => [c, i]))
const ROWS = data.rows.map((r) => Object.fromEntries(data.cols.map((c) => [c, r[C[c]]])))
const STATES = [...ROWS].sort((a, b) => (a.state === 'All India' ? -1 : b.state === 'All India' ? 1 : a.state.localeCompare(b.state)))
const S = data.summary
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const latestLabel = `${MONTHS[+S.latest_month.slice(5) - 1]} ${S.latest_month.slice(0, 4)}`

const pct = (v) => `${v.toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`
const lakh = (n) => `₹${(n / 100000).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lakh`

export default function EduStatePicker() {
  const [state, setState] = useState('Maharashtra')
  const used = useRef(false)
  const r = ROWS.find((x) => x.state === state)
  const where = state === 'All India' ? 'across India' : `in ${state}`

  return (
    <div className="edux">
      <label className="edux__label" htmlFor="edux-state">Choose your state</label>
      <select
        id="edux-state"
        className="nb-input edux__select"
        value={state}
        onChange={(e) => {
          if (!used.current) { used.current = true; window.nbTrack?.('calculator_used', { calculator: 'edu-inflation' }) }
          setState(e.target.value)
        }}
      >
        {STATES.map((x) => <option key={x.state} value={x.state}>{x.state}</option>)}
      </select>

      <div className="edux__result" aria-live="polite">
        <p className="edux__lead">Between 2013 and 2025, education costs {where} went up by about</p>
        <p className="edux__big"><b>{pct(r.edu)}</b> every year</p>
        <ul className="edux__compare">
          <li><span>Something that cost ₹1 lakh in 2013 cost about</span><b>{lakh(r.rs_edu)}</b></li>
          <li><span>Everyday prices {where} went up</span><b>{pct(r.gen)} a year</b></li>
          {r.latest != null && <li><span>In the last 12 months (to {latestLabel})</span><b>{pct(r.latest)}</b></li>}
        </ul>
        <p className="edux__foot">
          In towns and cities: {pct(r.edu_urban)} a year. In villages: {pct(r.edu_rural)} a year. These two rest on smaller samples, so the whole-state figure above is the steadier one.
        </p>
      </div>
    </div>
  )
}
