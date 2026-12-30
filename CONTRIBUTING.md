# Contributing to Chase.dev

## Writing and naming

- Use British English, plain language and sentence case for headings.
- Use short ASCII hyphens (-), not long dashes.
- Use Chase.dev in prose and chase.dev for the wordmark and domain.
- Figma sections: `06 - Logo System`.
- Figma components: `Logo/Wordmark`.
- CSS custom properties: kebab case, such as `--color-midnight`.
- Keep the [brand guidelines](docs/BRAND_GUIDELINES.md) aligned with Figma and implementation.
- Use the shared Figma design system (Professional plan, Full seat). Reuse existing colour variables and text styles; preserve variable IDs when renaming.

## Git workflow

- Create a focused branch from main, such as `docs/brand-guidelines`, `feat/project-gallery` or `fix/navigation`.
- Use concise conventional commit messages, such as `docs: update typography`.
- Open a pull request describing changes, validation and outstanding questions.
- Reference related issues; close them only when acceptance criteria are met.
- Do not commit credentials, generated dependencies or build output.

## Issues and project tracking

Use `Discipline: task` for issue titles. Record acceptance criteria, evidence and outstanding questions. Use the project board to track progress and keep planned work distinct from verified results.

## Validation

For application changes, run lint and build checks from the application directory when available. Review keyboard access, focus visibility, responsive layouts, contrast and reduced motion. For documentation changes, review Markdown, links and terminology. Record any checks not performed.
