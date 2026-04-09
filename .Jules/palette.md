## 2023-10-27 - [Progress Indicator Accessibility]
**Learning:** Visual step indicators (like pagination dots in carousels) need explicit semantic roles for screen readers. Using just `div` elements with varied styling provides visual state but no programmatic state.
**Action:** Always apply `role="progressbar"` to the container of visual step indicators, along with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and a descriptive `aria-label`. Apply `aria-hidden="true"` to the decorative child elements.
