
## 2024-05-24 - Semantic Progress Indicators
**Learning:** Visual step indicators (like arrays of dots/dashes) are completely invisible to screen readers without explicit ARIA roles.
**Action:** Always add `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to any visual multi-step progress indicator to ensure accessibility parity.
