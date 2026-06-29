## 2024-10-24 - Progress Indicator Accessibility
**Learning:** Decorative progress dot indicators in carousels require explicit ARIA semantics (`role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax`) on their container while hiding the visual dots (`aria-hidden="true"`) to prevent screen readers from reading a confusing sequence of unlabelled elements.
**Action:** Always wrap visual slide progress indicators in a semantic `progressbar` container and hide the raw visual dots from assistive technologies.
