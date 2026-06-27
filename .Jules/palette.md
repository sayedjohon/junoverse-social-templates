## 2026-06-27 - Progress Indicator Structural ARIA
**Learning:** When building static image template previewers (like Junoverse Carousel), interactive UX features aren't applicable, but structural ARIA properties (like `role="progressbar"`) are critical for accessibility during developer review of the slide structure.
**Action:** Always add semantic ARIA roles and labels to custom visual indicators, even if the final output is a static image, to ensure the previewer itself is accessible.
