import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Background from './components/Background.jsx'
import Cursor from './components/Cursor.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Missions from './components/Missions.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
const IDS = ['hero', 'about', 'skills', 'projects', 'missions', 'contact']
export default function App() {
  const [active, setActive] = useState(0)
  const [top, setTop] = useState(false)
  useEffect(() => { // scroll-triggered entrance animations
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .15 })
    document.querySelectorAll('.rv').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  useEffect(() => { // active nav + back-to-top visibility
    const secs = IDS.map(id => document.getElementById(id))
    const onS = () => {
      const y = scrollY + 120; let cur = 0
      secs.forEach((s, i) => { if (s.offsetTop <= y) cur = i })
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = secs.length - 1
      setActive(cur); setTop(scrollY > 600)
    }
    addEventListener('scroll', onS, { passive: true }); onS()
    return () => removeEventListener('scroll', onS)
  }, [])
  return (
    <>
      <Background /><Cursor /><Nav active={active} />
      <main><Hero /><About /><Skills /><Projects /><Missions /><Contact /></main>
      <Footer />
      <button className={'ibtn' + (top ? ' show' : '')} id="top" aria-label="Back to top" onClick={() => scrollTo({ top: 0 })}>↑</button>
    </>
  )
}
