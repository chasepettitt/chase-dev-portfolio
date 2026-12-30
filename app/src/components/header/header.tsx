import wordmark from '../../assets/wordmark.svg'

import './header.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">

        <a className="wordmark" href="#home">
          <img src={wordmark} alt="Chase.dev home" width={160} height={36} />
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </nav>

        <a className="header-cta" href="#contact">
          Get in touch
        </a>

      </div>
    </header>
  )
}
