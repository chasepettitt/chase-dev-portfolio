# Chase.dev Copilot Instructions

## Project

- This repository contains a personal portfolio for Chase Pettitt, based on React, TypeScript and Vite.
- Keep implementation work inside `app/` unless the task explicitly concerns repository documentation or configuration.
- Preserve the existing folder structure and use reusable, modular components.
- Keep code clean, maintainable, readable and beginner-friendly.

## Design and brand

- Treat Figma as the primary visual design reference.
- Read `docs/BRAND_GUIDELINES.md` and the design system sections in `README.md` before visual implementation.
- Follow the existing CSS design tokens and component patterns; do not duplicate or invent competing tokens.
- Preserve the Midnight and Electric Lavender visual identity:
  - Midnight is the primary dark background.
  - Graphite is used for cards and secondary surfaces.
  - Electric Lavender is the primary accent and interactive colour.
  - Soft Lilac is the secondary accent.
  - Off White is the primary text colour.
  - Muted Grey is the secondary text colour.
- Use Space Grotesk for headings and display typography.
- Use Manrope for body copy and interface elements.
- Reuse and preserve original SVG assets exported from Figma, including `app/src/assets/moon.svg`.
- Do not redesign the website or make major visual design decisions without explicit approval.
- Preserve existing design decisions unless a task explicitly requests a focused change.

## Implementation

- Use React functional components and TypeScript.
- Prefer semantic HTML, clear component boundaries and props that are easy to understand.
- Reuse existing components and styles before creating new ones.
- Keep component-specific styles beside their components.
- Use existing CSS custom properties for colours, typography, spacing, sizing and border radii.
- Support desktop, tablet and mobile layouts using responsive CSS.
- Use a mobile-first or proportionally responsive approach when adding styles.
- Avoid unnecessary dependencies and package changes. Use the existing React and Vite setup unless a dependency is explicitly required.
- Do not remove or replace existing artwork, typography or design tokens without approval.

## Accessibility

- Follow WCAG 2.2 Level AA guidelines.
- Use semantic elements and a logical heading hierarchy.
- Provide descriptive accessible names and alternative text where needed.
- Decorative artwork should be hidden from assistive technology when it does not convey meaning.
- Preserve visible keyboard focus styles and provide clear, descriptive link text.
- Keep navigation and interactive controls keyboard accessible.
- Use appropriate ARIA only where native HTML does not provide the required semantics.
- Respect `prefers-reduced-motion` and provide motion-free alternatives for users who request reduced motion.
- Check colour contrast and do not communicate meaning through colour alone.
- Account for zoom, text resizing and narrow viewport layouts.

## Assets and content

- Reuse original Figma-exported SVG assets rather than recreating or replacing them.
- Use plain, concise and inclusive language consistent with the Chase.dev brand values: accessibility, curiosity, clarity and craft.
- When changing content, preserve the tone and purpose of the existing copy.

## GitHub project gallery conventions

- Read `docs/PROJECT_METADATA.md` before implementing project metadata or filtering.
- Opt in public repositories with the `portfolio-project` topic.
- Use only the documented difficulty, discipline, technology and status topics.
- Do not guess missing repository metadata or expose access tokens in browser code.
- Handle loading, empty, error, network and missing-metadata states accessibly.

## Validation

Before finishing implementation work:

1. Run `npm run lint` from `app/`.
2. Run `npm run build` from `app/`.
3. Confirm the changes are responsive and do not introduce unintended visual or accessibility regressions.
4. Fix errors caused by the implementation rather than ignoring or masking them.
