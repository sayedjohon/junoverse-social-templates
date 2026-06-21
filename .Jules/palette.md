## 2026-06-21 - [Visual Progress Indicators]
**Learning:** The carousel progress bars in this app were purely visual (CSS dots). Screen readers had no way to know which slide they were on. Additionally, the progress bar is conditionally hidden on the CTA slide.
**Action:** Added role="progressbar" with aria-valuenow/min/max. Also documented conditionally rendered elements for future test suite stability.
