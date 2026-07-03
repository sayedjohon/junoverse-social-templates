## 2024-07-03 - Added ARIA progressbar to Carousel SlideLayout
**Learning:** The visual carousel template features a custom progress bar using divs. Without `role="progressbar"`, a screen reader doesn't perceive this element structurally or relay progress information.
**Action:** Add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` to the container div for custom UI progress bars, and `aria-hidden="true"` on the individual decorative elements.
