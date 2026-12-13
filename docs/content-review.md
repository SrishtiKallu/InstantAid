# Content review log

**Owner:** Product
**Required by:** `docs/step-by-step-instructions-spec.md` (DN-7, DN-8, DN-9), `docs/emergency-911-spec.md` (DE-2), `docs/about-page-spec.md` (DA-8, DA-9)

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

## About page (`docs/about-page-spec.md`, DA-8)

All About text in `index.html` (`#about-view` and the footer link) is the draft wording from the spec. It must be signed off below before the app is shown outside the development team (DA-9). A pull request that changes About text must name who approved it and point to its row here. When guide sources are confirmed above, the "About the content" sentence on sources must be updated in the same change (DA-10).

| Section | Text location | Signed off by (role) | Also confirmed by (role) | Reviewer (name or role) | Date | Outcome |
|---|---|---|---|---|---|---|
| Heading "About InstantAid" and footer link label | `#about-title`, `.about-link` | Product | | | | Pending |
| "What InstantAid is" | `#about-view` | Product | | | | Pending |
| "A student learning project" | `#about-view` | Product | | | | Pending |
| "Not medical advice" | `#about-view` | Product | Course instructor or school's responsible person, before release outside the team | | | Pending |
| "About the content" | `#about-view` | Product | Content reviewer, confirming the review-status and sources claims are accurate | | | Pending |
| "Your privacy" (P1) | `#about-view` | Product | Engineering, confirming each statement is true of the code (AC-6.2) | | | Pending |

## Diagrams (`docs/visual-diagrams-spec.md`)

**Owner:** Product. No diagrams have been added yet.

Before any diagram is merged to `main`: its guide's title and steps must be reviewed and logged above (AC-4.4), and the diagram and its alt text must be signed off by the content reviewer and logged here with creator and license (D6, DV-2, DV-6). A pull request that adds or changes a diagram file, its alt text or its `reviewedStepText` must name the reviewer and point to its row in this table (AC-4.3). Diagrams are drawn by a human illustrator or come from a reviewed CC0 or CC BY set; no AI-generated images and no stock photos (DV-2).

| Guide (`id`) | Step | File (`images/diagrams/...`) | Alt text | Creator | License | Attribution text (if required) | Reviewer (name or role) | Date |
|---|---|---|---|---|---|---|---|---|
