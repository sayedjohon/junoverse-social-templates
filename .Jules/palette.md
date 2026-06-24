## 2026-06-24 - [Progress Indicator Accessibility]
**Learning:** Visual progress indicators in slide templates lack semantic meaning for screen readers, making it hard to track current position during developer review.
**Action:** Always add `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to custom progress indicators, and hide individual visual elements with `aria-hidden="true`.
