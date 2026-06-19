## 2026-06-19 - [Progress Bar Accessibility in Image Templates]
**Learning:** Static image templates built with web technologies still benefit from ARIA semantics (like `role="progressbar"`) for developer review and structural accessibility, even if they are ultimately exported as images.
**Action:** Always add appropriate ARIA roles, states, and properties (`aria-valuenow`, `aria-hidden` on decorative elements) to structural components like progress bars in the template previewer.
