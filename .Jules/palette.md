## 2024-05-19 - Accessible Static Previews
**Learning:** Adding interactive elements (like hover effects or copy buttons) to static image templates like Instagram Carousels creates false expectations for the final exported image. However, structural accessibility like ARIA semantics must be maintained in the preview application to ensure it is usable by developers with assistive technologies.
**Action:** Exclude functional interactive features from static slide content but rigorously apply non-visual ARIA attributes (e.g., `role`, `aria-valuenow`) to component structures.
