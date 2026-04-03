## 2026-04-03 - [Screen Reader Accessibility for Visual Templates]
**Learning:** Visual components like "progress dots" used in graphic templates might seem non-interactive, but when these templates are previewed in a web browser, screen readers announce each `div` dot confusingly. It requires converting them to an accessible `progressbar` role.
**Action:** Always wrap visual sequences (like steps or dots) with `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-label`, and add `aria-hidden="true"` to individual presentational elements inside them.
