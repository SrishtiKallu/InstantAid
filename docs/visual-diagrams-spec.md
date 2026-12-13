# Spec: Visual diagrams for first-aid steps

**Product:** InstantAid, a first-aid quick guide for students learning first aid
**Status:** Ready for implementation
**Date:** 2026-12-12
**Related specs:** `docs/category-organization-spec.md` (approved), `docs/step-by-step-instructions-spec.md` (approved)

## Sources

There is no product brief in the repo (`docs/brief.md` does not exist). This spec is based on:

- The InstantAid product context in `.claude/agents/product-manager.md`: student learning, demo data only, no diagnosis, triage or medical advice, and accessibility.
- The current app: `index.html`, `app.js` and `styles.css`.
- The approved category spec, `docs/category-organization-spec.md`.
- The approved step-by-step spec, `docs/step-by-step-instructions-spec.md`. That spec decided **no images in this version** (DN-4) and listed diagrams as a follow-up "only after content review", meaning simple, non-graphic, licensed diagrams with alt text. This spec is that follow-up. It does not overturn DN-4 for the step-by-step release. It defines how diagrams are added afterwards, and which parts are gated on content review.

## Decisions

These are settled. They carry over from the two approved specs.

| # | Decision |
|---|---|
| D1 | No new guides. Diagrams illustrate the three existing guides (`burns`, `cuts`, `sprains`). They do not add topics. |
| D2 | No medical or severity features: no severity levels, urgency badges, symptom checkers, decision trees, "when to see a doctor" rules or triage. This includes visual versions of these, such as "right vs. wrong" pictures, color-coded danger, or pictures showing how bad an injury looks. |
| D3 | The emergency banner and "Call 911" link stay visible on every screen, including a detail view that shows diagrams. |
| D4 | Categories stay **Burns**, **Cuts and Wounds** and **Sprains and Strains**. Diagrams do not change categories, filtering or search. |
| D5 | Engineers and AI agents do not write or change medical content. For this feature, medical content includes the diagrams themselves, what they show, and their alt text. |
| D6 | The content reviewer (DN-7 in the step-by-step spec) signs off on every diagram and its alt text before it is merged to `main`. The sign-off is recorded in `docs/content-review.md`. |
| D7 | **Diagrams illustrate the reviewed step text and never add to it.** A diagram may only show what its step already says. If a diagram shows an action, object, amount, time, position or warning that the step text does not contain, it is rejected. Step text is always the primary content, and every step must make full sense without its diagram. |
| D8 | The learning notice is exactly: "For student learning only. Not medical advice. Demo content." This feature adds no new notice. It relies on the notice the detail view already shows (step-by-step spec AC-3.1). |

## Dependencies and release gating

This feature has two phases. Phase A can be built now. Phase B is gated.

**Depends on:**

1. **The step-by-step detail view** (step-by-step spec P0 items) must be built. Diagrams appear only in the detail view, so there is nowhere to show them until it exists.
2. **Content review** (step-by-step spec DN-7, DN-8) must have happened for a guide before any diagram for that guide is merged. That means: a named content reviewer exists, `docs/content-review.md` exists, and that guide's title and steps (including the flagged wording "Minor Burns" and "Elevate the wound above the heart if possible") have been reviewed and logged.

| Phase | What | Can start | Can merge to `main` |
|---|---|---|---|
| A: diagram support (no medical content) | Optional diagram data per guide, validation, rendering inside the step, hiding missing or broken diagrams, layout at 320px and 200% zoom, print and high-contrast CSS, the "reviewed step text" check (DV-10), a diagrams table template in `docs/content-review.md`. | Now. Can be built alongside or after the detail view. | Yes, once the detail view is merged. With no diagram data, the app looks and behaves exactly as the step-by-step spec describes, so users see no change. |
| B: diagram content | Commissioning or sourcing the drawings, writing alt text, attaching diagrams to steps, credits. | Drawings can be briefed and drafted once DV-1, DV-2, DV-5, DV-8 are decided, using this spec's safety rules as the brief. | Only after: (1) Phase A is merged, (2) the guide's text has been reviewed and logged, (3) each diagram and its alt text has been signed off and logged with its license. |

