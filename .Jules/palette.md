## 2024-05-13 - Static Template Preview Accessibility

**Learning:** When building static image template previewers (like Instagram Carousels), we should not add interactive web features (hover states, copy buttons) within the slide content as they will not exist in the final exported image. However, maintaining ARIA semantics (like `role="progressbar"`) is still critical for structural accessibility during developer review and internal previewing.
**Action:** Always include appropriate ARIA roles and attributes for structural elements in previewers, even if the final output will be a static image.
