import { useState, useRef, useEffect } from 'react'
import './Amenities.css'

import { remote, bg, onImgErr } from '../images'

const know = [
  ['Heated Pool', 'open 7 a.m. to 8 p.m.'],
  ['Free On-Site Parking', 'with accessible spaces'],
  ['No Resort Fee', 'on any stay, ever'],
  ['El Capitan', 'our new restaurant and bar, opening December 2026'],
  ['No Elevator', 'ADA rooms are on the ground floor'],
]

const blocks = [
  ['Heated Outdoor Pool', <>Grab some Miami sunshine on an oversized lounge chair, or take a dip in our 40-foot heated outdoor pool, home to our restored original mermaid and dolphin mosaic. Just keep an eye on the mermaid. She holds court at the bottom of the pool and can be a bit of an aquanista. The pool is open daily from 7 a.m. to 8 p.m., and an ADA-compliant pool lift is available on request.</>],
  ['Free On-Site Parking', <>Planning on driving or renting a car? Parking is a serious consideration in Miami, where hotels commonly charge a good deal per night, and at Valley Harvest Inn self-parking is free and right here on the property.</>],
  ['No Resort Fees. No Nonsense.', <>We’d rather keep things simple: no daily resort fee, no charge for parking, Wi-Fi or pool access. The price you book is the price you pay.</>],
  ['24-Hour Front Desk', <>Whether you’re landing at midnight or heading out before sunrise for an early cruise, there’s always a real person at the front desk to check you in, answer questions or point you toward the coffee.</>],
  ['Free Coffee and Tea, 24 Hours', <>Caffeine lovers, rejoice. Free coffee and tea are available in the lobby 24 hours a day. Morning, noon or somewhere well past your bedtime, help yourself. Need ice for a poolside drink? There’s an ice machine in the corridor, available around the clock.</>],
  ['Free High-Speed Wi-Fi', <>Free high-speed Wi-Fi covers the whole property, from every guest room to the lobby, the courtyard, the pool and the gym. Keep in touch, catch up on work (if you absolutely must), or send a few vacation photos to make everyone back home jealous.</>],
  ['Daily Housekeeping', <>A freshly made bed and a room ready for another day of Miami adventures. Daily housekeeping is included, because nobody comes on vacation to make the bed. You’ll also find two free bottles of water waiting in your room.</>],
  ['Free Fitness Center', <>Keeping up the routine on vacation? Our fitness center has exercise machines and free weights, and it’s free for every guest, so you can fit in a workout before the pool, the beach or a long Miami lunch undoes all your good intentions. It’s open daily from 7 a.m. to 10 p.m.</>],
  ['El Capitan, Our New Restaurant and Bar', <>Our new restaurant and bar, El Capitan, opens here at Valley Harvest Inn in December 2026. We’re putting the finishing touches on the space now, so check back soon for menus and hours, or ask the front desk for the latest when you arrive.</>],
  ['Lobby Workspace, Computer and Printer', <><b>Business Center…ish.</b> Not in the mood to work from your room? Head to our cozy lobby <b>shared workspace</b> by the coffee and tea station. It’s not a traditional business center, but it has what you need, including a guest computer for quick check-ins, boarding pass prints, or even Googling “best Miami mojito spots.” For those “just-in-case” moments, we’ve got a printer and a photocopier, too. Grab a coffee, settle in, and stay connected right in the action.</>],
  ['Meeting and Event Room, 725 Square Feet', <>A boring room? Not a chance. Host your next creative brainstorming session or business presentation in a bright, inspiring, newly renovated <a href="#a">725-square-foot meeting and event room</a>, which seats up to 30 theater-style or 25 in a hollow-rectangle setup, and holds up to 50 standing. This space offers functional versatility for <b>meetings, photoshoots, pop-up shops, and social events.</b> Planning something bigger? See our full <a href="#a">Meetings &amp; Events</a> options.</>],
  ['Stairs and Ground-Floor Rooms', <>Valley Harvest Inn is a two-story historic building with no elevator. Our two Catalina King ADA Accessible rooms are on the ground floor. If you need a ground-floor room, please contact us before booking to confirm availability.</>],
]

