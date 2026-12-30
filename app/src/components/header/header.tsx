import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import wordmark from '../../assets/wordmark.svg'

import './header.css'

export default function Header() {
  const reduced = useReducedMotion()
  const [current, setCurrent] = useState(window.location.hash || '#home')
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const hash = window.location.hash
        if (hash.startsWith('#project/') || hash === '#about-me') {
          setCurrent(hash)
          return
        }
        const threshold = (document.querySelector('header')?.getBoundingClientRect().height ?? 88) + 80
        const active = ['contact', 'about', 'projects'].find(id => {
          const section = document.getElementById(id)
          return section && section.getBoundingClientRect().top <= threshold
        })
        setCurrent(active ? '#' + active : '#home')
      })
    }
    update()
    window.addEventListener('hashchange', update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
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
          <a href="#about-me" aria-current={(current === "#about-me" || current === "#about") ? "location" : undefined}>{((current === "#about-me" || current === "#about") ? "location" : undefined) && <motion.span aria-hidden="true" className="nav-active-background" layoutId={reduced ? undefined : "nav-active-background"} transition={{ duration: reduced ? 0 : 0.25 }} /> }<span className="nav-label">About</span></a>
        </nav>

        <a className="header-cta" href="#contact" aria-current={current === "#contact" ? "location" : undefined}>
          Get in touch
        </a>

      </div>
    </header>
  )
}
