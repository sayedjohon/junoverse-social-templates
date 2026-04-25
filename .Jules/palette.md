## 2026-04-25 - Progress Indicator Accessibility
**Learning:** Missing aria attributes on custom progress indicators can leave screen reader users confused about carousel state.
**Action:** Always ensure custom visual progress indicators (like dots or bars) have a container with role='progressbar' and appropriate aria-valuenow/min/max attributes, while hiding decorative inner elements.
