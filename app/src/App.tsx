
import { useEffect, useState } from 'react'
import AboutPage from './components/about/about-page'
import CaseStudy from './components/case-study/case-study'
import Header from './components/header/header'
import Hero from './components/hero/hero'
import About from './components/about/about'
import Projects from './components/projects/projects'
import Contact from './components/contact/contact'
import Footer from './components/footer/footer'
import Starfield from './components/starfield/starfield'
import './App.css'

function App() {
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
    <>
      <Starfield />
      <Header />

      <main id="main-content" tabIndex={-1}>
        <div id="home" />
        <div hidden={Boolean(detail)}>
          <Hero />
          <Projects />
          <About />
        </div>
        {projectId && <CaseStudy id={projectId} />}
        {aboutPage && <AboutPage />}
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
