## 2026-06-02 - [Add ARIA Progressbar to Carousel Templates]
**Learning:** Even within static image template previewers meant for developers, structural UI elements like progress indicators must carry semantic meaning (`role="progressbar"`) so the layout remains accessible and structurally sound during developer review, even if the final exported asset is an image.
**Action:** Always wrap visual progress representations (like arrays of styled divs) in a parent container with `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, and `aria-valuemax` attributes.
