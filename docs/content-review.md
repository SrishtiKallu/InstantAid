# Content review log

**Owner:** Product
**Required by:** `docs/step-by-step-instructions-spec.md` (DN-7, DN-8, DN-9), `docs/emergency-911-spec.md` (DE-2)

Engineers, QA and AI agents do not sign off medical or safety wording. Every entry below must be completed by the named reviewer, with their name or role and the date. Engineering created this file with the items awaiting review; no sign-off has been recorded yet.

## Reviewers

| Wording | Signed off by |
|---|---|
| Guide titles and steps | Content reviewer with current first-aid qualifications (for example the course instructor or a certified first-aid trainer) |
| Emergency sentence | Content reviewer |
| Learning notice | Product, plus the course instructor or school's responsible person before the app is shown outside the development team |
| "Call 911" button label | Product |

## Flagged wording (must be reviewed before the next content change and before the app is shown outside the development team, DN-8)

| Guide (`id`) | Text | Concern | Reviewer (name or role) | Date | Outcome |
|---|---|---|---|---|---|
| `burns` | Title "Minor Burns" | "Minor" can read as a severity judgment. | | | Pending |
| `cuts` | Step "Elevate the wound above the heart if possible." | Can read as a treatment instruction for a specific person. | | | Pending |

## Guide review

| Guide (`id`) | Title and steps reviewed | Source confirmed (DN-9) | Reviewer (name or role) | Date |
|---|---|---|---|---|
| `burns` | Pending | Pending | | |
| `cuts` | Pending | Pending | | |
| `sprains` | Pending | Pending | | |

When a source is confirmed, add it as the guide's `source` field in `app.js`. Do not guess what the removed `[cite: 1]` markers referred to.

## Fixed safety copy (DE-2)

| String | Text | Reviewer (name or role) | Date |
|---|---|---|---|
| Emergency sentence | "If someone is badly hurt, or you are not sure, call 911 or your local emergency number." | | |
| Learning notice | "For student learning only. Not medical advice. Demo content." | | |
| Button label | "Call 911" | | |

## Diagrams (`docs/visual-diagrams-spec.md`)

**Owner:** Product. No diagrams have been added yet.

Before any diagram is merged to `main`: its guide's title and steps must be reviewed and logged above (AC-4.4), and the diagram and its alt text must be signed off by the content reviewer and logged here with creator and license (D6, DV-2, DV-6). A pull request that adds or changes a diagram file, its alt text or its `reviewedStepText` must name the reviewer and point to its row in this table (AC-4.3). Diagrams are drawn by a human illustrator or come from a reviewed CC0 or CC BY set; no AI-generated images and no stock photos (DV-2).

| Guide (`id`) | Step | File (`images/diagrams/...`) | Alt text | Creator | License | Attribution text (if required) | Reviewer (name or role) | Date |
|---|---|---|---|---|---|---|---|---|