Phase A is tested with a temporary, non-medical test image (see "Notes for engineering and QA"). That test image is never merged into the guide data on `main`.

## Product decisions (DV-1 to DV-11)

These were open questions. Product accepted the recommended answer for each one on 2026-12-12, and the acceptance criteria below are written to match.

| # | Question | Decision | Why |
|---|---|---|---|
| DV-1 | What style should diagrams use: photos, realistic illustrations, or simple line drawings? | **Simple, non-graphic line illustrations only.** Dark lines on a transparent background, flat, at most one neutral accent color (not red, orange or green). No photos, no realistic shading, no 3D renders. | Line drawings show an action without showing an injury, are easy to check against the step text, and work in print and high contrast. Photos risk showing real people or real injuries, and look like real case material instead of study aids. |
| DV-2 | Who creates the diagrams, and how are they licensed? | **Original drawings by a human illustrator (for example a student designer), with rights assigned to the project or released as CC0.** An existing openly licensed set (CC0 or CC BY) is acceptable if the reviewer confirms it matches the step text. **No AI-generated images and no stock photos.** Product owns the license record. If a license requires attribution, show a small "Illustration: <credit>" line under that diagram. | The reviewer must be able to trust what is drawn, and the project must be able to prove it may use each file. AI-generated images can contain wrong details and have unclear licensing, and D5 says AI agents do not create medical content. CC0 or assigned rights avoids attribution text cluttering the steps. |
| DV-3 | One diagram per step, or one per guide? Where do they appear? | **Optional, at most one diagram per step.** Not every step needs one. Diagrams appear only in the guide detail view, inside the step they illustrate, after its text. **No diagrams on list cards, and no single overview diagram per guide.** | A per-step diagram can be checked against one sentence. A per-guide overview tends to merge steps and imply a sequence or detail the text does not state. Keeping images off the cards keeps the list short and scannable (step-by-step spec AC-1.1). |
| DV-4 | What file format, and where are files hosted? | **SVG, stored locally in `images/diagrams/`, shown with an `<img>` element.** PNG only if a drawing cannot be made as SVG, at twice display size. No external CDN, no hotlinking, no `data:` URIs. Size limit 50 KB per SVG, 150 KB per PNG. SVG files contain no script, no event attributes, no `<foreignObject>`, no external links or fonts, and no `<text>` elements. | SVG stays sharp at any zoom and prints well. Local files work offline and from `file://`, make no third-party requests, and keep every file in code review. Loading SVG through `<img>` stops any script inside it from running. |
| DV-5 | Can diagrams contain words, numbers, arrows or symbols? | **No words, numbers, measurements, clocks, timers, labels or brand names inside a diagram. Arrows only to show a movement the step text names.** No ticks, crosses, "do / don't" pairs, or warning symbols. | Text and numbers in an image are new instructions that are hard to review, cannot be searched or translated, and are invisible to screen readers. A "10 cm" label or a clock face would add detail the step may not contain (D7). Do/don't pairs and warning symbols act as severity cues (D2). |
| DV-6 | Who writes alt text and long descriptions? | **Alt text is medical wording, so the content reviewer writes or approves it.** A person on the product team (not an engineer and not an AI agent) may draft it, using only actions and objects named in the step text. Keep it short (150 characters or fewer). **No long descriptions.** | Alt text describing a medical action is part of the instructions screen reader users hear, so it needs the same review as step text. If a diagram needs a long description to be understood, it contains more than the step text says, which breaks D7, so the fix is a simpler diagram, not a longer description. |
| DV-7 | What shows when a step has no diagram, or a diagram file fails to load? | **Nothing.** No placeholder, empty box, "image coming soon" text or broken-image icon. The step shows exactly as it does without diagrams. A failed or invalid diagram is removed from the page and a console warning is logged. | Steps must stand on their own (D7). A placeholder suggests something important is missing, and a broken-image icon looks like an error in safety content. |
| DV-8 | How do we avoid distressing imagery? | **Diagrams never depict an injury.** No blood, wounds, burns, blisters, swelling, bruising, broken skin, bones or pain expressions, not even stylized. Show only hands, objects and plain outlines of body parts with nothing drawn on them. No faces, no identifiable people, no children, no real people. | Students may have had injuries themselves or be anxious about them. Showing the action without the injury is enough to support the text, and also avoids pictures that could be read as "this is what your injury looks like" (diagnosis). |
| DV-9 | How do diagrams behave with dark mode, high contrast, print and zoom? | **Show each diagram on a fixed light panel** (white background, thin neutral border) so it stays readable in any theme. The app has no dark mode today; if one is added later, keep the light panel and do not invert or filter the image. In Windows high contrast (`forced-colors`), the diagram must stay visible. In print, the diagram prints with its step, is not split across pages, and is readable in black and white. Diagrams scale down with the layout at 320px and 200% zoom; no horizontal scrolling. No click-to-zoom or lightbox. | A light panel avoids shipping two versions of every drawing and avoids CSS inversion making a drawing misleading. Print and zoom are already study use cases in the step-by-step spec (AC-2.5, AC-2.6, DN-5). |
| DV-10 | What happens if a step's text changes after its diagram was approved? | **The diagram stops showing until it is reviewed again.** Each diagram entry stores the exact step text it was approved for (`reviewedStepText`). If that no longer matches the current step text, the diagram is not shown and a console warning is logged. | Diagram approval is tied to specific wording (D7). Without a check, a text fix by the reviewer could leave an old diagram showing something the step no longer says. Hiding it is safe because steps stand on their own. |
| DV-11 | Can any of this ship before content review? | **Phase A code can merge after the detail view, before content review**, because with no diagram data users see no change. **No diagram file or alt text merges until its guide's text and the diagram itself are reviewed and logged.** | Building support early does not add medical content. Gating the content keeps the step-by-step spec's DN-4 promise: images only after review. |

