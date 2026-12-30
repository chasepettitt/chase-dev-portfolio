
import { useEffect, useState } from 'react'
import { motion, useReducedMotion, MotionConfig } from 'motion/react'
import AboutPage from './components/about/about-page'
import CaseStudy from './components/case-study/case-study'
import Header from './components/header/header'
import Hero from './components/hero/hero'
import About from './components/about/about'
import Projects from './components/projects/projects'
import Contact from './components/contact/contact'
import Footer from './components/footer/footer'
import Starfield from './components/starfield/starfield'
import { ScrollProgress, ScrollProgressProvider } from '@animate-ui/react/primitives/scroll-progress'
import './App.css'
import './components/cosmic/cosmic.css'

function App() {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  const projectId = hash.startsWith('#project/') ? hash.slice(9) : null
  const aboutPage = hash === '#about-me'
  const detail = projectId ? hash : aboutPage ? hash : null
  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    if (detail) {
      window.scrollTo(0, 0)
      document.getElementById('main-content')?.focus()
    } else {
      const target = document.getElementById(hash.slice(1) || 'home')
      target?.scrollIntoView()
    }
  }, [hash, detail])
  return (
    <MotionConfig reducedMotion={paused ? 'always' : 'user'}>
      <div className={paused ? 'cosmic-paused' : undefined}>
      {!paused && <Starfield />}
      <ScrollProgressProvider global>
        <ScrollProgress aria-hidden="true" style={{ position: 'fixed', top: 0, left: 0, height: 2, background: '#B59BFF', zIndex: 100, pointerEvents: 'none' }} />
      </ScrollProgressProvider>
      <Header />

      <main id="main-content" tabIndex={-1}>
        <div id="home" />
        <div hidden={Boolean(detail)}>
          <Hero paused={paused} />
          <Projects />
          <About paused={paused} />
        </div>
        {detail && <motion.div key={detail} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.25 }}>
          {projectId && <CaseStudy id={projectId} />}
          {aboutPage && <AboutPage />}
        </motion.div>}
        <Contact />
      </main>
      <Footer />
      <button type="button" className="cosmic-toggle" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Resume animations' : 'Pause animations'}</button>
      </div>
    </MotionConfig>
  )
}

export default App
