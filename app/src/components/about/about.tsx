import moon from '../../assets/moon.svg'
import './about.css'

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about-inner">
        <div className="about-heading">
          <p className="eyebrow">Behind the pixels</p>
          <h2 id="about-title">Curiosity is where it all begins.</h2>
        </div>
        <div className="about-grid">
          <div className="about-artwork"><img src={moon} alt="" /></div>
          <div className="about-copy">
            <h3>Hi, I'm Chase.</h3>
            <p className="body-large text-muted">I work in the Civil Service and explore the intersection of content design, development and accessibility. I enjoy turning complex information into clear, thoughtful digital experiences that put people first.</p>
            <p className="body-large text-muted">Chase.dev is my space to experiment, learn and share the things I build along the way.</p>
            <ul className="about-values text-muted">
              <li>Accessibility first</li>
              <li>Design with intention</li>
              <li>Always learning</li>
            </ul>
            <a className="project-link" href="#about-me">More about me <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}
