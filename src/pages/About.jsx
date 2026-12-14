import { useState, useRef, useEffect } from 'react'
import './About.css'

import { remote, bg, onImgErr } from '../images'

const hotel = { address: '7301 Biscayne Boulevard, Miami, FL 33138', checkIn: '3 PM', checkOut: '11 AM' }

const stats = [['42', 'mid-century rooms'], ['24/7', 'front desk'], ['Free', 'on-site parking'], ['11 years', 'Travelers’ Choice']]

const values = [
  ['No resort fees', 'Parking, Wi-Fi, the pool, the gym and 24-hour coffee and tea are all included. The price you book is the price you pay.'],
  ['Real people', 'Pull up, park, and check in with an actual person at any hour. No resort map, no lobby maze.'],
  ['Mid-century, done right', 'A fully renovated 1953 landmark with custom 1950s-inspired furniture and bursts of color in every room.'],
  ['Calm, not remote', 'Low-rise and easy to navigate, with Wynwood, the Design District and South Beach all within easy reach.'],
  ['Rested by design', 'Hypoallergenic bedding, rainfall showers, Smart TVs and Italian-made mattresses for a proper night’s sleep.'],
  ['Preserved, not polished away', 'Listed on the National Register of Historic Places, with the original mermaid and dolphin pool mosaic restored.'],
]

const places = [
  ['10 min', 'Midtown and the Miami Design District'],
  ['12 min', 'Wynwood murals, bars and galleries'],
  ['15 min', 'Downtown Miami and Brightline MiamiCentral'],
  ['20 min', 'PortMiami and Miami International Airport'],
  ['25 min', 'South Beach and the Art Deco District'],
]

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const same = (a, b) => a && b && a.toDateString() === b.toDateString()
const sod = d => new Date(d.getFullYear(), d.getMonth(), d.getDate())

function Widget() {
  const today = sod(new Date())
  const [inD, setIn] = useState(today)
  const [outD, setOut] = useState(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))
  const [view, setView] = useState({ y: today.getFullYear(), m: today.getMonth() })
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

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
    <div className="ab-bw" ref={ref}>
      {open && (
        <div className="ab-cal">
          <div className="ab-cal-in">
            <div className="ab-cal-head">
              <button aria-label="Previous month" onClick={() => shift(-1)}>‹</button>
              <span><u>{MONTHS[view.m].toUpperCase()}</u> <u>{view.y}</u></span>
              <button aria-label="Next month" onClick={() => shift(1)}>›</button>
            </div>
            <div className="ab-cal-grid">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => <b key={d}>{d}</b>)}
              {cells.map((d, i) => d ? (
                <button key={i} disabled={d < today}
                  className={'ab-day' + (same(d, inD) ? ' ab-sel ab-start' : '') + (same(d, outD) ? ' ab-sel ab-end' : '') + (inD && outD && d > inD && d < outD ? ' ab-mid' : '')}
                  onClick={() => pick(d)}>{d.getDate()}</button>
              ) : <i key={i} />)}
            </div>
          </div>
        </div>
      )}
      <div className="ab-bw-panel">
        <div className="ab-bw-title">Best Rate Guarantee</div>
        <div className="ab-bw-body">
          <div className="ab-dates">
            <button onClick={() => setOpen(true)}><span>CHECK IN</span><strong>{inD ? inD.getDate() : '--'}</strong><span>{inD ? MONTHS[inD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
            <button onClick={() => setOpen(true)}><span>CHECK OUT</span><strong>{outD ? outD.getDate() : '--'}</strong><span>{outD ? MONTHS[outD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
          </div>
          <a className="ab-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <div className="ab">
      {/* Hero */}
      <section className="ab-hero" style={{ backgroundImage: bg('courtyard', 1900) }}>
        <Widget />
        <div className="ab-hero-text">
          <h2>Free Parking. No Resort Fees.</h2>
          <p>Tripadvisor Travelers’ Choice · 11 Consecutive Years</p>
          <a className="ab-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </section>

      {/* Intro */}
      <section className="ab-intro">
        <h1>About Valley Harvest Inn</h1>
        <h2>A Mid-Century Landmark with a Calm Streak</h2>
        <p>Described by <b><i>The New York Times</i> as “retro-chic”</b> and selected in the <b>MICHELIN Guide 2026</b>, Valley Harvest Inn is a <b>fully renovated 1953 boutique hotel</b> in Miami’s historic MiMo District. We’re also listed on the <b>National Register of Historic Places</b>, which is the government’s very official way of saying, “Yes, this one matters.”</p>
      </section>

      {/* Story */}
      <section className="ab-split">
        <div className="ab-photo"><img src={remote('pool', 1000)} alt="The hotel courtyard and pool" loading="lazy" onError={onImgErr('pool')} /></div>
        <div className="ab-text">
          <h2>A calm place to land, close to the city</h2>
          <p><b>It's Miami, simplified.</b> Our 42 rooms are arranged around a lush courtyard, with a heated pool and an iconic mermaid mosaic at the center. Set on Biscayne Boulevard in Miami’s Upper East Side, it’s low-rise, easy to navigate, and refreshingly human.</p>
          <p>Pull up, park for free, check in with an actual person, and find your room without a resort map or lobby maze. There’s no wondering what’s included and what isn’t.</p>
          <p>The hotel is <b>rumored to have been a Rat Pack hideaway</b> (we’ll never tell!), and every room still walks the line between nostalgic and now: sleek lines, bold splashes of color, and just enough tech to keep your playlist flowing.</p>
          <a className="ab-btn" href="#rooms">See Our Rooms</a>
        </div>
      </section>

      {/* Stats */}
      <section className="ab-stats">
        <div>
          {stats.map(([n, t]) => <div key={t}><b>{n}</b><span>{t}</span></div>)}
        </div>
      </section>

      {/* Values */}
      <section className="ab-values">
        <h2>The Way We Look After Guests</h2>
        <div className="ab-value-grid">
          {values.map(([t, d]) => (
            <article key={t}><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>

      {/* Location */}
      <section className="ab-split ab-rev">
        <div className="ab-text">
          <h2>Stay here. Go everywhere.</h2>
          <p>Quiet at night, close to everything you came to see. Sitting on Biscayne Boulevard, we’re typically 10 to 25 minutes by car from many of Miami’s best-known neighborhoods, beaches, arts districts and the cruise port.</p>
          <ul className="ab-dist">
            {places.map(([t, p]) => <li key={p}><b>{t}</b><span>to {p}</span></li>)}
          </ul>
          <p className="ab-addr"><span aria-hidden="true">📍</span> {hotel.address}</p>
        </div>
        <div className="ab-photo"><img src={remote('lobby', 1000)} alt="Hotel lobby" loading="lazy" onError={onImgErr('lobby')} /></div>
      </section>

      {/* Awards + CTA */}
      <section className="ab-awards">
        <h2>Small Hotel. Long Streak.</h2>
        <p>Selected in the MICHELIN Guide 2026 and honored with the Tripadvisor Travelers' Choice Award 11 years in a row, and counting.</p>
        <div className="ab-badges">
          <div className="ab-badge ab-mich"><small>HOTEL SELECTION</small><b>MICHELIN GUIDE</b><span>2026</span></div>
          <div className="ab-badge ab-ta"><small>Tripadvisor</small><span>Travelers’ Choice Awards</span><em>2015 ◈ 2026</em></div>
        </div>
        <p className="ab-reg">Proudly listed on the National Register of Historic Places.</p>
        <a className="ab-btn" href="#book">Book Direct &amp; Save</a>
      </section>
    </div>
  )
}