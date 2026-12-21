# InstantAid

A first-aid quick guide for students learning first aid. The app's learning notice (its single source is `#learning-notice` in `index.html`) is shown in every view.

Open `index.html` in a browser. There is no build step, backend or tracking.

## Emergency number

The "Call 911" link (`tel:911`) assumes the app is used in the US. The banner and guides also say "or your local emergency number" for everyone else. The app does not list other countries' numbers or detect location. Changing the number needs a separate, reviewed spec (see `docs/emergency-911-spec.md`, D8 and DE-8).

The "Call 911" link is real. When testing, never press Call in the phone's dialer, and do not tap it in class demos.

## Specs

- `docs/category-organization-spec.md`
- `docs/step-by-step-instructions-spec.md`
- `docs/visual-diagrams-spec.md`
- `docs/emergency-911-spec.md`
- `docs/about-page-spec.md`
- `docs/content-review.md`: wording sign-offs
Task 4 completed

