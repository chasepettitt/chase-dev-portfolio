export const filterOptions = {
  Discipline: ['UI/UX design', 'Content design', 'Development', 'Accessibility'],
  Technology: ['Figma', 'HTML & CSS', 'JavaScript', 'React', 'TypeScript'],
  Difficulty: ['Beginner', 'Intermediate', 'Advanced'],
} as const

export type Category = keyof typeof filterOptions

export type Project = {
  id: string
  title: string
  description: string
  discipline: string
  technology: string
  filters: Record<Category, readonly string[]>
}

export const projects: Project[] = [
  {
    id: 'focus',
    title: 'FOCUS - Camera Finder',
    description: 'A simpler way to discover the right camera.',
    discipline: 'UI/UX design',
    technology: 'Figma',
    filters: { Discipline: ['UI/UX design'], Technology: ['Figma'], Difficulty: ['Intermediate'] },
  },
  {
    id: 'nest',
    title: 'Nest - Baby Essentials Planner',
    description: 'Preparing for parenthood with confidence.',
    discipline: 'Product design',
    technology: 'Figma',
    filters: { Discipline: ['UI/UX design'], Technology: ['Figma'], Difficulty: ['Beginner'] },
  },
  {
    id: 'chase',
    title: 'Chase.dev - Digital Portfolio',
    description: 'A personal space for design, development and curiosity.',
    discipline: 'Design and development',
    technology: 'Figma, React',
    filters: { Discipline: ['UI/UX design', 'Content design', 'Development', 'Accessibility'], Technology: ['Figma', 'HTML & CSS', 'JavaScript', 'React', 'TypeScript'], Difficulty: ['Advanced'] },
  },
]