## Current state

- There are no images anywhere in the app: no `images/` folder, no `<img>` elements, and no image references in `app.js`.
- `app.js` holds three hard-coded guides with `id`, `title`, `category` and `steps` (an array of 3 strings). Step text still has `[cite: 1]` markers, and the category is still `Trauma`.
- All guides render at once as cards using `innerHTML` with unescaped strings (`app.js` lines 15-21). The detail view from the step-by-step spec is approved but not built yet.
- `styles.css` has no media queries: no dark mode, no print stylesheet, no `forced-colors` handling. The page width is capped at 500px.
- `docs/content-review.md` does not exist yet, and no content reviewer is recorded.
- The step-by-step spec says no images in its version (DN-4) and keeps `steps` as a plain array of strings (DN-6).

## Goal

Help students remember each step by showing an optional simple line drawing next to the step text in the guide detail view. Every diagram shows only what its reviewed step text already says, shows no injury, and is reviewed and licensed before release. The diagrams are a study aid. They must never read as a picture of the user's own injury, a severity guide, or new instructions.

## Priorities

| Priority | Phase | Item |
|---|---|---|
| P0 | A | Optional `diagrams` data per guide, keyed by step number, with validation (DV-3, DV-4). `steps` stays an array of strings. |
| P0 | A | A valid diagram renders inside its step in the detail view only, with alt text, size attributes and a local path (DV-3, DV-4, DV-6). |
| P0 | A | Missing, invalid or broken diagrams show nothing; steps are unchanged (DV-7). |
| P0 | A | The `reviewedStepText` check hides a diagram whose step text has changed (DV-10). |
| P0 | A | Layout: 320px viewport and 200% zoom with no horizontal scrolling; banner, "Call 911", learning notice and emergency sentence unchanged (DV-9). |
| P0 | A | Safe rendering: elements built with DOM methods, no `innerHTML` with data, image paths only from the allowlisted folder, no external requests (DV-4). |
| P0 | B | Every diagram and its alt text is signed off by the content reviewer and logged with license and creator before merge (D6, DV-2, DV-6, DV-11). |
| P1 | A | `docs/content-review.md` gets a diagrams table (owned by product). |
| P1 | A | Diagrams stay visible in `forced-colors` mode, on a light panel (DV-9). |
| P1 | A | Attribution line under a diagram when its license requires it (DV-2). |
| P1 | A | Print: diagrams print with their step, unsplit and readable in black and white. Applies only once the step-by-step print stylesheet (its P2) exists (DV-9). |
| P2 | A | Dark-mode readiness: if dark mode is added, diagrams keep the light panel and are not inverted (DV-9). |

