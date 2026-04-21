## 2026-04-21 - Progress Indicator Accessibility
**Learning:** Custom progress indicators built with divs need ARIA roles and labels to be recognized by screen readers, and decorative elements inside them should be hidden to reduce noise.
**Action:** Add role='progressbar', aria-valuenow, aria-valuemin, aria-valuemax, and aria-label to the container, and aria-hidden='true' to the inner decorative elements.
