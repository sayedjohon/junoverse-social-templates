## 2026-03-13 - [Carousel Progress Indicator Accessibility]
**Learning:** The JunoverseAI Carousel progress bar was built using divs and lacked semantic meaning or ARIA attributes, making it invisible to screen readers.
**Action:** Added `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-label` to ensure structural accessibility for screen reader users when reviewing templates.