## User stories and acceptance criteria

### US-1: See a diagram next to a step

As a student, I want a simple drawing next to a step, so I can picture the step and remember it.

- **AC-1.1** Diagrams appear only in the guide detail view. They never appear on list cards, in the no-results message, or in the "We couldn't find that guide." state.
- **AC-1.2** A diagram appears inside the `<li>` of the step it illustrates, after that step's "Step N" label and text. The step label and text are unchanged.
- **AC-1.3** A step has at most one diagram. A step with no diagram looks exactly as it does in the step-by-step spec.
- **AC-1.4** The diagram is an `<img>` whose `src` is a relative path under `images/diagrams/`, with `alt`, `width` and `height` attributes from the data, and `loading="lazy"`.
- **AC-1.5** The diagram sits on a light panel (white background, thin neutral border). It is not red, and is not styled as an alert or warning.
- **AC-1.6** The diagram is not interactive: no link, no tab stop, no hover effect, no click-to-zoom, no lightbox, no animation.
- **AC-1.7** The detail view order from step-by-step spec AC-2.1 is unchanged. The learning notice "For student learning only. Not medical advice. Demo content." and the emergency sentence remain above the steps. The emergency banner and "Call 911" link remain visible.
- **AC-1.8** No visible caption is added, except an attribution line ("Illustration: <credit>") when the license requires it (DV-2). Attribution text comes from the data and is set with `textContent`.

### US-2: Use diagrams without seeing them

As a student using a screen reader, I want to know what each diagram shows, so I get the same information as sighted students.

- **AC-2.1** Every rendered diagram has non-empty alt text from the data. A diagram entry with missing or empty `alt` is not rendered, and a console warning is logged.
- **AC-2.2** Alt text is 150 characters or fewer and does not start with "Image of", "Picture of" or "Diagram of".
- **AC-2.3** Alt text names only actions and objects that appear in the step text (checked by the content reviewer, D6).
- **AC-2.4** There are no long descriptions: no `aria-describedby`, `longdesc`, hidden text or extra notes attached to diagrams.
- **AC-2.5** A screen reader still announces the steps as a numbered list with the correct count, and reads each step's text before its diagram's alt text.

### US-3: Steps work when a diagram is missing

As a student, I want every step to make sense on its own, so a missing picture never leaves a gap.

- **AC-3.1** A step with no diagram entry shows no placeholder, empty box, "coming soon" text or broken-image icon.
- **AC-3.2** If a diagram file fails to load (for example a 404), the diagram and its panel are removed from the page. No broken-image icon and no visible error appear. A console warning is logged.
- **AC-3.3** An invalid diagram entry is not rendered and logs a console warning. Invalid means any of: `step` is not a whole number from 1 to the guide's step count; `src` does not match `images/diagrams/<lowercase-name>.svg` or `.png`; `src` is an absolute or external URL or a `data:` URI; `alt` is missing or empty; `width` or `height` is missing; more than one entry for the same step (render none for that step).
- **AC-3.4** With no `diagrams` data on any guide, the app looks and behaves exactly as the step-by-step spec describes.

### US-4: Only reviewed diagrams are shown

As the product team, we want every diagram shown to match reviewed step text, so a picture can never add or contradict instructions.

- **AC-4.1** Each diagram entry has a `reviewedStepText` string. The diagram renders only if `reviewedStepText` exactly matches the current text of that step (as displayed, after `[cite: ...]` removal). If it does not match, the diagram is not rendered and a console warning names the guide id and step number.
- **AC-4.2** Every diagram on `main` has a row in the diagrams table of `docs/content-review.md` with: guide id, step number, file name, alt text, creator, license, attribution text (if any), reviewer name or role, and review date.
- **AC-4.3** A pull request that adds or changes a diagram file, its alt text or its `reviewedStepText` names the reviewer and points to the matching row in `docs/content-review.md`. Code review blocks the PR if either is missing.
- **AC-4.4** No diagram for a guide is merged until that guide's title and steps have been reviewed and logged (step-by-step spec DN-7, DN-8).
- **AC-4.5** Search is unchanged: it matches title, category and step text only. Alt text and attribution are not searched.

