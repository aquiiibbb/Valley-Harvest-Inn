import { useState, useRef, useEffect } from 'react'
import './Rooms.css'

import { remote, onImgErr } from '../images'

const slides = ['bed1', 'room2', 'bed3', 'bed2']

const rooms = [
  { name: 'Electra Deluxe', img: 'room1', sq: '335', bed: 'King bed', sleeps: '2 adults + 1 child aged 6 or under',
    text: <><b>More room. More comfort. More reasons to stay.</b> Our biggest rooms give you <b>approx. 335 sq. ft.</b>, a <b>king bed</b>, sitting area with <b>sofa bed, mini-fridge and Keurig coffee maker</b>. <b>Sleeps 2 adults + 1 child aged 6 or under.</b></> },
  { name: 'Galaxie King', img: 'room2', sq: '300', bed: 'King bed', sleeps: '2 adults',
    text: <><b>Flying solo or checking in as a couple?</b> Kick off your shoes. You’ve got <b>approx. 300 sq. ft.</b> of mid-century style, a <b>king bed</b> with an Italian-made hypoallergenic mattress, a desk and a rainfall shower. <b>Sleeps 2 adults.</b></> },
  { name: 'Skylark Double', img: 'room3', sq: '315', bed: 'Two full-size beds', sleeps: 'up to 4 guests',
    text: <><b>Traveling with friends or family? Two full-size beds</b> and <b>approx. 315 sq. ft.</b> of mid-century style give everyone a little extra room to spread out, plus Italian-made hypoallergenic mattresses and a rainfall shower. <b>Sleeps up to 4 guests.</b></> },
  { name: 'Catalina King ADA Accessible', img: 'room4', sq: '310', bed: 'King bed', sleeps: '2 adults',
    text: <><b>All the Valley Harvest character. More room to maneuver.</b> Our <b>ground-floor</b> ADA room has <b>approx. 310 sq. ft.</b>, a <b>king bed</b>, a <b>roll-in shower</b>, grab bars, shower chair, visual alarms, lowered shelving and a <b>Keurig</b>. <b>Sleeps 2 adults.</b></> },
]

const I = {
  bed: <path d="M3 18V8h18v10M3 14h18M6 8V5h5v3" />,
  star: <><path d="M12 2l2.2 6.3L21 6l-3.3 5.8L22 15l-6.7.6L12 22l-3.3-6.4L2 15l4.3-3.2L3 6l6.8 2.3z" /><circle cx="12" cy="12" r="1.5" /></>,
  wifi: <><path d="M3 9a14 14 0 0 1 18 0M6 12.5a9.5 9.5 0 0 1 12 0M9 16a5 5 0 0 1 6 0" /><circle cx="12" cy="19" r=".8" /></>,
  laptop: <path d="M5 5h14v10H5zM2 19h20M2 19l1.5-4h17L22 19" />,
  shower: <><path d="M7 21V9a4 4 0 0 1 8 0M10 9h6M11 14v1M14 14v1M11 18v1M14 18v1M17 14v1M17 18v1" /></>,
  cup: <><path d="M5 10h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 11h2a2.5 2.5 0 0 1 0 5h-2M9 3v3M13 3v3" /></>,
}
const Ico = ({ n }) => <svg className="rm-ico" viewBox="0 0 24 24" width="52" height="52" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[n]}</svg>

