# Chase.dev - Design handoff

Status: 15 reference layouts established; structural audit passed; visual playback and implementation outstanding. Updated 30 December 2026.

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

## Page inventory

| Page | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Home | 8:4 | 8:5 | 8:6 |
| FOCUS | 86:457 | 96:624 | 96:926 |
| Nest | 86:530 | 96:697 | 96:999 |
| Chase.dev | 86:604 | 96:771 | 96:1073 |
| About | 86:714 | 96:881 | 96:1183 |

Node IDs refer to the website Figma file. Case studies include role, tools, status, working user needs, design decisions and accessibility considerations. Nest is an early-stage concept; do not present hypotheses as research findings.

## Prototype evidence

- [x] Three homepage layouts created.
- [x] Five website component sets, 20 variants.
- [x] 17 section navigation connections configured; owner confirmed prototype works.
- [x] Mobile filter category expansion and chip selection/deselection confirmed by owner.
- [x] Clear all filters control added visually across reference widths.
- [x] All 15 reference layouts inspected after case study refinement: zero detected normal-flow overflow and zero missing destination references.
- [x] Earlier temporary homepage resize tests at 320 and 1024px detected no normal-flow overflow. 1920px revealed left alignment; desktop section constraints subsequently corrected.
- [x] Desktop section overlap corrected; section layer order matches reading order.
- [x] Project link arrows replaced with proportionally scaled 16px Lucide instances; sample screenshots checked.
- [x] Detail-page navigation and return-to-home connections configured.
- [ ] Repeat intermediate-width checks after final edits; verify 1920px centring.
- [ ] Live playback of new detail navigation, hover and focus states; actual-size legibility and complete contrast review.
- Projects links on detail pages currently return to homepage rather than directly to gallery. Three redundant About self-navigation actions were rejected. No claim of complete prototype playback.

## Development requirements

Use React and TypeScript. Keep filter state independent of whether a category is expanded. Support Discipline, Technology and Difficulty; agree accurate project metadata before wiring results. Derive displayed cards and count from filtered data. Clear all filters resets every category and restores all projects; hide control when no filters are active. Provide an accessible empty state and announce result changes. Confirm combination semantics with owner (proposed OR within a category, AND between categories). Use native buttons and accessible pressed/expanded states. Support keyboard operation, reduced motion and touch; no hover-only access to content.

GitHub integration: retain issue #7 requirements for loading, errors, pagination, rate limits and secret protection. Do not invent project technologies or difficulty ratings.

## Remaining design decisions

- Add genuine project screenshots, research evidence and outcomes when available.
- Confirm contact email and LinkedIn destination.
- Confirm project metadata and empty state copy.

## Acceptance and validation

WCAG 2.2 AA is a target, not a verified conformance claim. Test keyboard, screen reader, visible focus, contrast, 200% text resize, 320 CSS px reflow, touch targets, reduced motion and result announcements. Run lint/build and record actual browser tests before release. Figma prototype testing is not evidence of implemented React behaviour.

Related issues: #5, #7, #9, #13.
