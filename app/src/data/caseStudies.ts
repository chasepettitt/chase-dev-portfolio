export const caseStudies: Record<string, { role: string; status: string; need: string; decisions: { title: string; description: string }[]; next: string }> = {
  focus: {
    role: 'Independent UI/UX design',
    status: 'Prototype in progress',
    need: 'I need to narrow down camera options within my budget without having to understand every technical specification.',
    decisions: [
      { title: 'Make price tangible', description: 'Explore interactive price controls to help people narrow their options.' },
      { title: 'Reduce jargon', description: 'Present camera information in language that is easier for beginners to understand.' },
      { title: 'Support interaction', description: 'Explore clear controls and visible interaction states.' },
    ],
    next: 'Test the prototype with people who are new to photography, including keyboard and accessibility checks.',
  },
  nest: {
    role: 'Independent product concept',
    status: 'Early-stage concept',
    need: 'I need to understand what to prepare for a baby and keep track of what I already have.',
    decisions: [
      { title: 'Group essentials', description: 'Organise items into useful categories to make preparation easier.' },
      { title: 'Keep language calm', description: 'Use clear, supportive language without unnecessary pressure.' },
      { title: 'Allow flexibility', description: 'Explore ways for families to adapt the planner to their own needs.' },
    ],
    next: 'Validate the concept with prospective parents and explore accessible checklist interactions.',
  },
  chase: {
    role: 'Independent design and development',
    status: 'Design and development in progress',
    need: "I need to quickly understand the designer's skills and find examples relevant to my role or interests.",
    decisions: [
      { title: 'Make projects discoverable', description: 'Use project metadata and filters to support different interests.' },
      { title: 'Build a reusable system', description: 'Use shared design tokens and components across the portfolio.' },
      { title: 'Design across devices', description: 'Create responsive layouts for desktop, tablet and mobile.' },
    ],
    next: 'Complete the implementation and test responsive layouts, keyboard navigation and accessibility.',
  },
}
