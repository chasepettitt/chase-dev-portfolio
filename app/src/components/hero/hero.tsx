import TypingText from './typing-text'
import { ShootingStars } from '../cosmic/shooting-stars'

import moon from '../../assets/moon.svg'
import { GradientText } from '@animate-ui/react/primitives/texts/gradient'
import { Button } from '@animate-ui/react/primitives/buttons/button'
import './hero.css'
export default function Hero({paused=false}:{paused?:boolean}) {
  return (
    <section className="hero section" aria-labelledby="hero-title">
      {!paused && <ShootingStars />}
      <div className="container hero-inner">

        <div className="hero-content">
          <p className="eyebrow">
            Designer. Developer. Creator.
          </p>

          <h1 id="hero-title" className="display-lg">
            Design with purpose.
            <GradientText className="hero-tagline" text="Build with curiosity." gradient="linear-gradient(90deg, #B59BFF, #E3DAFF, #B59BFF)" />
          </h1>

          <p className="hero-description">
            Exploring the intersection of design, development and accessibility to create thoughtful digital experiences that put people first.
          </p>

          <TypingText paused={paused} />

          <div className="hero-actions">
            <Button asChild><a className="hero-primary" href="#projects">
              View projects
            </a></Button>

            <Button asChild><a className="hero-secondary" href="#about">
              About me
            </a></Button>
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
