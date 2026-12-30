
import moon from '../../assets/moon.svg'
import './hero.css'
export default function Hero() {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="container hero-inner">

        <div className="hero-content">
          <p className="eyebrow">
            Designer. Developer. Creator.
          </p>

          <h1 id="hero-title" className="display-lg">
            Design with purpose.
            <span className="hero-tagline">Build with curiosity.</span>
          </h1>

          <p className="hero-description">
            Exploring the intersection of design, development and accessibility to create thoughtful digital experiences that put people first.
          </p>

          <div className="hero-actions">
            <a className="hero-primary" href="#projects">
              View projects
            </a>

            <a className="hero-secondary" href="#about">
              About me
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src={moon}
            alt=""
            className="moon"
          />
        </div>

      </div>
    </section>
  )
}