### US-5: Print a guide with its diagrams (P1)

As a student, I want printed study sheets to include the diagrams.

- **AC-5.1** Applies only once the step-by-step print stylesheet (its US-6) exists.
- **AC-5.2** Each diagram prints directly after its step text and is not split across pages.
- **AC-5.3** Diagrams are readable when printed in black and white.
- **AC-5.4** The printout still includes the banner text, the text "Call 911" and the learning notice, as set out in `docs/emergency-911-spec.md` (DE-11, AC-7.1 to AC-7.4) and step-by-step spec AC-6.1 and AC-6.2.

### US-6: Diagrams in display and zoom modes

As a student with different display settings, I want diagrams to stay readable.

- **AC-6.1** At a 320px-wide viewport and at 200% browser zoom, diagrams scale down to fit the step column, keep their aspect ratio, and cause no horizontal scrolling.
- **AC-6.2** (P1) In Windows high contrast (`forced-colors: active`), each diagram stays visible against its panel.
- **AC-6.3** (P2) If a dark theme is added later, diagrams keep the light panel and are not inverted, recolored or filtered.

## Safety rules for diagrams

These rules are also the brief for whoever draws the diagrams. They apply to every diagram and its alt text, now and in later changes.

1. **Illustrate, never add.** A diagram shows only what its step text says (D7). No extra steps, positions, amounts, times, objects or warnings. If the drawing needs explaining, simplify the drawing.
2. **No injuries.** Do not draw blood, wounds, burns, blisters, swelling, bruising, broken skin, bones or pain. Draw hands, objects and plain outlines of body parts with nothing drawn on them (DV-8).
3. **No real or identifiable people.** No photos, no faces, no children, no real patients or cases. Figures are generic outlines (DV-8; demo data only).
4. **No words or numbers in the image.** No labels, measurements, clocks, timers, brand names or product packaging. Arrows only for a movement the step names (DV-5).
5. **No severity or right/wrong cues.** No ticks, crosses, "do / don't" pairs, warning triangles, or color coding of danger. Red stays reserved for the emergency banner and "Call 911".
6. **Simple style.** Line drawings, dark lines, at most one neutral accent color, no realistic shading, no animation (DV-1).
7. **Created and checked by qualified people.** Drawings come from a human illustrator or a reviewed openly licensed set, not from AI image tools or engineers. Alt text is written or approved by the content reviewer (DV-2, DV-6).
8. **Every change is reviewed.** A new diagram, a changed drawing, changed alt text, or a change to the step it illustrates needs content reviewer sign-off before merge (D6, DV-10).
9. **Licensed and recorded.** Every file has a known creator and license recorded in `docs/content-review.md` before merge (DV-2).
10. **Study framing stays.** Diagrams do not change or remove the learning notice, the emergency sentence, the banner or "Call 911", and no diagram-related text suggests use during a real emergency.

## Out of scope

- Images in the step-by-step release itself (its DN-4 stands for that release).
- New guides, new steps, or changes to guide titles and step wording (D1, D5).
- Photos, realistic or 3D illustrations, video, GIFs or animation (DV-1).
- Diagrams or thumbnails on list cards, per-guide overview diagrams, or more than one diagram per step (DV-3).
- Click-to-zoom, lightbox, galleries, or image carousels (DV-9).
- Long descriptions, "why this step" notes, or other new per-step text (DV-6; step-by-step DN-6).
- Labels, measurements, timers or text inside diagrams (DV-5).
- "Right vs. wrong" comparisons, severity pictures, or any picture of an injury (D2, DV-8).
- AI-generated images (DV-2).
- External image hosting, CDNs or third-party requests (DV-4).
- Separate dark-mode versions of drawings, and building a dark mode (DV-9).
- Translating alt text, or diagrams per locale.
- Searching alt text (AC-4.5).
- A backend, API or database. Diagram data stays in `app.js`; files stay in `images/diagrams/`.

## Notes for engineering and QA

