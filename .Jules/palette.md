## 2024-05-18 - ARIA Progress Indicators for Carousel Slides
**Learning:** Visual progress indicators in carousel templates (like step dots) are completely invisible to screen readers without proper roles. While visually obvious, screen reader users miss context about their position in the sequence.
**Action:** Always wrap visual step/dot indicators with `role="progressbar"`, including `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and a descriptive `aria-label`.
