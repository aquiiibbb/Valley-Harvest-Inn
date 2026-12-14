import { useState, useRef, useEffect } from 'react'
import './Home.css'
import { remote, bg, onImgErr } from '../images'

const rooms = [
  { name: 'Electra Deluxe', img: 'room1', text: <><b>More room. More comfort. More reasons to stay.</b> Our biggest rooms give you <b>approx. 335 sq. ft.</b>, a <b>king bed</b>, sitting area with <b>sofa bed, mini-fridge and Keurig coffee maker</b>. <b>Sleeps 2 adults + 1 child aged 6 or under.</b></> },
  { name: 'Galaxie King', img: 'room2', text: <><b>Flying solo or checking in as a couple?</b> Kick off your shoes. You’ve got <b>approx. 300 sq. ft.</b> of mid-century style, a <b>king bed</b> with an Italian-made hypoallergenic mattress, a desk and a rainfall shower. <b>Sleeps 2 adults.</b></> },
  { name: 'Skylark Double', img: 'room3', text: <><b>Traveling with friends or family? Two full-size beds</b> and <b>approx. 315 sq. ft.</b> of mid-century style give everyone a little extra room to spread out, plus Italian-made hypoallergenic mattresses and a rainfall shower. <b>Sleeps up to 4 guests.</b></> },
  { name: 'Catalina King ADA Accessible', img: 'room4', text: <><b>All the Valley Harvest character. More room to maneuver.</b> Our <b>ground-floor</b> ADA room has <b>approx. 310 sq. ft.</b>, a <b>king bed</b>, a <b>roll-in shower</b>, grab bars, shower chair, visual alarms, lowered shelving and a <b>Keurig</b>. <b>Sleeps 2 adults.</b></> },
]

const perks = [
  ['🚫', 'No Resort Fees'], ['🅿️', 'Free on-site parking'], ['🏊', 'Heated Outdoor Pool'], ['📶', 'Free high-speed Wi-Fi'],
  ['🧹', 'Daily Housekeeping'], ['🛎️', '24-hour front desk'], ['🏋️', 'Gym / Fitness center'], ['☕', 'Coffee and tea, 24 hours'],
]

const reviews = [
  ['We hit the jackpot in Miami.', 'Right in the historic district sits this impeccably restored hotel that feels like a hidden treasure. The pricing is shockingly fair for what you get. And the pool and outdoor space — pure vintage glamour. Stunning, serene, and the kind of setting that makes you forget the rest of the world. This place isn’t just a stay — it’s an experience.', 'Joe Cioffi / Google'],
  ['Retro charm done right.', 'Spotless room, friendly front desk, and the pool is gorgeous. Free parking made everything easy and we loved the mid-century touches everywhere.', 'Maria S. / Tripadvisor'],
  ['Our new Miami favorite.', 'Quiet at night, close to everything. The staff went out of their way to help us, and the courtyard is such a vibe.', 'Daniel R. / Google'],
  ['Simple, stylish, stress-free.', 'No resort fees, no surprises. Comfortable bed, strong Wi-Fi and a wonderful pool. We will be back.', 'Priya K. / Booking.com'],
  ['A little piece of old Miami.', 'The mermaid mosaic at the bottom of the pool is the best touch. Great location for exploring Wynwood and the Design District.', 'Chris T. / Tripadvisor'],
]

const places = [
  <>10 minutes to Midtown and the <a href="#a">Miami Design District</a>’s fashion, dining, and contemporary art.</>,
  <>12 minutes to <a href="#a">Wynwood</a>’s murals, bars, and indie galleries.</>,
  <>15 minutes to Downtown Miami, Brightline’s MiamiCentral station and venues like Kaseya Center, Bayfront Park, PAMM, Frost Science and the Arsht Center.</>,
  <>20 minutes to <a href="#a">PortMiami</a> and Miami International Airport.</>,
  <>25 minutes to South Beach's beaches, nightlife, and Art Deco Historic District.</>,
]

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MON3 = MONTHS.map(m => m.slice(0, 3).toUpperCase())
const same = (a, b) => a && b && a.toDateString() === b.toDateString()
const startOfDay = d => new Date(d.getFullYear(), d.getMonth(), d.getDate())

