## 2024-05-24 - [Progress Indicator Accessibility]
**Learning:** Custom progress indicators for Instagram carousels lack default semantic meaning for screen readers.
**Action:** Added `role="progressbar"` and related aria attributes (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`, `aria-label`) to custom slide step indicators to ensure they are interpreted correctly by assistive technologies.