const faqs = [
  ['Is parking free at Valley Harvest Inn?', 'Yes. Self-parking is free on site for hotel guests throughout their stay, with accessible spaces available.'],
  ['Does the hotel charge a resort fee?', 'No. There’s no resort fee or amenity fee, so Wi-Fi, parking, the pool, the fitness center and round-the-clock coffee and tea are all included in your rate.'],
  ['Can I use the pool before check-in?', 'Yes. If you arrive early, we’ll store your luggage so you can head straight to the pool while your room is being readied.'],
  ['Is there an elevator?', 'No. Valley Harvest Inn is a two-story historic building without an elevator. Our two Catalina King ADA Accessible rooms are on the ground floor, so please contact us before booking if you need a ground-floor room.'],
  ['Is the front desk open 24 hours?', 'Yes. The front desk is staffed around the clock, so late arrivals and early cruise departures are never a problem.'],
  ['Can I get around without a car?', 'Yes. The southbound Route 3 bus stop on Biscayne Boulevard is about a one-minute walk from the hotel, and the ride downtown takes about 25 to 30 minutes, depending on traffic.'],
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
    <div className="am-bw" ref={ref}>
      {open && (
        <div className="am-cal">
          <div className="am-cal-in">
            <div className="am-cal-head">
              <button aria-label="Previous month" onClick={() => shift(-1)}>‹</button>
              <span><u>{MONTHS[view.m].toUpperCase()}</u> <u>{view.y}</u></span>
              <button aria-label="Next month" onClick={() => shift(1)}>›</button>
            </div>
            <div className="am-cal-grid">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => <b key={d}>{d}</b>)}
              {cells.map((d, i) => d ? (
                <button key={i} disabled={d < today}
                  className={'am-day' + (same(d, inD) ? ' am-sel am-start' : '') + (same(d, outD) ? ' am-sel am-end' : '') + (inD && outD && d > inD && d < outD ? ' am-mid' : '')}
                  onClick={() => pick(d)}>{d.getDate()}</button>
              ) : <i key={i} />)}
            </div>
          </div>
        </div>
      )}
      <div className="am-bw-panel">
        <div className="am-bw-title">Best Rate Guarantee</div>
        <div className="am-bw-body">
          <div className="am-dates">
            <button onClick={() => setOpen(true)}><span>CHECK IN</span><strong>{inD ? inD.getDate() : '--'}</strong><span>{inD ? MONTHS[inD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
            <button onClick={() => setOpen(true)}><span>CHECK OUT</span><strong>{outD ? outD.getDate() : '--'}</strong><span>{outD ? MONTHS[outD.getMonth()].slice(0, 3).toUpperCase() : ''}</span></button>
          </div>
          <a className="am-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </div>
    </div>
  )
}

export default function Amenities() {
  return (
    <div className="am">
      {/* Hero */}
      <section className="am-hero" style={{ backgroundImage: bg('pool2', 1900) }}>
        <Widget />
        <div className="am-hero-text">
          <h2>Free Parking. No Resort Fees.</h2>
          <p>Tripadvisor Travelers’ Choice · 11 Consecutive Years</p>
          <a className="am-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </section>

      {/* Intro */}
      <section className="am-intro">
        <h1>Hotel Amenities at Valley Harvest Inn</h1>
        <p>Free on-site parking, free high-speed Wi-Fi, a heated outdoor pool, a fitness center, daily housekeeping and a 24-hour front desk. At Valley Harvest Inn, the essentials are covered, the coffee’s always on, and resort fees are nowhere to be found.</p>
        <p>We could call it all complimentary, but let’s be honest, free is free, and as words go, it’s the one that makes your wallet happiest. Wondering what’s in the room itself? Our <a href="#a">room amenities</a> page compares all four room types.</p>
        <p>Arriving on a late flight or leaving for an <a href="#a">early cruise</a>? Our front desk is staffed 24 hours a day, so there’s a real person to hand you a key (and point you to the coffee). Planning something a little more social? Our <a href="#a">event room</a> is available for meetings and celebrations.</p>
        <p>Pro Tip: Don’t overpay. <a href="#book">Book direct and save!</a></p>

        <h6>GOOD TO KNOW</h6>
        <div className="am-know">
          {know.map(([t, d]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}
        </div>
      </section>

      {/* Amenity blocks */}
      <section className="am-blocks">
        {blocks.map(([t, d]) => (
          <article key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
          </article>
        ))}
      </section>

      {/* Photo strip */}
      <section className="am-strip">
        <div>
          <img src={remote('gym', 900)} alt="Fitness center" loading="lazy" onError={onImgErr('gym')} />
          <img src={remote('meeting', 900)} alt="Meeting and event room" loading="lazy" onError={onImgErr('meeting')} />
          <img src={remote('pool3', 900)} alt="Poolside lounge chairs" loading="lazy" onError={onImgErr('pool3')} />
        </div>
      </section>

      {/* FAQ */}
      <section className="am-faq">
        <h2>Amenities FAQ</h2>
        {faqs.map(([q, a]) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}
      </section>

      {/* Closing */}
      <section className="am-close">
        <p>Everything above comes with your room, so the rate you book is the rate you pay.</p>
        <a className="am-btn" href="#book">Check Rates and Book Direct</a>
        <p className="am-compare">Compare what’s in each room on our <a href="#a">room amenities</a> page, browse <a href="#a">all 42 rooms</a>, or see what’s around the corner in our <a href="#a">MiMo neighborhood guide</a>.</p>

        <h2>Small Hotel. Long Streak.</h2>
        <p>Selected in the MICHELIN Guide 2026 and honored with the Tripadvisor Travelers' Choice Award 11 years in a row, and counting.</p>
        <div className="am-badges">
          <div className="am-badge am-mich"><small>HOTEL SELECTION</small><b>MICHELIN GUIDE</b><span>2026</span></div>
          <div className="am-badge am-ta"><small>Tripadvisor</small><span>Travelers’ Choice Awards</span><em>2015 ◈ 2026</em></div>
        </div>
        <p className="am-reg">Proudly listed on the National Register of Historic Places.</p>
      </section>
    </div>
  )
}