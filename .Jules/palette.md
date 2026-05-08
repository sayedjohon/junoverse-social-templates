## 2024-05-08 - Progress Indicator Accessibility
**Learning:** Progress indicators with multiple individual div elements are read individually by screen readers, making them inaccessible.
**Action:** Always add `role="progressbar"`, `aria-label`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to the parent container, and add `aria-hidden="true"` to the individual visual indicator elements to prevent them from being read individually.
