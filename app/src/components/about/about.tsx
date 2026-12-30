import { Code2, GitBranch, PenTool, Atom, FileCode2 } from 'lucide-react'
import { OrbitingCircles } from '../cosmic/orbiting-circles'
import { GlowingStarsBackgroundCard } from '../cosmic/glowing-stars'
import { lazy, Suspense } from 'react'
import { useReducedMotion } from 'motion/react'
import moon from '../../assets/moon.svg'
import './about.css'

const SparklesCore = lazy(() => import('../cosmic/sparkles').then(module => ({ default: module.SparklesCore })))

export default function About({paused=false}:{paused?:boolean}) {
  const reduced = useReducedMotion()
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about-inner">
        <div className="about-heading">
          <p className="eyebrow">Behind the pixels</p>
          <div className="sparkle-heading"><h2 id="about-title">Curiosity is where it all begins.</h2>{!reduced && !paused && <div aria-hidden="true"><Suspense fallback={null}><SparklesCore background="transparent" particleColor="#B59BFF" particleDensity={24} minSize={0.5} maxSize={1.5} speed={0.5} /></Suspense></div>}</div>
        </div>
        <div className="about-grid">
          <div className="about-artwork"><img src={moon} alt="" /><OrbitingCircles radius={165} duration={56} iconSize={38}><PenTool size={18}/><Atom size={18}/><GitBranch size={18}/><Code2 size={18}/><FileCode2 size={18}/></OrbitingCircles></div>
          <div className="about-copy">
            <h3>Hi, I'm Chase.</h3>
            <p className="body-large text-muted">I work in the Civil Service and explore the intersection of content design, development and accessibility. I enjoy turning complex information into clear, thoughtful digital experiences that put people first.</p>
            <p className="body-large text-muted">Chase.dev is my space to experiment, learn and share the things I build along the way.</p>
            <ul className="about-values text-muted">
              <li>{paused || reduced ? 'Accessibility first' : <GlowingStarsBackgroundCard>Accessibility first</GlowingStarsBackgroundCard>}</li>
              <li>{paused || reduced ? 'Design with intention' : <GlowingStarsBackgroundCard>Design with intention</GlowingStarsBackgroundCard>}</li>
              <li>{paused || reduced ? 'Always learning' : <GlowingStarsBackgroundCard>Always learning</GlowingStarsBackgroundCard>}</li>
            </ul>
            <a className="project-link" href="#about-me">More about me <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}
