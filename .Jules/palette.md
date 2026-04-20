## 2026-04-20 - [Added ARIA attributes to progress indicator]
**Learning:** Found that custom progress bars constructed with  tags lack semantic meaning for screen readers. By adding `role="progressbar"` and properties like `aria-valuenow` and `aria-valuemax`, we provide full context for screen readers natively.
**Action:** Always add standard ARIA progress bar properties to any custom step or progress visualizer to ensure non-visual users have feature parity for progress tracking.
## 2026-04-20 - [Added ARIA attributes to progress indicator]
**Learning:** Found that custom progress bars constructed with div tags lack semantic meaning for screen readers. By adding role="progressbar" and properties like aria-valuenow and aria-valuemax, we provide full context for screen readers natively.
**Action:** Always add standard ARIA progress bar properties to any custom step or progress visualizer to ensure non-visual users have feature parity for progress tracking.
