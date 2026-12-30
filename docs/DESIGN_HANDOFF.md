# Chase.dev - Design handoff

Status: homepage prototype established; final audit and implementation outstanding. Updated 30 December 2026.

## Design sources

- [Brand library](https://www.figma.com/design/NNoXTjLTvbozAj3P9nSFae)
- [Website](https://www.figma.com/design/xle6bAG7JRd572uNNUTqxp)
- [Desktop prototype](https://www.figma.com/proto/xle6bAG7JRd572uNNUTqxp?node-id=8-4)
- [Tablet prototype](https://www.figma.com/proto/xle6bAG7JRd572uNNUTqxp?node-id=8-5)
- [Mobile prototype](https://www.figma.com/proto/xle6bAG7JRd572uNNUTqxp?node-id=8-6)
- [Brand guidelines and tokens](BRAND_GUIDELINES.md)

## Layout

| Reference width | Columns | Margin | Gutter |
| --- | --- | --- | --- |
| 1440px | 12 | 80px | 24px |
| 768px | 8 | 32px | 20px |
| 390px | 4 | 20px | 16px |

Maximum content width 1280px. Reference breakpoints 768px and 1024px. Use fluid widths and content-led reflow. Space Grotesk headings, Manrope body and UI. Use canonical colour, spacing and radius tokens from the brand guidelines.

Homepage sections: navigation, hero, projects, about, contact and footer. Desktop gallery uses a two-card featured row with hover expansion; tablet and mobile stack cards. Mobile navigation has visible Home, Projects and About links.

## Prototype evidence

- [x] Three homepage layouts created.
- [x] Five website component sets, 20 variants.
- [x] 17 section navigation connections configured; owner confirmed prototype works.
- [x] Mobile filter category expansion and chip selection/deselection confirmed by owner.
- [x] Clear all filters control added visually across reference widths.
- [x] Initial structural audit detected no normal-flow overflow at the three reference widths before latest clear-control edit.
- [ ] Retest all widths after latest edits, including 320, 1024 and 1920px.
- [ ] Review hover, focus, icons, actual-size legibility and contrast.

## Development requirements

Use React and TypeScript. Keep filter state independent of whether a category is expanded. Support Discipline, Technology and Difficulty; agree accurate project metadata before wiring results. Derive displayed cards and count from filtered data. Clear all filters resets every category and restores all projects; hide control when no filters are active. Provide an accessible empty state and announce result changes. Confirm combination semantics with owner (proposed OR within a category, AND between categories). Use native buttons and accessible pressed/expanded states. Support keyboard operation, reduced motion and touch; no hover-only access to content.

GitHub integration: retain issue #7 requirements for loading, errors, pagination, rate limits and secret protection. Do not invent project technologies or difficulty ratings.

## Remaining design decisions

- Case study pages for FOCUS, Nest and Chase.dev.
- Dedicated About page.
- Confirm contact email and LinkedIn destination.
- Replace inconsistent project link arrows with Lucide icons.
- Confirm project metadata and empty state copy.

## Acceptance and validation

WCAG 2.2 AA is a target, not a verified conformance claim. Test keyboard, screen reader, visible focus, contrast, 200% text resize, 320 CSS px reflow, touch targets, reduced motion and result announcements. Run lint/build and record actual browser tests before release. Figma prototype testing is not evidence of implemented React behaviour.

Related issues: #5, #7, #9, #13.
