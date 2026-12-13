# Spec: Step-by-step first-aid instructions

**Product:** InstantAid, a first-aid quick guide for students learning first aid
**Status:** Ready for implementation
**Date:** 2026-12-12
**Related spec:** `docs/category-organization-spec.md` (approved)

## Sources

There is no product brief in the repo (`docs/brief.md` does not exist). This spec is based on:

- The InstantAid product context in `.claude/agents/product-manager.md`: student learning, demo data only, no diagnosis, triage or medical advice, and accessibility.
- The current app: `index.html`, `app.js` and `styles.css`.
- The approved category spec, `docs/category-organization-spec.md`. This spec keeps its decisions: the categories **Burns**, **Cuts and Wounds** and **Sprains and Strains**; the emergency banner and "Call 911" link visible in every state; no severity or triage features; no new guides.

## Decisions

These are settled and match the category spec.

| # | Decision |
|---|---|
| D1 | No new guides. This feature changes how the three existing guides (`burns`, `cuts`, `sprains`) are presented, not what they cover. |
| D2 | No medical or severity features: no severity levels, urgency badges, symptom checkers, decision trees, "when to see a doctor" rules or triage. |
| D3 | The emergency banner and "Call 911" link stay visible on every screen this feature adds, including the guide detail view. |
| D4 | Categories are the three from the category spec. The detail view shows the guide's category with the same text and style as its card and filter button. |
| D5 | Engineers and AI agents do not write or change medical instruction wording. The only text change engineering may make to steps is removing `[cite: 1]` markers. All other wording changes go through the content reviewer (see DN-7). |

## Product decisions (DN-1 to DN-10)

These were open questions. Product accepted the recommended answer for each one on 2026-12-12, and the acceptance criteria below are written to match.

| # | Question | Decision | Why |
|---|---|---|---|
| DN-1 | How are steps presented: all at once, or one at a time with Next/Back? | **All at once**, as a numbered list in the detail view. A one-at-a-time mode is out of scope for this version. | Students use the app to study and look things up. Seeing every step at once is faster to scan, easier to review and compare, works better with screen readers, and prints cleanly. A Next/Back flow looks like live coaching through a real emergency, which moves the app toward giving real-time medical direction. |
| DN-2 | Do guides open in a detail view? | **Yes.** The list shows a summary card per guide. Selecting it opens a detail view on the same page, addressed by a URL hash (`#guide/burns`). Browser Back returns to the list with the filter and search unchanged. | The list stays short and easy to scan. The detail view has room for the learning notice and the emergency line next to the steps. The hash gives working Back, a link to share with a study partner, and a single guide to print, without a framework or server. |
| DN-3 | Is there step progress indication? | **Numbering only.** Each step shows its number ("Step 1", "Step 2"), and the card and detail view show the total ("3 steps"). No progress bar, no "done" checkboxes, no completion tracking. | The `<ol>` already gives order and count, including to screen readers. Checkboxes or a progress bar suggest the user is carrying out treatment on a real person right now. |
| DN-4 | Are there images or illustrations? | **No images in this version.** | Medical illustrations need medical review, licensing and alt text, and injury images can be distressing. Revisit only with a reviewed, licensed set (see Follow-up). |
| DN-5 | Is print supported? | **Yes, as P2**: a print stylesheet so one guide prints cleanly from the detail view. The printout must include the learning notice and the emergency line. | Useful for study sheets and low cost (CSS only). Not required to ship. |
| DN-6 | Do steps get extra content, such as a "why this step" note per step? | **No.** Steps stay as a plain array of strings. | A "why" note is new medical content and would need review. It is a good idea for a later, reviewed content release (see Follow-up). |
| DN-7 | Who reviews medical wording? | **A named content reviewer with current first-aid qualifications** (for example, the course instructor or a certified first-aid trainer). They sign off on every guide's title and steps before release. Record the reviewer's name or role and the review date in `docs/content-review.md`. | Engineers, QA and AI agents can check that copy avoids diagnosis and advice, but cannot confirm it is correct first aid. |
| DN-8 | Does the content review block this feature from shipping? | **No for the code; yes for the flagged wording.** The feature can ship with the existing steps (with `[cite: 1]` removed). The wording flagged in the category spec follow-up ("Minor Burns", "Elevate the wound above the heart if possible") must be reviewed before the next content change, and before the app is shown to anyone outside the development team. | The detail view does not add new medical text, so it should not wait on content review. It does make the existing text more prominent, so the review must not be dropped. |
| DN-9 | Should each guide show its source? | **Yes, as P1, but only with a source the reviewer confirms.** Add an optional `source` field per guide, shown as "Source: ..." in the detail view. If the field is empty, show nothing. Do not guess what `[cite: 1]` referred to. | The leftover `[cite: 1]` markers suggest a source was used and then lost. Showing where study material came from is good practice, but a wrong citation is worse than none. |
| DN-10 | How does guide content point to emergency services without becoming triage? | **One fixed sentence, identical in every guide**, shown above the steps: "If someone is badly hurt, or you are not sure, call 911 or your local emergency number." No guide-specific conditions, thresholds or symptoms. | It points to help without asking the reader to assess the injury against criteria. Guide-specific rules ("call 911 if the burn is larger than...") are triage and are out of scope (D2). |

