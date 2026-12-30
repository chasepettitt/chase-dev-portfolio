export const caseStudies: Record<string, { role: string; status: string; motivation?: string; need: string; decisions: { title: string; description: string }[]; next: string }> = {
  focus: {
    role: 'Independent UI/UX design',
    status: 'Prototype in progress',
    motivation: 'As a beginner photographer looking for my first camera, I felt overwhelmed by technical terms, specifications, prices and the sheer number of options. I did not know what I needed and had to leave retailer websites to ask ChatGPT for guidance. That experience inspired FOCUS, an independent camera discovery and comparison concept.',
    need: 'I need to narrow down camera options within my budget without having to understand every technical specification.',
    decisions: [
      { title: 'Make price tangible', description: 'Explore interactive price controls to help people narrow their options.' },
      { title: 'Reduce jargon', description: 'Present camera information in language that is easier for beginners to understand.' },
      { title: 'Support interaction', description: 'Explore clear controls and visible interaction states.' },
      { title: 'Camera Finder (proposed)', description: 'Guide beginners through simple questions about budget, experience and what they want to photograph.' },
      { title: 'Ask FOCUS (proposed)', description: 'Offer optional conversational guidance, plain-English explanations and recommendations based on user preferences.' },
      { title: 'Compare and find a retailer (proposed)', description: 'Compare suitable cameras and new or second-hand prices across retailers without operating as a retailer.' },
      { title: 'Learn (proposed)', description: 'Provide beginner-friendly photography guides.' },
    ],
    next: 'Test the Figma prototype with beginner photographers, including keyboard and accessibility checks. Live retailer prices and AI guidance would require further integrations. Explore disclosed affiliate links as a potential future funding model.',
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
