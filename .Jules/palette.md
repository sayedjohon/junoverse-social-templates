## 2026-07-02 - Progress Bar Structural Semantics
**Learning:** Static carousel templates still require ARIA properties (like role="progressbar") for structural accessibility during developer review, even if the final output is an image. Conditionally rendered slide sections (like SlideCTA) can dynamically alter the expected count of such a11y elements in DOM queries.
**Action:** Ensure visual progress indicators are wrapped with proper ARIA semantics (role, valuenow, valuemin, valuemax, label) to support developer testing tools and structural integrity.
