
# Chase.dev - Brand Guidelines

## Overview

Design with purpose. Build with curiosity.

Chase.dev brings together content, design and technology
to create meaningful, accessible digital experiences.

## Brand values

- Accessibility
- Curiosity
- Clarity
- Craft

## Mission and vision

**Mission:** Create digital experiences that are intuitive, inclusive and built around real user needs.

**Vision:** Bridge the gap between thoughtful design, clear content and purposeful technology.

## Colour palette

| Colour | HEX | CSS token | Figma variable |
| --- | --- | --- | --- |
| Midnight | #101014 | `--color-midnight` | `Background/Midnight` |
| Graphite | #1C1C24 | `--color-graphite` | `Background/Graphite` |
| Electric Lavender | #B59BFF | `--color-lavender` | `Accent/Electric Lavender` |
| Soft Lilac | #E3DAFF | `--color-lilac` | `Accent/Soft Lilac` |
| Off-White | #F5F5F7 | `--color-off-white` | `Text/Off-White` |
| Muted Grey | #A1A1AA | `--color-muted-grey` | `Text/Muted Grey` |
| Subtle Border | #34343F | `--color-border-subtle` | `Border/Subtle Border` |


## Typography

Space Grotesk Bold for headings and display; Manrope for body and UI text.

| Style | Size / line height (px) |
| --- | --- |
| Display XL | 95 / 105 |
| Display LG | 76 / 84 |
| H1 | 61 / 67 |
| H2 | 49 / 54 |
| H3 | 39 / 47 |
| H4 | 31 / 40 |
| H5 | 25 / 33 |
| Body Lead | 25 / 33 |
| Body Large | 20 / 28 |
| Body Default | 16 / 24 |
| Body Small | 13 / 20 |
| UI Label | 16 / 24 |
| UI Caption | 13 / 20 |
| UI Eyebrow | 13 / 20 |

## Logo system

- Primary wordmark: chase.dev, with Off-White lettering and Electric Lavender .dev.
- Secondary mark: celestial crescent and star.
- Wordmark component: `Logo/Wordmark`, with Appearance variants Brand, Light (Off-White), and Dark (Midnight).
- Clear space: at least 12% of wordmark width on every side.
- Proposed minimum digital widths: wordmark 120px; secondary mark 32px. Final actual-size legibility review remains outstanding.
- Incorrect usage: do not distort, recolour, rotate or use low-contrast logo treatments.

## Iconography

Use Lucide outline icons with proportional stroke weights.

| Size | Dimensions | Stroke |
| --- | --- | --- |
| Small | 16px | 1px |
| Default | 24px | 1.5px |
| Large | 32px | 2px |

- Electric Lavender: actions and emphasis.
- Off-White: general navigation.
- Muted Grey: supporting information.
- Functional examples: search field with a leading search icon, filter button with a leading funnel icon, and primary action with a trailing arrow-up-right icon. Examples use 48px control height and 8px corner radius.
- Incorrect usage: avoid unapproved recolouring, low contrast and distortion. Preserve icon proportions and use clear labels alongside icons where appropriate.
- Iconography guidance is complete in Figma. Review legibility and contrast at actual sizes during accessibility testing.


## Graphic elements

Use the crescent, stars, orbital lines and atmospheric glow as restrained supporting motifs. Avoid overcrowding, excessive glow and obscuring content.

## Spacing and layout

Use a 4px base unit. Spacing tokens: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128px. Radius tokens: 4, 8, 12, 16, 24px and full (9999px).

| Reference viewport | Columns | Margins | Gutters |
| --- | --- | --- | --- |
| Desktop 1440px | 12 | 80px | 24px |
| Tablet 768px | 8 | 32px | 20px |
| Mobile 390px | 4 | 20px | 16px |

Maximum content width 1280px. Use content-led reflow; reference breakpoints are 768px and 1024px.

## Semantic and interactive colours

| Figma variable | Value or alias |
| --- | --- |
| Semantic/Success | #86EFAC |
| Semantic/Error | #F87171 |
| Semantic/Warning | #FCD34D |
| Semantic/Information | #93C5FD |
| Interactive/Default | Accent/Electric Lavender |
| Interactive/Hover | Accent/Soft Lilac |
| Interactive/Pressed | #9580D4 |
| Interactive/Focus Ring | Accent/Electric Lavender |
| Interactive/Disabled Surface | Border/Subtle Border |
| Interactive/Disabled Text | Text/Muted Grey |
| Interactive/On Accent | Background/Midnight |
| Interactive/Control Border | Text/Muted Grey |