- **Data shape.** Keep `steps` as an array of strings (step-by-step DN-6). Add an optional `diagrams` array to a guide. `step` is 1-based to match the visible "Step N" label. Example shape (values in angle brackets come from the content reviewer, not engineering):

  ```js
  {
    id: 'burns',
    title: '...',
    category: 'Burns',
    steps: ['...', '...', '...'],
    diagrams: [
      {
        step: 1,
        src: 'images/diagrams/burns-step-1.svg',
        width: 320,
        height: 240,
        alt: '<alt text from content reviewer>',
        reviewedStepText: '<exact step 1 text the reviewer approved>',
        credit: '' // attribution text only if the license requires it
      }
    ]
  }
  ```

- **Rendering.** Build the `<img>` (and its panel) with `document.createElement`, and set `src`, `alt`, `width`, `height` and the credit line as properties or with `textContent`. Never put diagram data into an `innerHTML` string. Check `src` against an allowlist pattern such as `^images/diagrams/[a-z0-9-]+\.(svg|png)$` before rendering. Nothing from the URL hash ever reaches `src`.
- **Failure handling.** Attach an `error` listener to each `<img>` that removes its panel and logs a warning. Validate entries before rendering (AC-3.3) and warn on any invalid one, so problems show up in review and testing.
- **Reviewed-text check.** Compare `reviewedStepText` with the displayed step text (after removing `[cite: ...]`) using exact string equality (AC-4.1). Do not "fix up" either string to make them match.
- **SVG files.** Load SVG only through `<img>`, never inline it, and never use `<object>`, `<embed>` or `<iframe>`. In PR review, check each SVG file has no `<script>`, no `on...` attributes, no `<foreignObject>`, no `href` or `xlink:href` pointing outside the file, no `@import` or web fonts, and no `<text>` elements. Keep files under the size limits in DV-4.
- **CSS.** Panel: white background, thin neutral border, `max-width: 100%`, `height: auto`. Use `break-inside: avoid` in print. Check visibility under `@media (forced-colors: active)`. Do not apply `filter` or `invert` to diagrams.
- **Testing Phase A without medical content.** On the PR branch, QA uses a temporary test image that is clearly not first aid (for example a plain grey rectangle with alt "Test placeholder"), attached to a guide step with a matching `reviewedStepText`. Also add temporary entries that are invalid on purpose (bad path, external URL, missing alt, step 0, step 4, duplicate step, wrong `reviewedStepText`, a path to a missing file). **All test entries and test images are removed before merge.** Code review confirms `main` has no diagram data and no files in `images/diagrams/` until Phase B.
- **QA checklist.** Test every acceptance criterion above, plus:
  - With no diagram data, compare the detail view against the step-by-step spec: nothing changed.
  - With the test image: it appears only in the detail view, inside the correct step, after the text; never on cards or the not-found page.
  - Each invalid test entry renders nothing and logs a warning. A missing file shows no broken-image icon.
  - Change one character of the step text: the test diagram disappears and a warning names the guide and step.
  - Browser network panel shows no requests outside the app's own origin or folder.
  - Load `#guide/<script>alert(1)</script>` and confirm nothing runs and no image is requested.
  - Keyboard: diagrams add no tab stops. Screen reader: steps announced as a numbered list with the right count, step text before alt text.
  - 320px viewport and 200% zoom: no horizontal scrolling. High contrast mode: test image visible.
  - (P1, once print exists) Print preview: image after its step, not split, notice and emergency text present.
  - Banner, "Call 911", learning notice and emergency sentence present in every state.
  - Phase B only: every diagram on `main` has a complete row in `docs/content-review.md` (AC-4.2), and a manual check against the safety rules for diagrams (no injury drawn, no text or numbers in the image, no red, nothing beyond the step text).

## Follow-up (not part of this feature)

- **Content review first.** The reviewer reviews all three guides, including the flagged wording ("Minor Burns", "Elevate the wound above the heart if possible"), and creates `docs/content-review.md`. This unblocks Phase B for each guide.
- **Illustrator brief.** Once DV-1, DV-2, DV-5 and DV-8 are decided, product sends the "Safety rules for diagrams" section, the reviewed step text for each step, and the format limits in DV-4 to the illustrator.
- **Pilot one guide.** Consider releasing diagrams for one guide first, then collecting student feedback on whether they help before drawing the rest.
- **Later reviewed content.** If "why this step" notes (step-by-step DN-6) are added later, they get no diagrams of their own unless specified and reviewed separately.
