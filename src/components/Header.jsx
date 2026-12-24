import { useEffect, useState } from 'react'
import { hotel, nav } from '../data'
import { Icon } from '../ui'
import logo from '../assets/logo.png'
import './Header.css'

export default function Header({ page }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => setOpen(false), [page])
  useEffect(() => {
    const on = () => setScrolled(scrollY > 8)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    const esc = e => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { document.body.classList.remove('no-scroll'); removeEventListener('keydown', esc) }
  }, [open])

  return (
    <>
    <header className={'site-header' + (scrolled ? ' scrolled' : '') + (open ? ' menu-open' : '')}>
      <div className="topbar">
        <div className="wrap">
          <span>Book direct and save on longer stays</span>
          <a href={`tel:${hotel.phone.replace(/\s/g, '')}`}><Icon name="phone" size={14} /> {hotel.phone}</a>
        </div>
      </div>
      <div className="wrap mainbar">
        <a href="#/" className="brand" aria-label={`${hotel.name} – home`}>
          <img src={logo} alt={hotel.name} width="900" height="542" />
        </a>
        <a className="m-phone" href={`tel:${hotel.phone.replace(/\s/g, '')}`} aria-label={`Call ${hotel.phone}`}><Icon name="phone" size={24} /></a>
        <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
        <nav id="main-nav" className="nav" aria-label="Main">
          {nav.map(([label, slug]) => (
            <a key={slug} href={`#/${slug}`} className={page === slug ? 'active' : ''} aria-current={page === slug ? 'page' : undefined}>{label}</a>
          ))}
          <a className="btn btn-light nav-cta" href="#/contact">Book now</a>
        </nav>
      </div>
    </header>
    <a className="m-book" href="#/contact">Book now</a>
    </>
  )
}
