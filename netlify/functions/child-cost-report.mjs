// POST /api/child-cost-report: makes the cost-of-raising-a-child PDF from the
// parent's choices and emails it through MSG91. Setup: docs/child-cost-report.md.
//
// Only the live site sends email. Every other deploy (previews, local) returns
// the PDF to the page instead, so a preview can never email anyone.
import { createHmac } from 'node:crypto'
import { getStore } from '@netlify/blobs'
import { readState, money, monthly } from '../../src/lib/childCost.js'
import { makePlanPdf } from '../../src/lib/childCostPdf.js'
import { BACKEND_URL, CONTACT_EMAIL } from '../../src/lib/site.js'

const PER_ADDRESS = 3 // plans one email address can be sent in a day
const SOURCE = 'report:child-cost'
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

// Stops the form being used to flood someone's inbox. Stores a keyed hash,
// never the address. If storage is down we still send: the per-IP limit holds.
async function overLimit(email, secret) {
  try {
    const store = getStore('report-limits')
    const key = `${new Date().toISOString().slice(0, 10)}/${createHmac('sha256', secret).update(email).digest('hex')}`
    const count = Number(await store.get(key)) || 0
    if (count >= PER_ADDRESS) return true
    await store.set(key, String(count + 1))
  } catch (err) {
    console.error('report: limit check failed', err.message)
  }
  return false
}

// Saves the lead like every other form. consent_given is true only if they
// ticked the updates box; the rest asked for this PDF and nothing more.
async function saveLead(email, updates) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(`${BACKEND_URL}/api/waitlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: SOURCE, consent_given: updates }),
        signal: AbortSignal.timeout(25000),
      })
      if (res.ok) return
      console.error(`report: saving the lead failed, status ${res.status}`)
    } catch (err) {
      console.error('report: saving the lead failed', err.message)
    }
  }
}

export default async (req, context) => {
  const input = await req.json().catch(() => null)
  const email = typeof input?.email === 'string' ? input.email.trim().toLowerCase() : ''
  const state = readState(input?.state)
  if (email.length > 254 || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(email)) return reply(400, { error: 'Enter a valid email address.' })
  if (!state) return reply(400, { error: 'Something went wrong with your choices. Reload the page and try again.' })
  if (input.website) return reply(200, { ok: true }) // hidden field: only bots fill it in

  const live = context.deploy?.context === 'production'
  const env = process.env
  if (live && !(env.MSG91_AUTHKEY && env.MSG91_TEMPLATE_ID && env.MSG91_DOMAIN && env.MSG91_FROM_EMAIL)) {
    console.error('report: MSG91 settings are missing in Netlify')
    return reply(503, { error: "We can't send plans right now. Please try again later." })
  }
  if (live && await overLimit(email, env.MSG91_AUTHKEY)) return reply(429, { error: "We've already sent a few plans to this address today. Check your spam folder, or try again tomorrow." })

  const { bytes, summary: p } = await makePlanPdf(state)
  const pdf = Buffer.from(bytes).toString('base64')
  if (!live) return reply(200, { ok: true, pdf })

  context.waitUntil(saveLead(email, input.updates === true))
  try {
    const res = await fetch('https://control.msg91.com/api/v5/email/send', {
      method: 'POST',
      headers: { authkey: env.MSG91_AUTHKEY, accept: 'application/json', 'content-type': 'application/json' },
      body: JSON.stringify({
        recipients: [{
          to: [{ email }],
          variables: { CHOICES: p.name, TOTAL: money(p.today), RISING: money(p.rising), RATE: String(p.pct), MONTHLY: monthly(p.starts[0].amount) },
        }],
        from: { name: 'Nuberry', email: env.MSG91_FROM_EMAIL },
        domain: env.MSG91_DOMAIN,
        reply_to: [{ email: CONTACT_EMAIL }],
        attachments: [{ fileName: 'Nuberry cost of raising your child.pdf', file: `data:application/pdf;base64,${pdf}` }],
        template_id: env.MSG91_TEMPLATE_ID,
      }),
      signal: AbortSignal.timeout(15000),
    })
    const data = await res.json().catch(() => ({}))
    // MSG91 can answer 200 and still have refused the email.
    if (!res.ok || data.hasError || data.type === 'error' || data.status !== 'success') {
      console.error(`report: MSG91 refused the email, status ${res.status}`, JSON.stringify(data.errors ?? data.message ?? '').replaceAll(email, '[email]').slice(0, 300))
      return reply(502, { error: "We couldn't send your plan. Please try again in a few minutes." })
    }
  } catch (err) {
    console.error('report: MSG91 request failed', err.message)
    return reply(502, { error: "We couldn't send your plan. Please try again in a few minutes." })
  }
  return reply(200, { ok: true })
}

export const config = {
  path: '/api/child-cost-report',
  method: 'POST',
  rateLimit: { windowLimit: 5, windowSize: 180, aggregateBy: ['ip', 'domain'] },
}