## Current state

- `app.js` holds three hard-coded guides. Each has `id`, `title`, `category` and `steps` (an array of 3 strings).
- All guides render at once as cards. Each card shows its category, title and every step in an `<ol>`. There is no detail view.
- Cards are rendered with `innerHTML` from unescaped strings (`app.js` lines 15-21).
- Step text contains leftover `[cite: 1]` markers (`app.js` lines 2-4). The banner also has them (`index.html` line 16).
- The banner says to call 911 in life-threatening situations and that the app does not replace professional medical advice. Nothing says the content is for learning only or is demo content.
- The category spec has been approved but may not be implemented yet. This spec works with either the old `Trauma` category or the new categories. It does not depend on the category filter being built.

## Goal

Let students study each first-aid guide as a clear, numbered sequence of steps on its own screen, with the learning notice and emergency information always beside it. The feature is a study aid. It must never read as instructions tailored to a real person's injury or as live coaching during an emergency.

## Priorities

| Priority | Item |
|---|---|
| P0 | Guide list shows a summary card per guide that opens a detail view (DN-2). |
| P0 | Detail view shows the title, category, step count and all steps as a numbered list (DN-1, DN-3). |
| P0 | Detail view shows the learning notice and the fixed emergency sentence (DN-10). The emergency banner and "Call 911" link stay visible. |
| P0 | Back to the list works with the on-screen button and browser Back, and keeps the filter and search. |
| P0 | Keyboard, screen reader and focus handling for opening and closing the detail view. |
| P0 | New and changed rendering code sets text safely (no unescaped `innerHTML`). |
| P0 | Remove `[cite: 1]` from all text users see. |
| P1 | Optional `source` line per guide, shown only when filled in by the reviewer (DN-9). |
| P1 | Content review log `docs/content-review.md` created, with the flagged wording listed for review (DN-7, DN-8). Owned by product, not engineering. |
| P2 | Print stylesheet for a single guide (DN-5). |

## User stories and acceptance criteria

### US-1: Choose a guide to study

As a student, I want to see a short list of guides and open one, so I can focus on one topic at a time.

- **AC-1.1** Each card in the list shows the guide's category, title and step count (for example "3 steps"). Cards no longer show the full steps.
- **AC-1.2** Each card has one control to open the guide: a link or button whose accessible name includes the guide title (for example "View steps: Minor Burns"). The whole card does not need to be clickable.
- **AC-1.3** The control works with the keyboard (Tab to reach, Enter to activate), has a visible focus outline, and is at least 44×44 CSS px.
- **AC-1.4** Search still matches title, category name and step text, ignoring case. A guide that matches only on step text still appears in the list, even though steps are not shown on the card.
- **AC-1.5** If the category filter exists, it keeps working as specified in the category spec.

### US-2: Read the steps in order

As a student, I want to see all the steps of a guide in order, so I can learn the sequence.

- **AC-2.1** Opening a guide shows a detail view with, from top to bottom: a "Back to all guides" control, the category label, the guide title as the page's main heading for that view, the learning notice (AC-3.1), the emergency sentence (AC-3.2), the step count, and the steps.
- **AC-2.2** Steps are an `<ol>`, one `<li>` per step, in the order they appear in `app.js`. Each step shows a visible label "Step N" where N starts at 1.
- **AC-2.3** All steps are visible at once. There are no Next/Back step controls, no hidden steps, no timers, and no checkboxes or "mark as done" controls.
- **AC-2.4** Step text is shown exactly as stored in `app.js`. No text users see contains `[cite: 1]` or any other `[cite: ...]` marker.
- **AC-2.5** Step text is at least 16px, and the line length stays readable (the current 500px max width is fine). At a 320px-wide viewport the page does not scroll sideways.
- **AC-2.6** At 200% browser zoom, all text in the detail view is readable without horizontal scrolling.

### US-3: Safety information is always beside the steps

As a student, I want to know this is learning material and where to get real help, every time I read a guide.

