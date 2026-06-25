## 2024-10-25 - Add ARIA progressbar to Carousel Template
**Learning:** Carousel templates used for static image generation often lack structural ARIA semantics in their web previewers because they are destined for static output. However, adding `role="progressbar"` and related aria attributes provides essential context during developer review without affecting the final image.
**Action:** Always ensure structural elements like progress indicators maintain ARIA semantics in template previewers, even if the end product is a static image.
