## 2024-05-24 - [Add ARIA progressbar to Carousel Slides]
 **Learning:** Carousel slide progress indicators (dots) are often implemented purely visually. Without `role="progressbar"` and related `aria-*` attributes, screen readers cannot announce the user's current step in the carousel.
 **Action:** Add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-label` to visually represented step indicators.