- **AC-3.1** The detail view shows the notice: "For student learning only. Not medical advice. Demo content." It is shown above the steps, not only at the bottom.
- **AC-3.2** The detail view shows the fixed sentence: "If someone is badly hurt, or you are not sure, call 911 or your local emergency number." The sentence is the same for every guide and is defined once in code, not per guide.
- **AC-3.3** The emergency banner and "Call 911" link in the header are visible in the list view, the detail view and the not-found state (AC-4.4).
- **AC-3.4** No text added by this feature (headings, labels, buttons, messages) tells the user what condition they have, how serious it is, or what to do for a specific person. See "Safety rules for instruction content".
- **AC-3.5** The notice and emergency sentence are not styled to look like steps (they are not inside the `<ol>` and not numbered).

### US-4: Move between the list and a guide

As a student, I want to go back to where I was in the list, so I can study the next guide.

- **AC-4.1** Opening a guide sets the URL hash to `#guide/<id>` (for example `#guide/burns`). Loading the page with that hash opens that guide directly.
- **AC-4.2** "Back to all guides" and browser Back both return to the list. The search text and selected category are the same as before the guide was opened.
- **AC-4.3** Focus: when the detail view opens, keyboard focus moves to the guide title heading (with `tabindex="-1"`). When returning to the list, focus moves to the control that opened that guide.
- **AC-4.4** If the hash names a guide that does not exist (for example `#guide/xyz`), show: "We couldn't find that guide." with a "Back to all guides" control. The wording must not sound clinical (not "Condition not found" or "Injury not recognised").
- **AC-4.5** The page `<title>` changes to include the guide title in the detail view (for example "Minor Burns - InstantAid") and changes back in the list view.
- **AC-4.6** Only the list or the detail view is shown at a time. The hidden view is not reachable by Tab or screen reader (use `hidden`, not only visual hiding).

#### Amendment for the About page (2026-12-12)

`docs/about-page-spec.md` (DA-1 to DA-12, accepted 2026-12-12) adds an About view at `#about`. It extends US-4 as follows. Everything else in this spec stands, and guide behaviour is unchanged.

- **AC-4.3:** the same focus rules apply to About: when it opens, focus moves to the "About InstantAid" heading (`tabindex="-1"`). When returning to the list, focus moves to the control that opened it (the "About InstantAid" footer link), as set out in the emergency spec's Amendment to DE-4.
- **AC-4.5:** the page `<title>` is "About - InstantAid" in the About view and changes back when leaving it.
- **AC-4.6:** only one of the list, guide detail, guide not-found and About views is shown at a time. Hidden views are not reachable by Tab or screen reader.
- **AC-4.1, AC-4.4:** only an exact `#about` opens About. `#guide/about` is a guide id that does not exist, so it shows the guide not-found view, and any other hash shows the list, as before.

### US-5: Source shown when known (P1)

As a student, I want to know where a guide's steps come from, so I can look up the original material.

- **AC-5.1** A guide may have an optional `source` string. If present, the detail view shows "Source: <source>" below the steps.
- **AC-5.2** If `source` is missing or empty, nothing is shown (no "Source: unknown" or empty label).
- **AC-5.3** Engineering does not fill in `source` values. Values come from the content reviewer.

### US-6: Print one guide (P2)

As a student, I want to print a guide as a study sheet.

- **AC-6.1** Printing from the detail view prints only that guide: title, category, learning notice, emergency sentence, steps and source (if any).
- **AC-6.2** The printout hides the search box, category filter and navigation controls, and includes the banner text, the text "Call 911" and the learning notice, as set out in `docs/emergency-911-spec.md` (DE-11, AC-7.1 to AC-7.4). It does not rely on color.
- **AC-6.3** No print button is required. Browser print is enough.

## Safety rules for instruction content

These apply to all text this feature shows, and to any later changes to guide content.

