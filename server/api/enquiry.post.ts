/* Enquiry form sending via Resend.
   From: Maresol Website <website@forms.maresol.eu> (domain verified in Resend) · To: contact@maresol.eu
   Reply-To: the visitor's email (when a phone number was given, there is no Reply-To and the number is in the body).
   The key lives only in the RESEND_API_KEY environment variable (Vercel / local .env), never in code or the browser.
   Validation mirrors the form; a filled hidden honeypot field “company” = a silent “success”. */
const FROM = 'Maresol Website <website@forms.maresol.eu>'
const TO = 'contact@maresol.eu'
const SUBJECT = 'New enquiry from Maresol / Memoshome'
const INTENTS = ['A holiday home for personal use', 'A home with rental income potential', 'An investment property', 'A permanent home in Alanya', 'Just exploring the possibilities']

const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
const isPhone = (s: string) => s.replace(/\D/g, '').length >= 7
const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event).catch(() => null)
  if (!body || typeof body !== 'object') throw createError({ statusCode: 400, statusMessage: 'Invalid request' })

  if (clip(body.company, 200)) return { ok: true }   /* a bot filled the hidden field */

  const name = clip(body.name, 200)
  const contact = clip(body.contact, 200)
  const message = clip(body.message, 5000)
  const intent = INTENTS.includes(clip(body.intent, 200)) ? clip(body.intent, 200) : ''
  if (!name || !(isEmail(contact) || isPhone(contact))) throw createError({ statusCode: 422, statusMessage: 'Missing name or contact' })

  const key = process.env.RESEND_API_KEY
  if (!key) throw createError({ statusCode: 500, statusMessage: 'Email is not configured' })

  const rows: [string, string][] = [['Name', name], [isEmail(contact) ? 'Email' : 'Phone', contact], ['Looking for', intent || '—'], ['Message', message || '—']]
  if (body.lang === 'no') rows.push(['Page language', 'Norwegian'])
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n\n') + '\n\n—\nSent from the enquiry form on the Maresol / Memoshome website.'
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#15292B">${rows
    .map(([k, v]) => `<p style="margin:0 0 14px"><strong>${k}</strong><br>${esc(v).replace(/\n/g, '<br>')}</p>`)
    .join('')}<p style="margin:24px 0 0;color:#56635F;font-size:13px">Sent from the enquiry form on the Maresol / Memoshome website.</p></div>`

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [TO], subject: SUBJECT, text, html, ...(isEmail(contact) ? { reply_to: contact } : {}) }),
  })
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''))
    throw createError({ statusCode: 502, statusMessage: 'Sending failed' })
  }
  return { ok: true }
})
