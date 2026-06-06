## 2026-06-06 - [Instagram Carousel Progress ARIA]
**Learning:** Instagram Carousel progress indicators require ARIA roles and values (role='progressbar', aria-valuenow, aria-valuemin, aria-valuemax, aria-label) to be accessible to screen readers, even when implemented as non-standard visual dots/bars.
**Action:** Always add standard progressbar ARIA attributes when implementing custom multi-step visual indicators in React components.
