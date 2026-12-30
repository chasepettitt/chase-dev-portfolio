import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import wordmark from '../../assets/wordmark.svg'

import './header.css'

export default function Header() {
  const reduced = useReducedMotion()
  const [current, setCurrent] = useState(window.location.hash || '#home')
  useEffect(() => {
    const update = () => setCurrent(window.location.hash || '#home')
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); document.getElementById("main-content")?.focus() }}>Skip to content</a>
      <div className="container header-inner">

        <a className="wordmark" href="#home">
          <img src={wordmark} alt="Chase.dev home" width={160} height={36} />
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#home" aria-current={current === "#home" ? "location" : undefined}>{(current === "#home" ? "location" : undefined) && <motion.span aria-hidden="true" className="nav-active-background" layoutId={reduced ? undefined : "nav-active-background"} transition={{ duration: reduced ? 0 : 0.25 }} /> }<span className="nav-label">Home</span></a>
          <a href="#projects" aria-current={(current === "#projects" || current.startsWith("#project/")) ? "location" : undefined}>{((current === "#projects" || current.startsWith("#project/")) ? "location" : undefined) && <motion.span aria-hidden="true" className="nav-active-background" layoutId={reduced ? undefined : "nav-active-background"} transition={{ duration: reduced ? 0 : 0.25 }} /> }<span className="nav-label">Projects</span></a>
          <a href="#about-me" aria-current={current === "#about-me" ? "location" : undefined}>{(current === "#about-me" ? "location" : undefined) && <motion.span aria-hidden="true" className="nav-active-background" layoutId={reduced ? undefined : "nav-active-background"} transition={{ duration: reduced ? 0 : 0.25 }} /> }<span className="nav-label">About</span></a>
        </nav>

        <a className="header-cta" href="#contact">
          Get in touch
        </a>

      </div>
    </header>
  )
}
