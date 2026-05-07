## 2024-05-07 - Add ARIA attributes to SlideLayout progress indicator
**Learning:** Found a progress indicator in the Instagram carousel template system (SlideLayout.tsx) that lacked screen reader support. Though these components are ultimately rendered as static images, they require valid structural ARIA semantic while viewed in the browser/developer preview context.
**Action:** Always add `role="progressbar"` and relevant aria values (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`) to interactive/progress tracking container elements during template creation.
