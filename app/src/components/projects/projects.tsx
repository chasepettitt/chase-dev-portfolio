import focus from '../../assets/focus.svg'
import nest from '../../assets/nest.svg'
import chase from '../../assets/chase.svg'
import { useState } from 'react'
import { filterOptions, projects, type Category } from '../../data/projects'
import './projects.css'

const artwork: Record<string, string> = { focus, nest, chase }
const categories = Object.keys(filterOptions) as Category[]
const emptySelection = (): Record<Category, string[]> => ({ Discipline: [], Technology: [], Difficulty: [] })

export default function Projects() {
  const [open, setOpen] = useState<Category | null>(null)
  const [selected, setSelected] = useState(emptySelection)
  const results = projects.filter(project => categories.every(category =>
    selected[category].length === 0 || selected[category].some(value => project.filters[category].includes(value))
  ))

  function toggle(category: Category, value: string) {
    setSelected(previous => ({
      ...previous,
      [category]: previous[category].includes(value)
        ? previous[category].filter(item => item !== value)
        : [...previous[category], value],
    }))
  }

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container projects-inner">
        <div className="projects-heading">
          <p className="eyebrow">Selected work</p>
          <h2 id="projects-title">Ideas into experiences.</h2>
          <p className="body-large">A collection of projects exploring design, development and everything in between.</p>
        </div>
        <div className="project-filters">
          <div className="filter-toolbar">
            {categories.map(category => (
              <button key={category} type="button" className="filter-category" aria-expanded={open === category} aria-controls="filter-options" onClick={() => setOpen(open === category ? null : category)}>
                {category}{selected[category].length ? ' (' + selected[category].length + ')' : ''} <span aria-hidden="true">{open === category ? '⌃' : '⌄'}</span>
              </button>
            ))}
            <div className="filter-results">
              <span role="status">{results.length} {results.length === 1 ? 'project' : 'projects'}</span>
              <button type="button" className="filter-clear" onClick={() => setSelected(emptySelection())}>Clear all</button>
            </div>
          </div>
          <div id="filter-options" hidden={!open}>
            {open && <div className="filter-options" role="group" aria-label={open}>
              {filterOptions[open].map(value => <button key={value} type="button" className="filter-chip" aria-pressed={selected[open].includes(value)} onClick={() => toggle(open, value)}>{value}</button>)}
            </div>}
          </div>
        </div>
        {results.length === 0 ? <p className="project-empty">No projects match your filters. Try changing your selection or clearing all filters.</p> :
          <div className="project-gallery">
            {results.map(project => (
              <article className={'project-card project-' + project.id} key={project.id}>
                <div className="project-artwork" aria-hidden="true"><img src={artwork[project.id]} alt="" loading="lazy" /></div>
                <div className="project-info">
                  <p className="eyebrow">{project.discipline} / {project.technology}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a className="project-link" href={"#project/" + project.id} aria-label={"View project: " + project.title}>View project <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            ))}
          </div>}
      </div>
    </section>
  )
}
