## 2024-05-23 - Carousel Progress Indicator Accessibility
**Learning:** Found that visual progress indicators in the Instagram Carousel templates (like the multi-dot progression) lack structural semantic meaning for screen readers, making it hard to interpret the total length and current position of the carousel progression without sight.
**Action:** Always wrap visual custom multi-step progress indicators in a `role="progressbar"` container with `aria-label`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` attributes, mapping the current active step to the semantic values.
