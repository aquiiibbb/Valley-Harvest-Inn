import { useState } from 'react'
import { hotel } from '../data'
import { Icon } from '../ui'
import './Footer.css'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [cookieOpen, setCookieOpen] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  const socialItems =
    hotel?.social && hotel.social.length
      ? hotel.social
      : [
          ['Facebook', '#'],
          ['Instagram', '#'],
          ['Pinterest', '#'],
        ]

  const renderSocialIcon = (name) => {
    const key = String(name).toLowerCase()
    if (key.includes('face')) {
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      )
    }
    if (key.includes('insta')) {
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    }
    if (key.includes('pint')) {
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.243 2.637 7.868 6.358 9.327-.088-.792-.167-2.008.035-2.873.182-.782 1.175-4.981 1.175-4.981s-.3-.6-.3-1.487c0-1.393.808-2.433 1.813-2.433.855 0 1.268.642 1.268 1.411 0 .86-.548 2.146-.831 3.338-.236.998.5 1.812 1.484 1.812 1.782 0 3.152-1.879 3.152-4.59 0-2.4-1.725-4.078-4.188-4.078-2.852 0-4.526 2.139-4.526 4.35 0 .861.332 1.785.746 2.287.082.1.094.187.069.288-.076.316-.246.998-.279 1.137-.044.183-.146.222-.337.134-1.258-.586-2.044-2.425-2.044-3.903 0-3.178 2.309-6.096 6.658-6.096 3.495 0 6.212 2.491 6.212 5.82 0 3.473-2.19 6.268-5.23 6.268-1.021 0-1.982-.531-2.31-1.158l-.629 2.396c-.228.876-.843 1.974-1.255 2.643.945.292 1.948.45 2.989.45 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
        </svg>
      )
    }
    return <span>{name}</span>
  }

  return (
    <footer className="site-footer vagabond-footer">
      <div className="vf-inner">
        {/* Follow Us & Social Icons */}
        <div className="vf-follow-block">
          <div className="vf-follow-label">Follow us</div>
          <div className="vf-social-row">
            {socialItems.map(([label, url]) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="vf-social-link"
              >
                {renderSocialIcon(label)}
              </a>
            ))}
          </div>
        </div>

        {/* Brand Name, Teal Ribbon & Address */}
        <div className="vf-hotel-block">
          <div className="vf-hotel-title">{hotel.name}</div>

          <a href="#/" className="vf-ribbon-badge">
            <span className="vf-ribbon-pin" aria-hidden="true">
              <Icon name="pin" size={14} />
            </span>
            <span className="vf-ribbon-script">{hotel.name}</span>
          </a>

          <p className="vf-address">{hotel.address}</p>

          <p className="vf-contact-line">
            <span>Tel: </span>
            <a href={`tel:${hotel.phone.replace(/\s/g, '')}`}>{hotel.phone}</a>
            <span className="vf-pipe"> | </span>
            <span>Email: </span>
            <a href={`mailto:${hotel.email}`}>{hotel.email}</a>
          </p>
        </div>

        {/* Newsletter / Let's Keep In Touch */}
        <div className="vf-newsletter-block">
          <h3 className="vf-keep-title">Let&apos;s Keep In Touch</h3>

          {subscribed ? (
            <p className="vf-sub-msg" role="status">
              Thanks for subscribing. We&apos;ll keep you in touch with news and offers.
            </p>
          ) : (
            <form className="vf-form" onSubmit={handleSubmit}>
              <input
                type="email"
                className="vf-email-input"
                placeholder="Your email"
                aria-label="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="vf-submit-btn">
                SUBMIT
              </button>
            </form>
          )}
        </div>

        {/* Copyright & Manage Cookies */}
        <div className="vf-bottom-block">
          <p className="vf-copyright">
            © {new Date().getFullYear()} {hotel.name}. All rights reserved.
          </p>
          <button
            type="button"
            className="vf-cookie-btn"
            onClick={() => setCookieOpen((prev) => !prev)}
          >
            Manage Cookies
          </button>
          {cookieOpen && (
            <p className="vf-cookie-note">
              Essential cookies are active to support reservations and site preferences.
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}