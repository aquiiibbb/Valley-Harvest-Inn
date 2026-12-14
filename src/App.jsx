import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Rooms from './pages/Rooms'
import Amenities from './pages/Amenities'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Contact from './pages/Contact'
import { hotel } from './data'
import { addDays } from './ui'
import './polish.css'

const pages = { home: Home, rooms: Rooms, amenities: Amenities, gallery: Gallery, about: About, contact: Contact }
const titles = { home: '', rooms: 'Rooms', amenities: 'Amenities', gallery: 'Gallery', about: 'About', contact: 'Contact' }
const readPage = () => { const m = location.hash.match(/^#\/([\w-]+)/); return m && pages[m[1]] ? m[1] : 'home' }
const today = () => new Date().toLocaleDateString('en-CA')

export default function App() {
  const [page, setPage] = useState(readPage)
  const [stay, setStay] = useState({ in: today(), out: addDays(today(), 1), guests: '2' })

  useEffect(() => {
    const on = () => setPage(readPage())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  useEffect(() => {
    scrollTo(0, 0)
    document.title = titles[page] ? `${titles[page]} | ${hotel.name}` : hotel.name
  }, [page])

  const Page = pages[page]
  return (
    <>
      <Header page={page} />
      <main><Page stay={stay} setStay={setStay} /></main>
      <Footer />
    </>
  )
}
