## 2024-07-08 - [Static Template Accessibility]
 **Learning:** Static image template previewers still require ARIA semantics (like progressbar) for developer review accessibility, even if the final output is a non-interactive image export.
 **Action:** Always add semantic structural ARIA roles to static presentation components, but avoid adding interactive states unless they apply to the final exported image.
