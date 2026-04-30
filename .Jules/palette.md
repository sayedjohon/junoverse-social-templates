## 2025-02-14 - [Custom Progress Indicator Accessibility]
 **Learning:** Custom progress indicators built with divs need ARIA roles (`role="progressbar"`) and value attributes (`aria-valuenow`, `aria-valuemin`, `aria-valuemax`) so screen readers can correctly announce the current step and total steps to users.
 **Action:** Always add ARIA progressbar attributes to any step-based visual indicators.