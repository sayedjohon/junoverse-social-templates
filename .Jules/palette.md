## 2024-06-14 - Carousel Progress Indicator Accessibility
**Learning:** Even though carousel templates are ultimately generated as static images, structural ARIA semantics (like `role="progressbar"`) are critical during developer review to ensure screen readers can interpret the progression of slides accurately within the app preview.
**Action:** Always apply `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to custom visual progress indicators in static template previewers.
