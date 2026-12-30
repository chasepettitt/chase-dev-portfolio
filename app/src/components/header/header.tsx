import { useEffect, useState } from 'react'
import wordmark from '../../assets/wordmark.svg'

import './header.css'

export default function Header() {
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
          <a href="#home" aria-current={current === "#home" ? "location" : undefined}>Home</a>
          <a href="#projects" aria-current={(current === "#projects" || current.startsWith("#project/")) ? "location" : undefined}>Projects</a>
          <a href="#about-me" aria-current={current === "#about-me" ? "location" : undefined}>About</a>
        </nav>

        <a className="header-cta" href="#contact">
          Get in touch
        </a>

      </div>
    </header>
  )
}
