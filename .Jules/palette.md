## 2026-05-17 - Progress Indicator Accessibility
**Learning:** Visual step indicators in carousel templates lack structural accessibility, making it difficult for screen readers to understand the current position.
**Action:** Always add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-label` to the container, and `aria-hidden="true"` to the visual child elements.
