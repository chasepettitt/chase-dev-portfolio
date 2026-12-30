import { ArrowLeft } from 'lucide-react'
import moon from '../../assets/moon.svg'
import './about.css'

export default function AboutPage() {
  return (
    <article className="section about about-detail">
      <div className="container about-inner">
        <a className="about-back" href="#home"><ArrowLeft size={18} aria-hidden="true" /> Home</a>
        <div className="about-heading">
          <p className="eyebrow">Behind the pixels</p>
          <h1>Hi, I'm Chase.</h1>
        </div>
        <div className="about-grid">
          <div className="about-artwork"><img src={moon} alt="" /></div>
          <div className="about-copy">
            <p className="body-large">I work in the Civil Service and explore the intersection of content design, development and accessibility.</p>
            <h2>Design with intention</h2>
            <p>I enjoy turning complex information into clear, thoughtful digital experiences that put people first.</p>
            <h2>Always learning</h2>
            <p>Chase.dev is my space to experiment, learn and share the things I build along the way.</p>
            <a className="project-link" href="#projects">Explore my projects</a>
          </div>
        </div>
      </div>
    </article>
  )
}
