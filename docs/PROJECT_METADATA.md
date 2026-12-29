# Project metadata

Proposed conventions for the portfolio's public GitHub project gallery. These are planning conventions, not an implemented API contract.

## Repository topics

Use `portfolio-project` to explicitly opt a public repository into the gallery. Exclude the profile repository, private templates and unrelated repositories.

| Dimension | Proposed topics |
| --- | --- |
| Complexity | `difficulty-beginner`, `difficulty-intermediate`, `difficulty-advanced` |
| Discipline | `content-design`, `ux-ui-design`, `front-end-development` |
| Technology | `html`, `css`, `javascript`, `python`, `figma`, `react` |
| Status | `status-in-progress`, `status-completed` |

Use exactly one complexity and status topic, and multiple discipline or technology topics where appropriate. Only tag technologies actually used; distinguish planned technologies in the README.

## Display and sorting

Use repository name, description, URL and topics from public metadata. Use creation date for newest/oldest and a defined ordinal for complexity. Handle missing topics without guessing. Decide whether the portfolio itself should appear in the gallery before assigning its opt-in topic.

## API and accessibility

Do not expose access tokens in browser code. Handle rate limits, pagination, network errors, empty results and loading states. Use keyboard-accessible filters, clear selection states and accessible result announcements. Keep a useful fallback when the API is unavailable.

## Validation

- [ ] Agree topic vocabulary before implementation.
- [ ] Apply topics to eligible repositories.
- [ ] Test missing, multiple and unknown topic values.
- [ ] Test filtering, sorting and failure states.