const amenities = [
  ['bed', 'Sleep & Settle In', ['Italian-made hypoallergenic mattress with luxury linens', 'Plush pillows and a cozy robe', 'Individual climate control and ceiling fans', 'In-room dehumidifier', 'Digital alarm clock radio', 'Luggage rack', 'Daily housekeeping', 'Complimentary crib available on request, subject to availability']],
  ['star', 'Mid-Century Style', ['Original terrazzo floors in most ground-floor rooms', '1950s-inspired custom furniture by designer Stephan Dupoux', 'Large hand-drawn geometric wall mural', 'Accent chair or upholstered bench, depending on room type', 'Sitting area with sofa bed in Electra Deluxe rooms (one child, 6 or under)', 'Full-length mirror', 'Open wardrobe, with lowered shelving and hanging space']],
  ['wifi', 'Stay Connected', ['Free high-speed Wi-Fi throughout the property', '40" Smart TV with cable channels and streaming apps (personal login required)', 'Telephone with free local calls']],
  ['laptop', 'Work Mode', ['Workspace with chair', 'USB charging ports at the work desk', 'In-room laptop safe']],
  ['shower', 'Freshen Up', ['Oversized walk-in shower with hand-held rain showerhead', 'Roll-in shower in Catalina King ADA Accessible rooms', 'Separate enclosed toilet room (except Catalina King ADA Accessible rooms)', 'Eco-friendly bath toiletries', 'Hairdryer', 'Iron and ironing board']],
  ['cup', 'Coffee & Refreshments', ['Two complimentary bottles of water per room daily', 'Free 24-hour coffee and tea in the lobby', 'Keurig and mini-fridge in Electra Deluxe rooms', 'Keurig in Catalina King ADA Accessible rooms', 'Mini-fridge rental available on request for $10 per night, subject to availability']],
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
    <div className="rm-bw" ref={ref}>
      {open && (
        <div className="rm-cal">
          <div className="rm-cal-in">
            <div className="rm-cal-head">
              <button type="button" aria-label="Previous month" onClick={() => shift(-1)}>‹</button>
              <span><u>{MONTHS[view.m].toUpperCase()}</u> <u>{view.y}</u></span>
              <button type="button" aria-label="Next month" onClick={() => shift(1)}>›</button>
            </div>
            <div className="rm-cal-grid">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => <b key={d}>{d}</b>)}
              {cells.map((d, i) => d ? (
                <button type="button" key={i} disabled={d < today}
                  className={'rm-day' + (same(d, inD) ? ' rm-sel rm-start' : '') + (same(d, outD) ? ' rm-sel rm-end' : '') + (inD && outD && d > inD && d < outD ? ' rm-mid' : '')}
                  onClick={() => pick(d)}>{d.getDate()}</button>
              ) : <i key={i} />)}
            </div>
          </div>
        </div>
      )}
      <div className="rm-bw-panel">
        <div className="rm-bw-title">Best Rate Guarantee</div>
        <div className="rm-bw-body">
          <div className="rm-dates">
            <button type="button" onClick={() => setOpen(true)}><span>CHECK IN</span><strong>{inD ? inD.getDate() : '--'}</strong><span>{inD ? MONTHS[inD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
            <button type="button" onClick={() => setOpen(true)}><span>CHECK OUT</span><strong>{outD ? outD.getDate() : '--'}</strong><span>{outD ? MONTHS[outD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
          </div>
          <a className="rm-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </div>
    </div>
  )
}

export default function Rooms() {
  const [s, setS] = useState(0)
  const [open, setOpen] = useState(null)
  const go = d => setS((s + d + slides.length) % slides.length)

  useEffect(() => {
    const t = setInterval(() => setS(v => (v + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="rm">
      {/* Hero slider */}
      <section className="rm-hero">
        {slides.map((n, i) => <img key={n} src={remote(n, 1900)} alt="Hotel room" onError={onImgErr(n)} className={i === s ? 'rm-on' : ''} />)}
        <Widget />
        <div className="rm-hero-text">
          <h2>"Retro Chic" | New York Times</h2>
          <a className="rm-btn" href="#book">Book Direct &amp; Save</a>
        </div>
        <div className="rm-nav">
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)}>‹</button>
          <span>{s + 1} / {slides.length}</span>
          <button type="button" aria-label="Next slide" onClick={() => go(1)}>›</button>
        </div>
      </section>

      {/* Intro */}
      <section className="rm-intro">
        <h1>Mid-Century Rooms Around the Courtyard</h1>
        <h2>Vintage Vibe | Modern Miami Hotel Style</h2>
        <p>Step in from the warm Miami air and the first thing you notice is the color, all turquoise and magenta against crisp white walls, with geometric murals that look as if they were always meant to be there. Each of the 42 rooms at Valley Harvest Inn was designed around the building’s 1953 bones, from original terrazzo floors in most ground-floor rooms to custom mid-century furniture by designer Stephan Dupoux and Italian-made hypoallergenic mattresses that make sleeping in very tempting.</p>
        <p>Nostalgia only goes so far, of course. Every room also comes with the <a href="#amenities">modern comforts</a> you actually use, including free high-speed Wi-Fi, a 40-inch Smart TV, a rainfall shower, individual climate control and a proper workspace for the days the out-of-office has to wait. And yes, hanging the Do Not Disturb sign here is as much a style statement as a request for privacy.</p>
        <p>Step outside and the courtyard, the heated pool and the resident mermaid are a few steps away, which is where most guests end up anyway. Compare the room types below for beds, space and those little extras, then book direct for our best available rate. <a href="#book">Find out why booking direct makes sense.</a></p>
        <p className="rm-incl"><b>Always included with your stay</b><br />Free high-speed Wi-Fi | Free on-site self-parking | Two bottles of water per room daily | 24-hour lobby coffee &amp; tea</p>
      </section>

      {/* Room cards */}
      <section className="rm-cards">
        {rooms.map((r, i) => (
          <article key={r.name} className="rm-card">
            <img src={remote(r.img, 1100)} alt={r.name} loading="lazy" onError={onImgErr(r.img)} />
            <div className="rm-card-body">
              <h3>{r.name}</h3>
              <p>{r.text}</p>
              <button type="button" className="rm-link" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                {open === i ? 'Hide Details −' : 'Explore This Room →'}
              </button>
              {open === i && (
                <ul className="rm-details">
                  <li><b>Size</b> approx. {r.sq} sq. ft.</li>
                  <li><b>Bed</b> {r.bed}</li>
                  <li><b>Sleeps</b> {r.sleeps}</li>
                  <li><b>Included</b> Rainfall shower, Smart TV, free Wi-Fi, free parking</li>
                </ul>
              )}
              <a className="rm-btn" href="#book">Book Now</a>
            </div>
          </article>
        ))}
      </section>

      {/* In-room amenities */}
      <section className="rm-amen" id="amenities">
        <div className="rm-amen-head">
          <h2>In-Room Amenities</h2>
          <h3>Everything You Need, Plus a Few Nice Surprises</h3>
          <p>Every room at Valley Harvest Inn covers the essentials properly, from plush bedding and a hypoallergenic mattress to a cozy robe, a real work station, an oversized rain shower and eco-friendly toiletries. All rooms are non-smoking. Here’s the full list.</p>
        </div>
        <div className="rm-amen-band">
          <div className="rm-amen-grid">
            {amenities.map(([ic, t, list]) => (
              <article key={t}>
                <Ico n={ic} />
                <h4>{t}</h4>
                <ul>{list.map(x => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}