
import './header.css'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">

        <a className="wordmark" href="#home">
          chase<span>.dev</span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </nav>

        <a className="header-cta" href="#contact">
          Get in touch
          <span aria-hidden="true">↗</span>
        </a>

      </div>
    </header>
  )
}
