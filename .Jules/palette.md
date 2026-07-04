## 2024-07-04 - [Carousel Progress Indicator Accessibility]
**Learning:** Static carousel templates require ARIA structural semantics (like `role="progressbar"`) for accessibility during developer review, even if the final output is an image. The progress indicator lacked ARIA attributes, making it invisible to screen readers.
**Action:** Added `role="progressbar"`, `aria-label`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to the progress indicator container, and `aria-hidden="true"` to the decorative dots.
