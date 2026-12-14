import { useState, useRef, useEffect } from 'react'
import './Gallery.css'

import { remote, bg, onImgErr } from '../images'

const outdoor = [
  ['pool', 'Pool terrace'],
  ['pool2', 'Heated pool and courtyard'],
  ['pool3', 'Pool loungers'],
  ['courtyard', 'Green courtyard'],
  ['resort', 'Hotel exterior'],
  ['exterior2', 'Hotel front'],
].map(([n, c]) => [n, c])

const rooms = [
  ['room1', 'Deluxe room'],
  ['room2', 'King room'],
  ['room3', 'Twin room'],
  ['room4', 'Accessible room'],
  ['bed1', 'Bright bedroom'],
  ['bed2', 'Space to unpack'],
].map(([n, c]) => [n, c])

const all = [...outdoor, ...rooms]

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
    <div className="gl-bw" ref={ref}>
      {open && (
        <div className="gl-cal">
          <div className="gl-cal-in">
            <div className="gl-cal-head">
              <button aria-label="Previous month" onClick={() => shift(-1)}>‹</button>
              <span><u>{MONTHS[view.m].toUpperCase()}</u> <u>{view.y}</u></span>
              <button aria-label="Next month" onClick={() => shift(1)}>›</button>
            </div>
            <div className="gl-cal-grid">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => <b key={d}>{d}</b>)}
              {cells.map((d, i) => d ? (
                <button key={i} disabled={d < today}
                  className={'gl-day' + (same(d, inD) ? ' gl-sel gl-start' : '') + (same(d, outD) ? ' gl-sel gl-end' : '') + (inD && outD && d > inD && d < outD ? ' gl-mid' : '')}
                  onClick={() => pick(d)}>{d.getDate()}</button>
              ) : <i key={i} />)}
            </div>
          </div>
        </div>
      )}
      <div className="gl-bw-panel">
        <div className="gl-bw-title">Best Rate Guarantee</div>
        <div className="gl-bw-body">
          <div className="gl-dates">
            <button onClick={() => setOpen(true)}><span>CHECK IN</span><strong>{inD ? inD.getDate() : '--'}</strong><span>{inD ? MONTHS[inD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
            <button onClick={() => setOpen(true)}><span>CHECK OUT</span><strong>{outD ? outD.getDate() : '--'}</strong><span>{outD ? MONTHS[outD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
          </div>
          <a className="gl-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </div>
    </div>
  )
}

export default function Gallery() {
  const [lb, setLb] = useState(null)
  const step = d => setLb(v => (v + d + all.length) % all.length)

  useEffect(() => {
    if (lb === null) return
    const key = e => {
      if (e.key === 'Escape') setLb(null)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', key)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', key) }
  }, [lb === null])

  const grid = (items, offset) => (
    <div className="gl-grid">
      {items.map(([src, cap], i) => (
        <button key={src + i} className="gl-item" aria-label={`Open photo: ${cap}`} onClick={() => setLb(offset + i)}>
          <img src={remote(src, 900)} alt={cap} loading="lazy" onError={onImgErr(src)} />
        </button>
      ))}
    </div>
  )

  return (
    <div className="gl">
      {/* Hero */}
      <section className="gl-hero" style={{ backgroundImage: bg('pool', 1900) }}>
        <Widget />
        <div className="gl-hero-text">
          <h2>Selected in the MICHELIN Guide 2026</h2>
          <p>Tripadvisor Travelers' Choice · 11 Consecutive Years</p>
          <a className="gl-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </section>

      {/* Intro */}
      <section className="gl-intro">
        <h1>Photo Gallery</h1>
        <h2>Check Out Valley Harvest Inn Before You Check In</h2>
        <p>Like to take a sneak peek before you take the plunge and book? We totally get it. Let our photo and video gallery be your virtual tour of Valley Harvest Inn, starting where most guests end up anyway, beside the heated pool and its restored mermaid mosaic.</p>
        <p>Next, wander through our retro-delicious rooms, where mid-century design meets modern comfort, with custom 1950s-inspired furniture and bursts of color around every corner.</p>
        <p>And don't overlook our gym. Petite it may be, but it's perfectly equipped to keep your cardio and weight routines on point.</p>
        <p>Ready to turn that look-see into a book-see? We thought so. Book direct to keep it simple, with no resort fees and our best rate.</p>
      </section>

      {/* Photos */}
      <section className="gl-photos">
        {grid(outdoor, 0)}
        {grid(rooms, outdoor.length)}
      </section>

      {/* Awards */}
      <section className="gl-awards">
        <h2>Small Hotel. Long Streak.</h2>
        <p>Selected in the MICHELIN Guide 2026 and honored with the Tripadvisor Travelers' Choice Award 11 years in a row, and counting.</p>
        <div className="gl-badges">
          <div className="gl-badge gl-mich"><small>HOTEL SELECTION</small><b>MICHELIN GUIDE</b><span>2026</span></div>
          <div className="gl-badge gl-ta"><small>Tripadvisor</small><span>Travelers’ Choice Awards</span><em>2015 ◈ 2026</em></div>
        </div>
        <p className="gl-reg">Proudly listed on the National Register of Historic Places.</p>
      </section>

      {/* Lightbox */}
      {lb !== null && (
        <div className="gl-lb" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setLb(null)}>
          <button className="gl-lb-btn gl-lb-close" aria-label="Close" onClick={() => setLb(null)}>✕</button>
          <button className="gl-lb-btn gl-lb-prev" aria-label="Previous photo" onClick={e => { e.stopPropagation(); step(-1) }}>‹</button>
          <figure onClick={e => e.stopPropagation()}>
            <img src={remote(all[lb][0], 1600)} alt={all[lb][1]} onError={onImgErr(all[lb][0])} />
            <figcaption>{all[lb][1]} <span>{lb + 1} / {all.length}</span></figcaption>
          </figure>
          <button className="gl-lb-btn gl-lb-next" aria-label="Next photo" onClick={e => { e.stopPropagation(); step(1) }}>›</button>
        </div>
      )}
    </div>
  )
}