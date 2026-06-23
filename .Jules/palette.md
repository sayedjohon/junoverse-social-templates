## 2023-10-27 - Added ARIA progressbar to SlideLayout
**Learning:** The carousel progress indicator was visually present but structurally invisible to screen readers.
**Action:** Added role="progressbar" and necessary aria-* attributes to properly communicate the total number of slides and the current position within the carousel to assistive technologies.
