import focus from '../../assets/focus.svg'
import nest from '../../assets/nest.svg'
import chase from '../../assets/chase.svg'
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { CountingNumber } from '@animate-ui/react/primitives/texts/counting-number'
import { AutoHeight } from '@animate-ui/react/primitives/effects/auto-height'
import { filterOptions, projects, type Category } from '../../data/projects'
import SpotlightCard from '../react-bits/SpotlightCard'
import BlurText from '../react-bits/BlurText'
import TiltedCard from '../react-bits/TiltedCard'
import './projects.css'

const artwork: Record<string, string> = { focus, nest, chase }
const categories = Object.keys(filterOptions) as Category[]
const emptySelection = (): Record<Category, string[]> => ({ Discipline: [], Technology: [], Difficulty: [] })

function FilterIcon({ category }: { category: Category }) {
  return (
    <svg className="filter-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {category === 'Discipline' ? <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></> :
        category === 'Technology' ? <><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16" /></> :
        <><path d="M5 20v-4M12 20V10M19 20V4" /></>}
    </svg>
  )
}

const optionPaths: Record<string, string> = {
  'UI/UX design': 'M12 19l7-7-7-7-7 7 7 7ZM12 5V2M5 12H2M19 12h3M12 19v3',
  'Content design': 'M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6',
  Development: 'm8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16',
  Accessibility: 'M12 8v6m-7-4 7 2 7-2M8 21l4-7 4 7M12 3a2 2 0 1 0 0 4 2 2 0 1 0 0-4',
  Figma: 'M12 3H8a4 4 0 0 0 0 8h4V3Zm0 0h4a4 4 0 0 1 0 8h-4M12 11H8a4 4 0 0 0 0 8h4m0-8v9a3 3 0 1 1-3-3m3-2a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  'HTML & CSS': 'm8 6-6 6 6 6m8-12 6 6-6 6',
  JavaScript: 'M3 3h18v18H3zM10 8v7a2 2 0 0 1-4 0M18 9h-3v4h3v4h-3',
  React: 'M12 2a4 10 0 1 0 0 20 4 10 0 1 0 0-20M3 7a4 10-60 1 0 18 10A4 10-60 1 0 3 7M3 17A4 10 60 1 0 21 7 4 10 60 1 0 3 17M12 12h.01',
  TypeScript: 'M3 3h18v18H3zM6 9h7M9.5 9v8M18 9h-3v4h3v4h-3',
  Beginner: 'M5 20v-4',
  Intermediate: 'M5 20v-4M12 20V10',
  Advanced: 'M5 20v-4M12 20V10M19 20V4',
}

function OptionIcon({ value }: { value: string }) {
  return <svg className="filter-option-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={optionPaths[value] || 'M5 12h14'} /></svg>
}

export default function Projects() {
  const reduced = useReducedMotion()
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
          <h2 id="projects-title"><BlurText text="Ideas into experiences." delay={65} blur={4} distance={8} /></h2>
          <p className="body-large">A collection of projects exploring design, development and everything in between.</p>
        </div>
        <div className="project-filters">
          <div className="filter-toolbar">
            {categories.map(category => (
              <button key={category} type="button" className="filter-category" aria-expanded={open === category} aria-controls="filter-options" onClick={() => setOpen(open === category ? null : category)}>
                <span className="filter-label"><FilterIcon category={category} />{category}{selected[category].length ? ' (' + selected[category].length + ')' : ''}</span>
                <svg className="filter-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6" /></svg>
              </button>
            ))}
            <div className="filter-results">
              <span role="status"><CountingNumber number={results.length} initiallyStable transition={{ type: "tween", duration: 0.25 }} /> {results.length === 1 ? 'project' : 'projects'}</span>
              <button type="button" className="filter-clear" onClick={() => setSelected(emptySelection())}>Clear all</button>
            </div>
          </div>
          <AutoHeight id="filter-options" deps={[open]}>
            {open && <div className="filter-options" role="group" aria-label={open}>
              {filterOptions[open].map(value => <button key={value} type="button" className="filter-chip" aria-pressed={selected[open].includes(value)} onClick={() => toggle(open, value)}><OptionIcon value={value} />{value}</button>)}
            </div>}
          </AutoHeight>
        </div>
        {results.length === 0 ? <p className="project-empty">No projects match your filters. Try changing your selection or clearing all filters.</p> :
          <div className="project-gallery">
            {results.map(project => (
              <article className={'project-card project-' + project.id} key={project.id}>
                <div className="project-artwork cosmic-artwork" aria-hidden="true"><TiltedCard imageSrc={artwork[project.id]} altText="" containerHeight="100%" imageHeight="100%" imageWidth="100%" rotateAmplitude={reduced ? 0 : 4} scaleOnHover={reduced ? 1 : 1.015} smoothness={0.75} glare={0.18} glareColor="#B59BFF" shadow={0.2} radius={24} showTooltip={false} gyroscope={false} intro={false} /></div>
                <SpotlightCard className="project-info project-spotlight" spotlightColor="#B59BFF" intensity={0.12} borderGlow={0.25} proximity={0} flare={false}>
                  <p className="eyebrow">{project.discipline} / {project.technology}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a className="project-link" href={"#project/" + project.id} aria-label={"View project: " + project.title}>View project <motion.span aria-hidden="true" whileHover={reduced ? undefined : { x: 3, y: -3 }}><ArrowUpRight size={16} /></motion.span></a>
                </SpotlightCard>
              </article>
            ))}
          </div>}
      </div>
    </section>
  )
}
