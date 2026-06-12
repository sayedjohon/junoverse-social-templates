## 2025-02-14 - Add ARIA progressbar to Carousel Slide templates
**Learning:** Even though Instagram Carousel templates are ultimately exported as static images, they should still maintain ARIA semantics (like `role="progressbar"`) in the React components. This structural accessibility is important for developer review and screen readers if the templates are ever hosted as a web preview.
**Action:** Always include semantic HTML and ARIA roles for complex UI elements, even in static export scenarios, to ensure comprehensive accessibility.
