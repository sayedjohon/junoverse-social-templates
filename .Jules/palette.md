## 2024-05-15 - [Social Template A11y]
**Learning:** Social media templates (like Instagram carousels) rendered as DOM elements often lack semantic meaning because their primary output is a visual screenshot. However, adding semantic roles like `role="progressbar"` to visual indicator bars ensures the template itself remains accessible during the creation and preview process.
**Action:** Always map non-interactive visual indicators in social templates to their semantic web equivalents using appropriate ARIA roles and attributes.
