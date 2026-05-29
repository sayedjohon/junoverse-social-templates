## 2024-05-29 - Accessibility for Static Image Templates
**Learning:** Even when building components that will ultimately be exported as static images (like Instagram Carousels), adding structural ARIA semantics (e.g., `role="progressbar"`, `aria-valuenow`) is crucial. These templates are reviewed by developers using screen readers during the development and QA process in the web browser, before final image generation.
**Action:** Always include semantic HTML and ARIA attributes for structural elements, even in "static" preview templates, to ensure an accessible developer experience.