Use Midnight text on solid semantic fills; pair status colours with meaningful text or icons. Subtle Border is decorative, not sufficient for essential control boundaries on dark surfaces.

## UI components

The Figma design draft contains 66 variants across 13 component sets: semantic colour cards (4), buttons (15), text input/search/dropdown/textarea (5 each), checkbox/radio (4 each), tag (3), status badge (4), filter chip (5), project card (3), navigation link (4).

Buttons: 48px height, 12px radius, 24px horizontal padding. Form fields: 48px height, 8px radius, 16px horizontal padding; textarea 104px. Focus ring: 2px with 4px gap for button and field examples. Short transitions: 100ms ease-out, respecting reduced motion.

Examples are linked to masters. Dropdown menus, mobile navigation, filter logic, keyboard behaviour and selected-focus combinations still require implementation or further design.

## Tone of voice

Clear, approachable, curious and purposeful. Use British English, sentence case, short hyphens, descriptive links and action-led labels. Distinguish evidence from assumptions. Example: use "View project" instead of "Click here".

## Accessibility guidelines

Target WCAG 2.2 AA, not a conformance claim. Normal text contrast 4.5:1; large text and essential non-text contrast 3:1. Do not rely on colour alone. Support keyboard operation, visible and unobscured focus, accessible names, semantic structure, error recovery and status announcements. Meet 24px target size or applicable exceptions; prefer 44px. Test 200% text resizing, reflow at 320 CSS px, text spacing, screen readers and reduced motion. Automated checks do not replace manual testing.

Reference: https://www.w3.org/TR/WCAG22/

## Brand applications

Use established artwork and typography across the portfolio, case studies and social profiles. Proposed export targets: profile 1080 x 1080px; banner 1500 x 500px. Verify platform crop, dimensions and actual-size legibility before release.

## Figma organisation

- 01 - Brand Foundations
- 02 - Brand Assets: logo system, icon library, graphic elements, UI components, guideline components and brand applications.
## Figma organisation

- 01 - Brand Foundations
- 02 - Brand Assets: logo system, icon library, UI components and brand applications.
- 03 - Social Media (currently empty)
- 04 - Archive

Existing matching solid palette colours were linked to saved variables across the file (78 new bindings). Variable names were updated without changing IDs or colour values. Gradients, mixed paints, instance overrides and non-matching colours were preserved; this is not a complete audit of every paint.

## Progress

All 13 Figma guideline sections are populated in draft. The active boards have 1,318 additional exact-value spacing and radius bindings from the final pass, with 1,112 existing bindings preserved, 347 off-scale values retained and no binding errors. Collections contain 19 colours, 30 typography variables, 13 spacing variables and 6 radius variables (68 total). Final visual review, logo transparency correction, actual-size legibility, library publication, export verification and implementation accessibility testing remain outstanding. See [issue #13](https://github.com/chasepettitt/chase-dev-portfolio/issues/13).
See [issue #13](https://github.com/chasepettitt/chase-dev-portfolio/issues/13) for the remaining brand guidelines checklist. Tone of voice is marked complete by the owner; detailed guidance remains to be transcribed into this document.

## Design resources

[Brand guidelines in Figma](https://www.figma.com/design/NNoXTjLTvbozAj3P9nSFae)

## Colour palette

The Chase.dev colour palette balances depth, clarity and personality through dark foundations and soft lavender accents.

| Colour | HEX | CSS token |
| --- | --- | --- |
| Midnight | `#101014` | `--color-midnight` |
| Graphite | `#1C1C24` | `--color-graphite` |
| Electric Lavender | `#B59BFF` | `--color-lavender` |
| Soft Lilac | `#E3DAFF` | `--color-lilac` |
| Off-White | `#F5F5F7` | `--color-off-white` |
| Muted Grey | `#A1A1AA` | `--color-muted-grey` |
| Subtle Border | `#34343F` | `--color-border-subtle` |
