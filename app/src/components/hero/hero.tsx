
import moon from '../../assets/moon.svg'
import './hero.css'
export default function Hero() {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="container hero-inner">

        <div className="hero-content">
          <p className="eyebrow">
            Content · Design · Technology
          </p>

          <h1 id="hero-title" className="display-xl">
            Design with purpose
            <span className="text-accent">.</span>
          </h1>

          <p className="hero-tagline">
            Build with curiosity.
          </p>

          <p className="hero-description">
            Bringing together content, design and
            technology to create meaningful,
            accessible digital experiences.
          </p>

          <div className="hero-actions">
            <a className="hero-primary" href="#projects">
              Explore my work
              <span aria-hidden="true">↗</span>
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
