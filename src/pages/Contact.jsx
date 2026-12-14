import { useState, useRef, useEffect } from 'react'
import './Contact.css'

import { bg } from '../images'

const hotel = {
  name: 'Valley Harvest Inn',
  address1: '7301 Biscayne Boulevard',
  address2: 'Miami, Florida 33138',
  phone: '305-400-8420',
  fax: '786-502-4567',
  email: 'hello@example.com',
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const same = (a, b) => a && b && a.toDateString() === b.toDateString()
const sod = d => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const fmt = d => d ? d.toLocaleDateString('en-CA') : ''

function Widget({ onChange }) {
  const today = sod(new Date())
  const [inD, setIn] = useState(today)
  const [outD, setOut] = useState(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))
  const [view, setView] = useState({ y: today.getFullYear(), m: today.getMonth() })
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => { onChange && onChange({ in: fmt(inD), out: fmt(outD) }) }, [inD, outD])
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const pick = d => {
    if (outD === null) { if (d > inD) { setOut(d); setOpen(false) } else setIn(d) }
    else { setIn(d); setOut(null) }
  }
  const shift = n => { const d = new Date(view.y, view.m + n, 1); setView({ y: d.getFullYear(), m: d.getMonth() }) }
  const first = new Date(view.y, view.m, 1).getDay()
  const total = new Date(view.y, view.m + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: total }, (_, i) => new Date(view.y, view.m, i + 1))]

  return (
    <div className="ct-bw" ref={ref}>
      {open && (
        <div className="ct-cal">
          <div className="ct-cal-in">
            <div className="ct-cal-head">
              <button type="button" aria-label="Previous month" onClick={() => shift(-1)}>‹</button>
              <span><u>{MONTHS[view.m].toUpperCase()}</u> <u>{view.y}</u></span>
              <button type="button" aria-label="Next month" onClick={() => shift(1)}>›</button>
            </div>
            <div className="ct-cal-grid">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => <b key={d}>{d}</b>)}
              {cells.map((d, i) => d ? (
                <button type="button" key={i} disabled={d < today}
                  className={'ct-day' + (same(d, inD) ? ' ct-sel ct-start' : '') + (same(d, outD) ? ' ct-sel ct-end' : '') + (inD && outD && d > inD && d < outD ? ' ct-mid' : '')}
                  onClick={() => pick(d)}>{d.getDate()}</button>
              ) : <i key={i} />)}
            </div>
          </div>
        </div>
      )}
      <div className="ct-bw-panel">
        <div className="ct-bw-title">Best Rate Guarantee</div>
        <div className="ct-bw-body">
          <div className="ct-dates">
            <button type="button" onClick={() => setOpen(true)}><span>CHECK IN</span><strong>{inD ? inD.getDate() : '--'}</strong><span>{inD ? MONTHS[inD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
            <button type="button" onClick={() => setOpen(true)}><span>CHECK OUT</span><strong>{outD ? outD.getDate() : '--'}</strong><span>{outD ? MONTHS[outD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
          </div>
          <a className="ct-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </div>
    </div>
  )
}

const Star = () => <span className="ct-star"> *</span>

export default function Contact() {
  const [by, setBy] = useState('')
  const [f, setF] = useState({ first: '', last: '', phone: '', email: '', comments: '' })
  const [consent, setConsent] = useState(false)
  const [sent, setSent] = useState(false)
  const set = k => e => setF({ ...f, [k]: e.target.value })
  const tel = hotel.phone.replace(/[^+\d]/g, '')

  const submit = e => {
    e.preventDefault()
    const body = [
      `Contact me by: ${by}`,
      `Name: ${f.first} ${f.last}`.trim(),
      `Telephone: ${f.phone}`,
      `Email: ${f.email}`,
      '',
      'Comments:',
      f.comments,
    ].join('\n')
    window.location.href = `mailto:${hotel.email}?subject=${encodeURIComponent('Enquiry – ' + hotel.name)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(hotel.name + ' ' + hotel.address1 + ' Miami FL 33138')}&output=embed`

  return (
    <div className="ct">
      {/* Hero */}
      <section className="ct-hero" style={{ backgroundImage: bg('facade', 1900) }}>
        <Widget />
        <div className="ct-hero-text">
          <h2>Selected in the MICHELIN Guide 2026</h2>
          <p>Tripadvisor Travelers' Choice · 11 Consecutive Years</p>
          <a className="ct-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </section>

      {/* Intro */}
      <section className="ct-intro">
        <h1>Contact &amp; Location</h1>
        <p>Please don't hesitate to reach out with any questions about your upcoming stay at Valley Harvest Inn. Our friendly staff will respond to you as soon as possible.</p>
        <p>You’ll find us at 7301 Biscayne Boulevard, in the MiMo Historic District of Miami’s Upper East Side, with free self-parking on site. For what’s nearby, see our <a href="#a">MiMo and Upper East Side guide</a>.</p>

        <h2>Find Valley Harvest Inn</h2>
        <h3>Address, phone and how to get here</h3>

        <p>Valley Harvest Inn is at 7301 Biscayne Boulevard, Miami, FL 33138, in the MiMo Historic District on Miami’s Upper East Side, just north of Downtown Miami. Our front desk is staffed around the clock, so you can call us any time at <a href={`tel:${tel}`}>{hotel.phone}</a>.</p>
        <p>Parking is free and on site, with accessible parking available too, so you can pull straight in and check in without a valet line or a garage fee. Check-in begins at 3:00 PM and check-out is at 11:00 AM.</p>
        <p>Typical drive times, with the usual Miami traffic caveat: the <a href="#a">Miami Design District</a> and Midtown are about 10 minutes away, with the design showrooms at <a href="#a">Miami Ironside</a> close by too, <a href="#a">Wynwood</a> about 12, and Downtown Miami and the Brightline station about 15. PortMiami and Miami International Airport are each about 20 minutes, and South Beach is about 25. A rideshare to PortMiami usually runs $15–$25.</p>
      </section>

      {/* Form */}
      <section className="ct-form-sec">
        <h2>Share Your Thoughts with Us</h2>
        <div className="ct-panel">
          {sent ? (
            <div className="ct-sent" role="status">
              <div className="ct-tick">✓</div>
              <h3>Enquiry Prepared</h3>
              <p>Your email app should open with your message. You can also email <a href={`mailto:${hotel.email}`}>{hotel.email}</a> or call <a href={`tel:${tel}`}>{hotel.phone}</a>.</p>
              <button type="button" className="ct-send" onClick={() => setSent(false)}>EDIT</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="ct-by">
                <div className="ct-by-label">Contact me by<Star /></div>
                <div className="ct-radios">
                  <label><input type="radio" name="by" value="Telephone" checked={by === 'Telephone'} onChange={() => setBy('Telephone')} required /> Telephone</label>
                  <label><input type="radio" name="by" value="Email" checked={by === 'Email'} onChange={() => setBy('Email')} required /> Email</label>
                </div>
              </div>

              <div className="ct-grid">
                <label className="ct-f ct-a">First Name<Star /><input required value={f.first} onChange={set('first')} autoComplete="given-name" /></label>
                <label className="ct-f ct-b">Last Name<Star /><input required value={f.last} onChange={set('last')} autoComplete="family-name" /></label>
                <label className="ct-f ct-c">Telephone<Star /><input type="tel" required={by === 'Telephone'} value={f.phone} onChange={set('phone')} autoComplete="tel" /></label>
                <label className="ct-f ct-d">Email<Star /><input type="email" required value={f.email} onChange={set('email')} autoComplete="email" /></label>
                <label className="ct-f ct-e">Comments<Star /><textarea required value={f.comments} onChange={set('comments')} /></label>
              </div>

              <label className="ct-consent">
                <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} required />
                <span>I consent to having this website store my submitted information so they can respond to my inquiry.</span>
              </label>

              <button type="submit" className="ct-send">SEND</button>
            </form>
          )}
        </div>
      </section>

      {/* Address + map */}
      <section className="ct-loc">
        <div className="ct-addr">
          <h2>VALLEY HARVEST INN</h2>
          <div className="ct-row">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#222" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
            <div><div>{hotel.address1}</div><div>{hotel.address2}</div></div>
          </div>
          <div className="ct-row">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#222" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.6 3.6a1 1 0 0 1-.25 1z" /></svg>
            <div><div>Tel: <a href={`tel:${tel}`}>{hotel.phone}</a></div><div>Fax: {hotel.fax}</div></div>
          </div>
          <div className="ct-row">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="#222" strokeWidth="1.6" d="M3 5h18v14H3zM3 6l9 7 9-7" /></svg>
            <div><a href={`mailto:${hotel.email}`}>{hotel.email}</a></div>
          </div>
        </div>
        <div className="ct-map">
          <iframe title={`${hotel.name} map`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </div>
  )
}