function BookingWidget() {
  const today = startOfDay(new Date())
  const [inD, setIn] = useState(today)
  const [outD, setOut] = useState(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))
  const [view, setView] = useState({ y: today.getFullYear(), m: today.getMonth() })
  const [open, setOpen] = useState(false)
  const [occOpen, setOccOpen] = useState(false)
  const [rooms, setRooms] = useState(1)
  const [guests, setGuests] = useState(1)
  const [promo, setPromo] = useState('')
  const ref = useRef(null)

  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) { setOpen(false); setOccOpen(false) } }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  const pick = d => {
    if (outD === null) {
      if (d > inD) { setOut(d); setOpen(false) } else { setIn(d) }
    } else { setIn(d); setOut(null) }
  }

  const shift = n => {
    const d = new Date(view.y, view.m + n, 1)
    setView({ y: d.getFullYear(), m: d.getMonth() })
  }

  const first = new Date(view.y, view.m, 1).getDay()
  const days = new Date(view.y, view.m + 1, 0).getDate()
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => new Date(view.y, view.m, i + 1))]

  const submit = () => { window.location.hash = '#book' }

  return (
    <div className="vg-bw" ref={ref}>
      {open && (
        <div className="vg-cal">
          <div className="vg-cal-in">
            <div className="vg-cal-head">
              <button aria-label="Previous month" onClick={() => shift(-1)}>‹</button>
              <span><u>{MONTHS[view.m].toUpperCase()}</u> <u>{view.y}</u></span>
              <button aria-label="Next month" onClick={() => shift(1)}>›</button>
            </div>
            <div className="vg-cal-grid">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => <b key={d}>{d}</b>)}
              {cells.map((d, i) => {
                if (!d) return <i key={i} />
                const past = d < today
                const isIn = same(d, inD), isOut = same(d, outD)
                const range = inD && outD && d > inD && d < outD
                return (
                  <button key={i} disabled={past}
                    className={'vg-day' + (isIn ? ' vg-sel vg-start' : '') + (isOut ? ' vg-sel vg-end' : '') + (range ? ' vg-mid' : '')}
                    onClick={() => pick(d)}>{d.getDate()}</button>
                )
              })}
            </div>
          </div>
        </div>
      )}
      <div className="vg-bw-panel">
        <div className="vg-bw-title">Best Rate Guarantee</div>
        <div className="vg-bw-body">
          <div className="vg-dates">
            <button className={open ? 'vg-on' : ''} onClick={() => { setOpen(true); setOccOpen(false) }}>
              <span>CHECK IN</span><strong>{inD ? inD.getDate() : '--'}</strong><span>{inD ? MON3[inD.getMonth()] : ''}</span>
            </button>
            <button onClick={() => { setOpen(true); setOccOpen(false) }}>
              <span>CHECK OUT</span><strong>{outD ? outD.getDate() : '--'}</strong><span>{outD ? MON3[outD.getMonth()] : ''}</span>
            </button>
          </div>
          <label className="vg-bw-label">Occupancy</label>
          <button className="vg-field" onClick={() => { setOccOpen(!occOpen); setOpen(false) }}>
            <span className="vg-person">👤</span> {rooms} Room{rooms > 1 ? 's' : ''}, {guests} Guest{guests > 1 ? 's' : ''}
          </button>
          {occOpen && (
            <div className="vg-occ">
              <div><span>Rooms</span><button onClick={() => setRooms(Math.max(1, rooms - 1))}>−</button><b>{rooms}</b><button onClick={() => setRooms(Math.min(5, rooms + 1))}>+</button></div>
              <div><span>Guests</span><button onClick={() => setGuests(Math.max(1, guests - 1))}>−</button><b>{guests}</b><button onClick={() => setGuests(Math.min(12, guests + 1))}>+</button></div>
            </div>
          )}
          {(open || occOpen) && (
            <input className="vg-field vg-promo" placeholder="Promo Code" value={promo} onChange={e => setPromo(e.target.value)} />
          )}
          <button className="vg-btn" onClick={submit}>Book Direct &amp; Save</button>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [r, setR] = useState(0)
  const go = d => setR((r + d + reviews.length) % reviews.length)
  const [more, setMore] = useState(false)

  return (
    <div className="vag">
      {/* Hero */}
      <section className="vg-hero" style={{ backgroundImage: bg('hero', 1900) }}>
        <BookingWidget />
        <div className="vg-hero-text">
          <h2>Free Parking. No Resort Fees.</h2>
          <p>Tripadvisor Travelers’ Choice · 11 Consecutive Years</p>
          <a className="vg-btn" href="#book">Book Direct &amp; Save</a>
        </div>
      </section>

      {/* Intro */}
      <section className="vg-intro">
        <h1>Valley Harvest Inn</h1>
        <h2>A Mid-Century Modern Boutique Hotel in Miami's MiMo District</h2>
        <p>Described by <b><i>The New York Times</i> as “retro-chic”</b> and selected in the <b>MICHELIN Guide 2026</b>, Valley Harvest Inn is a <b>fully renovated 1953 boutique hotel</b> in Miami’s <a href="#a">historic MiMo District</a>. We’re also listed on the <b>National Register of Historic Places</b>, which is the government’s very official way of saying, “Yes, this one matters.”</p>
        <p>We’re talking <a href="#a">42 Mid-Century Modern rooms</a> arranged around a lush courtyard, with our <b>heated pool and iconic mermaid mosaic</b> at the center. Set on <b>Biscayne Boulevard</b> in Miami’s Upper East Side, it’s low-rise, easy to navigate, and refreshingly human: pull up, <b>park for free</b>, check in with an actual person, and find your room without a resort map or lobby maze. In short, there's no wondering what's included and what isn't.</p>
        <p><b>It's Miami, simplified.</b></p>
        <p>The hotel is <b>rumored to have been a Rat Pack hideaway</b> (we'll never tell!), and every room comes with hypoallergenic bedding, Smart TVs, custom-designed furnishings, rainfall showers and vintage-inspired touches that walk the line between nostalgic and now. Think sleek lines, bold splashes of color, and just enough tech to keep your playlist flowing and your out-of-office background believable.</p>
        <p>Select room types include extras like mini-fridges, coffee makers, and sofa beds. <a href="#a">ADA-accessible options</a> are also available.</p>
        <p>But don't get too cozy. Just outside your door, palm trees sway, loungers flirt with the sun, and our mermaid steals the scene, effortlessly posed at the bottom of the pool.</p>
      </section>

      {/* Rooms */}
      <section className="vg-rooms">
        <h2 className="vg-h-teal">Guest Rooms at Valley Harvest Inn</h2>
        <div className="vg-room-grid">
          {rooms.map(rm => (
            <article key={rm.name} className="vg-room">
              <img src={remote(rm.img, 800)} alt={rm.name} loading="lazy" onError={onImgErr(rm.img)} />
              <h3>{rm.name}</h3>
              <p>{rm.text}</p>
              <a className="vg-red-link" href="#a">Explore This Room →</a>
              <a className="vg-btn" href="#book">Book Now</a>
            </article>
          ))}
        </div>
      </section>

      {/* Good to know */}
      <section className="vg-know-wrap">
        <div className="vg-know">
          <h3>Good to Know.</h3>
          <div className="vg-know-row">
            <div><small>CHECK-IN</small><span>3 PM</span></div>
            <div><small>CHECK-OUT</small><span>11 AM</span></div>
            <div><small>PARKING</small><span>Free on-site</span></div>
            <div><small>FRONT DESK</small><span>24 hours</span></div>
          </div>
          <button className="vg-more" onClick={() => setMore(!more)} aria-expanded={more}>A few more things worth knowing <span>{more ? '−' : '+'}</span></button>
          {more && <ul className="vg-more-list"><li>Pets: please contact the front desk for our pet policy.</li><li>Valid photo ID and a credit card are required at check-in.</li><li>Early check-in and late check-out are subject to availability.</li></ul>}
        </div>

        <div className="vg-video">
          <div className="vg-video-text">
            <h2 className="vg-h-teal">Experience Valley Harvest Inn</h2>
            <h3 className="vg-h-teal vg-light">A 30-second look inside a Miami mid-century landmark</h3>
          </div>
          <div className="vg-video-box" style={{ backgroundImage: bg('pool2', 1200) }}>
            <button className="vg-play" aria-label="Play video"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M7 4v16l14-8z" fill="#fff" /></svg></button>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="vg-loc">
        <h2 className="vg-h-teal">Stay here. Go everywhere.</h2>
        <p>Sitting on Biscayne Boulevard, Valley Harvest Inn is typically 10 to 25 minutes by car from many of Miami’s best-known neighborhoods, beaches, arts districts, and the cruise port, though of course Miami traffic sometimes has a mind of its own. Closer to home, our <a href="#a">MiMo and Upper East Side guide</a> covers neighborhood shops, local favorites, and ways to get out onto Biscayne Bay.</p>
        <ul>{places.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <p><b>We're near it all,</b> but never in the middle of the noise. Of course, the real challenge is convincing yourself to leave the heated pool.</p>

        <h2 className="vg-h-teal vg-center vg-big">Close Enough. Calm Enough.</h2>
        <p className="vg-center">Let’s be honest, planning a Miami stay usually means picking your chaos. Not here. Around here, we prefer a better balance. With Wynwood, the Design District, Miami Beach, and PortMiami all within easy reach, Valley Harvest Inn doesn’t ask you to sleep in the middle of the madness. It asks you to come back to something calmer. In the historic MiMo District, it’s all mid-century lines, laid-back energy, free parking, no resort fees, and none of the usual extra nonsense.</p>
        <div className="vg-center"><a className="vg-btn" href="#rooms">Pick Your Room</a></div>
      </section>

      {/* Perks */}
      <section className="vg-perks-sec">
        <h2 className="vg-h-teal">All the Perks. None of the Nonsense.</h2>
        <p>At Valley Harvest Inn, the useful stuff comes with the room: free on-site parking, high-speed Wi-Fi, 24-hour coffee and tea in the lobby, daily housekeeping, free in-room bottled water, a compact gym, and access to our heated outdoor pool, all without a resort fee. Our restaurant is currently under renovation and the pool bar isn’t open for now, but there are plenty of places to eat within a 15-minute walk, all rounded up in our <a href="#a">MiMo restaurant guide</a>.</p>
        <div className="vg-perks">
          {perks.map(([i, t]) => <div key={t}><span className="vg-pi">{i}</span><span>{t}</span></div>)}
        </div>
        <div className="vg-center"><a className="vg-btn" href="#amenities">Explore All Amenities</a></div>
        <h2 className="vg-h-teal vg-center">Why Book Direct?</h2>
        <p className="vg-center">Book direct for <b>our best available rate</b>, without the booking-site runaround. Just you, the hotel, and a front desk that can actually help.</p>
        <p className="vg-center">Very simple. Very Valley Harvest.</p>
      </section>

      {/* Gallery */}
      <section className="vg-gal">
        <div className="vg-gal-grid">
          <img src={remote('courtyard', 700)} alt="Hotel photo" loading="lazy" onError={onImgErr('courtyard')} />
          <div className="vg-gal-mid"><b>Selected in the</b><span>MICHELIN Guide 2026</span></div>
          <img src={remote('lobby', 700)} alt="Hotel photo" loading="lazy" onError={onImgErr('lobby')} />
          <img src={remote('pool', 700)} alt="Hotel photo" loading="lazy" onError={onImgErr('pool')} />
          <img src={remote('exterior2', 700)} alt="Hotel photo" loading="lazy" onError={onImgErr('exterior2')} />
          <img src={remote('pool3', 700)} alt="Hotel photo" loading="lazy" onError={onImgErr('pool3')} />
        </div>
      </section>

      {/* Awards */}
      <section className="vg-awards">
        <h2 className="vg-h-teal vg-center">Small Hotel. Long Streak.</h2>
        <p className="vg-center">Selected in the MICHELIN Guide 2026 and honored with the Tripadvisor Travelers' Choice Award 11 years in a row, and counting.</p>
        <div className="vg-badges">
          <div className="vg-badge vg-mich"><small>HOTEL SELECTION</small><b>MICHELIN GUIDE</b><span>2026</span></div>
          <div className="vg-badge vg-ta"><small>Tripadvisor</small><span>Travelers’ Choice Awards</span><em>2015 ◈ 2026</em></div>
        </div>
        <h2 className="vg-h-teal vg-center">But Don't Take Our Word for It</h2>
        <p className="vg-center">We could talk about the pool, the service, the walkable food spots, free parking, and the lack of resort fees. We could also mention that this little MiMo landmark does a lot with 42 rooms. But honestly, for us, it’s more fun hearing it from people who actually stayed here.</p>
      </section>

      {/* Reviews */}
      <section className="vg-rev">
        <button className="vg-arrow vg-l" aria-label="Previous review" onClick={() => go(-1)}>‹</button>
        <div className="vg-rev-in" aria-live="polite">
          <div className="vg-quote">“</div>
          <h3>"{reviews[r][0]}"</h3>
          <p>{reviews[r][1]}</p>
          <em>{reviews[r][2]}</em>
          <div className="vg-count">{r + 1} / {reviews.length}</div>
          <div className="vg-rev-nav">
            <button aria-label="Previous review" onClick={() => go(-1)}>‹</button>
            <button aria-label="Next review" onClick={() => go(1)}>›</button>
          </div>
        </div>
        <button className="vg-arrow vg-rt" aria-label="Next review" onClick={() => go(1)}>›</button>
      </section>
    </div>
  )
}