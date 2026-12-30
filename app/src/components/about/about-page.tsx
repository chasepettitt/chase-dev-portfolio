import { ArrowLeft, Code2, PenTool, Accessibility, Atom, GitBranch } from 'lucide-react'
import moon from '../../assets/moon.svg'
import './about.css'

export default function AboutPage() {
  return (
    <article className="section about about-detail">
      <div className="container about-inner">
        <a className="about-back" href="#home"><ArrowLeft size={18} aria-hidden="true" /> Home</a>
        <div className="about-heading">
          <p className="eyebrow">Behind the pixels</p>
          <h1 className="about-editorial-title">Hi, I'm Chase.</h1><p className="about-roles"><span className="about-roles-accessible">I'm a content designer, developer, civil servant, dog mum and photographer.</span><span aria-hidden="true">I'm a</span><span className="about-role-window" aria-hidden="true"><span className="about-role-track"><span>content designer</span><span>developer</span><span>civil servant</span><span>dog mum</span><span>photographer</span><span>content designer</span></span></span></p><p className="body-lead text-muted">Curiosity, creativity and a belief that digital experiences should work for everyone.</p>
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
        <section className="about-editorial"><p className="eyebrow">My journey</p><h2>From people to pixels.</h2><ol className="about-timeline"><li><h3>Where it all began</h3><p>My interest in design started with marketing as part of my Travel and Tourism degree.</p></li><li><h3>Discovering digital content</h3><p>I began creating content in Canva, exploring how design and messaging work together.</p></li><li><h3>Putting it into practice</h3><p>I went on to do marketing for a butcher’s, applying what I was learning in a real business.</p></li><li><h3>Teaching myself</h3><p>From there, I taught myself design and development through curiosity, experimentation and practice.</p></li><li><h3>Where I am today</h3><p>Chase.dev brings that journey together as I continue exploring content design, development and accessibility.</p></li></ol></section>
        <section className="about-editorial"><p className="eyebrow">My toolkit</p><h2>A constellation of interests.</h2><div className="about-constellation"><svg viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true"><path d="M40 80 L120 25 L200 80 L280 25 L360 80 M120 25 L280 25" /></svg>{[{name:'Content design',Icon:PenTool},{name:'Accessibility',Icon:Accessibility},{name:'React',Icon:Atom},{name:'Development',Icon:Code2},{name:'Git',Icon:GitBranch}].map(({name,Icon})=><details key={name}><summary><Icon size={24} aria-hidden="true"/><span>{name}</span></summary><p>Explore this interest in my <a href="#projects">projects</a>.</p></details>)}</div></section>
        <section className="about-editorial"><p className="eyebrow">Design philosophy</p><h2>People first. Always.</h2><p className="body-large text-muted">Clear content, intentional interactions and accessible experiences matter more than decoration alone.</p></section>
        <section className="about-editorial"><p className="eyebrow">Currently exploring</p><h2>Learning by making.</h2><p className="body-large text-muted">React, TypeScript, interaction design and accessible content.</p><a className="project-link" href="#projects">Explore my projects ↗</a></section>
      </div>
    </article>
  )
}
