import { projects } from '../../data/projects'
import { caseStudies } from '../../data/caseStudies'
import focus from '../../assets/focus.svg'
import nest from '../../assets/nest.svg'
import chase from '../../assets/chase.svg'
import './case-study.css'

const artwork: Record<string, string> = { focus, nest, chase }

export default function CaseStudy({ id }: { id: string }) {
  const project = projects.find(item => item.id === id)
  const study = caseStudies[id]
  if (!project || !study) return <section className="container section"><h1>Project not found</h1><a href="#projects">Back to projects</a></section>
  return (
    <article className="container section case-study">
      <a className="case-back" href="#projects">Back to projects</a>
      <p className="eyebrow">{project.discipline}</p>
      <h1>{project.title}</h1>
      <p className="body-large">{project.description}</p>
      <div className="case-artwork"><img src={artwork[id]} alt="" /></div>
      <dl className="case-meta">
        <div><dt>Role</dt><dd>{study.role}</dd></div>
        <div><dt>Technology</dt><dd>{project.technology}</dd></div>
        <div><dt>Status</dt><dd>{study.status}</dd></div>
      </dl>
      <section className="case-panel">
        <h2>The problem</h2>
        {study.motivation && <p>{study.motivation}</p>}
        <p className="eyebrow">Working user need</p>
        <p className="body-large">{study.need}</p>
        <p className="text-muted">This is a working assumption to validate through research.</p>
      </section>
      <section className="case-section">
        <h2>Design direction</h2>
        <div className="case-decisions">
          {study.decisions.map(decision => <div className="case-panel" key={decision.title}><h3>{decision.title}</h3><p>{decision.description}</p></div>)}
        </div>
      </section>
      <section className="case-panel">
        <h2>Accessibility and next steps</h2>
        <p>{study.next}</p>
      </section>
      <a className="case-back" href="#projects">Explore more projects</a>
    </article>
  )
}