1. **Educational framing.** Guides are study material, written in general terms. Every detail view carries the learning notice (AC-3.1). Do not add text that suggests the app is for use during a real emergency, such as "Follow these steps now" or "Do this while you wait".
2. **No diagnosis.** Do not ask the user about symptoms or the injury, and do not change what is shown based on their answers. No text should say or suggest what condition someone has ("This looks like a second-degree burn").
3. **No personalized advice.** Steps are the same for everyone. No input (age, body part, size of injury, medications) changes the steps.
4. **Emergency pointer, not triage.** Use only the fixed sentence in AC-3.2. Do not add guide-specific conditions, measurements or symptom lists that decide whether to call for help. Do not rank, color or label guides or steps by danger or urgency.
5. **No severity words in new UI text.** Labels, headings and messages added by this feature must not use "Minor", "Severe", "Critical", "Urgent" or similar. (The existing title "Minor Burns" is a known issue for the content reviewer, DN-8.)
6. **Red is reserved.** Red stays for the emergency banner and "Call 911". Step numbers, the notice and the emergency sentence must not be styled as alarms (no flashing, no red step numbers).
7. **Wording changes need review.** Any change to a guide's title or steps, other than removing `[cite: ...]` markers, needs sign-off from the content reviewer (DN-7) before merge. Pull requests that change guide text must say who reviewed it.
8. **Demo data only.** No real patient stories, photos, case examples or names. Any example in future content must be clearly labeled as a made-up demo.

## Out of scope

- Adding new guides, or changing guide titles and steps beyond removing `[cite: 1]` (D1, D5).
- Severity levels, urgency badges, "when to see a doctor" rules, symptom checkers, decision trees or triage (D2).
- One-step-at-a-time mode, Next/Back step controls, timers (for example a "cool for 10 minutes" countdown), voice or audio read-out, and step checkboxes or completion tracking (DN-1, DN-3).
- Images, diagrams, video or animation (DN-4).
- "Why this step" notes, warnings per step, or other new per-step content (DN-6).
- Quizzes, flashcards or progress tracking for study.
- Guide-specific emergency criteria (DN-10).
- Accounts, favorites, history, analytics or saving state between visits. The URL hash for an open guide (or `#about`, per the Amendment for the About page) is the only state kept.
- A backend, API or database. Guides stay in `app.js`.
- Changing the emergency number, location-based numbers, or translation.
- Changes to the header banner or "Call 911" link. Their wording, styling and print behavior are owned by `docs/emergency-911-spec.md`. This spec only requires that both stay visible (AC-3.3).

## Notes for engineering and QA

- **Data shape.** Keep `steps` as an array of strings. The only new field is the optional `source` string (P1). Step count comes from `steps.length`; do not store it.
- **Escaping.** The detail view replaces the full-step cards, so the card rendering code will change. All new and changed rendering must set guide text with `textContent` (or a single escape helper), not by putting data into `innerHTML` strings. This includes the title, category, steps, source and the guide id read from the URL hash. The hash is user-controlled, so treat it as untrusted: look it up in the guides list and never insert it into the page directly.
- **Routing.** Listen to `hashchange` and render from the hash on load. Keep it in plain JavaScript; no router library is needed.
- **Fixed copy.** The learning notice and the emergency sentence each have one source, so they cannot drift between guides. Per `docs/emergency-911-spec.md` (Notes for engineering and QA), that source is a static element in `index.html`; `app.js` reads its `textContent` for the detail view instead of repeating the string.
- **Dependency on the category spec.** If the category filter is built first, AC-4.2 must keep its selection. If not, AC-4.2 applies only to search text. The detail view shows whatever `category` the guide has.
- **QA checklist.** Test every acceptance criterion above, plus:
  - Open each of the three guides from the list. Check step order and count against `app.js`.
  - Search for a word that appears only in a step (for example "elastic"). The matching guide appears, and opening it shows that step.
  - Load `#guide/burns` directly in a new tab. Load `#guide/xyz` and `#guide/<script>alert(1)</script>`. Neither runs script or shows raw HTML, and both show the not-found message.
  - Open a guide, use browser Back, and confirm search text and category are unchanged and focus is on the right control.
  - Keyboard-only use, a screen reader (heading announced on open, steps read as a numbered list), a 320px-wide viewport and 200% zoom.
  - The banner, "Call 911", learning notice and emergency sentence are present in every guide. The emergency sentence text is identical in all three.
  - No `[cite:` text anywhere on the page.
  - No "Minor", "Severe", "Critical" or "Urgent" in any UI text added by this feature.
  - (P2) Print preview of one guide matches AC-6.1 and AC-6.2.

## Follow-up (not part of this feature)

- **Content review.** The content reviewer should review all three guides, starting with the wording flagged in the category spec ("Minor Burns", "Elevate the wound above the heart if possible"), confirm a source for each guide (DN-9), and record the result in `docs/content-review.md`.
- **Reviewed learning notes.** After content review, consider "why this step" notes as study aids (DN-6), written and signed off by the reviewer.
- **Illustrations.** Consider simple, non-graphic, licensed diagrams with alt text, only after content review (DN-4).
- **Practice mode.** If students ask for a one-step-at-a-time study mode, specify it separately as a clearly labeled "practice" or "quiz" feature for study, not as an emergency walkthrough (DN-1).
