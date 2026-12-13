# Spec: Emergency 911 button and safety disclaimer

**Product:** InstantAid, a first-aid quick guide for students learning first aid
**Status:** Ready for implementation
**Date:** 2026-12-12
**Related specs:** `docs/category-organization-spec.md` (approved), `docs/step-by-step-instructions-spec.md` (approved), `docs/visual-diagrams-spec.md` (approved)

## Sources

There is no product brief in the repo (`docs/brief.md` does not exist). This spec is based on:

- The InstantAid product context in `.claude/agents/product-manager.md`: student learning, demo data only, no diagnosis, triage or medical advice, and accessibility.
- The current app: `index.html`, `app.js` and `styles.css`.
- The three approved specs listed above. They said the emergency banner and "Call 911" link must stay visible in every state, and limited changes to them to removing `[cite: 1]` and adding the learning notice. **This spec now owns the banner, the "Call 911" link and the learning notice.** It keeps every guarantee the earlier specs made about them. The section "Changes to approved specs" lists exactly what changes.

## Decisions

These are settled. They carry over from the approved specs.

| # | Decision |
|---|---|
| D1 | No new guides. This feature does not add, remove or reword guides. |
| D2 | No medical or severity features: no severity levels, urgency badges, symptom checkers, decision trees, "when to see a doctor" rules or triage. That includes any "Is this an emergency?" check before showing the call button. |
| D3 | The emergency banner and "Call 911" link are present and visible in every state: list, any filter or search, no-results, guide detail view, guide not-found, About view (Amendment for the About page) and print. |
| D4 | The learning notice is exactly: "For student learning only. Not medical advice. Demo content." (category spec AC-4.2, step-by-step spec AC-3.1, diagrams spec D8). |
| D5 | The emergency sentence is exactly: "If someone is badly hurt, or you are not sure, call 911 or your local emergency number." (step-by-step spec DN-10). It contains no guide-specific conditions. |
| D6 | Red is reserved for the emergency banner and the "Call 911" link. |
| D7 | Engineers and AI agents do not write or change medical or safety wording. The content reviewer (step-by-step spec DN-7) signs off, and the sign-off is recorded in `docs/content-review.md`. |
| D8 | The emergency number is 911, which assumes the US. Changing the number, and location-based numbers, are out of scope. |

## Product decisions (DE-1 to DE-13)

These were open questions. Product accepted the recommended answer for each one on 2026-12-12, and the acceptance criteria below are written to match.

| # | Question | Decision | Why |
|---|---|---|---|
| DE-1 | What should the banner and button say? | **Button:** keep "Call 911" exactly. **Banner:** "**Emergency:** If someone is badly hurt, or you are not sure, call 911 or your local emergency number." This uses the D5 sentence word for word after a bold "Emergency:" label. Drop "Call 911 immediately in life-threatening situations" and "This app does not replace professional medical advice". The learning notice ("Not medical advice") covers the second sentence and is shown in every view (DE-3). | Today the app has two emergency thresholds: the banner says "life-threatening situations" and the guides say "badly hurt, or you are not sure". "Life-threatening" asks a student to judge how serious an injury is, which is a small act of triage, and a stressed reader may decide too low. One sentence everywhere means nothing can contradict it. "Call 911" is short, clear and matches the link's target. |
| DE-2 | Who approves this wording: is it legal copy, medical copy or both? | **Both, split by string.** The **emergency sentence** is safety copy that tells people when to call for help. It is treated as medical wording: the content reviewer (DN-7) signs it off. The **learning notice** is disclaimer or legal copy: product signs it off, and if the app will be shown outside the development team (for example to a class), the course instructor or the school's responsible person also confirms it is enough. The **button label** "Call 911" is signed off by product. All three sign-offs are logged in `docs/content-review.md` with name or role and date. | Engineers and AI agents can check that copy avoids diagnosis and advice, but cannot confirm that the emergency guidance is sound or that the disclaimer is adequate for the setting. Splitting by string makes it clear who to ask when a change is proposed. |
| DE-3 | Where does the learning notice live, so it is not duplicated inconsistently? | **One source string, shown exactly once in each view, outside the red banner.** List view (covering all filter, search and no-results states): once, at the top of the main area above the guides. Detail view: once, in the position step-by-step AC-2.1 already gives it (after the title, before the emergency sentence). Not-found view: once, under the message. Never inside the header, the red banner or the "Call 911" link. | It meets category AC-4.2 and step-by-step AC-3.1 without changing them. In the detail view, focus moves to the title (step-by-step AC-4.3), so a screen reader user reading on from the title hears the notice. A single copy in the header would be skipped. Keeping "Demo content" away from the red banner stops anyone reading the call button as a demo (DE-5). |
| DE-4 | Should the header (banner and button) be sticky while scrolling? Including at 320px and 200% zoom? | **Not sticky.** The header stays at the top of the page in normal flow. "Visible in every state" (D3) means rendered, visible at the top of each view without any interaction, never collapsed, hidden or dismissed. It does not mean fixed to the screen while scrolling. When the view changes from the list to a guide or the not-found view, the header is at the top of the page again. Returning to the list keeps focus on the originating guide card instead (see "Amendment to DE-4" below). | At 320px wide or 200% zoom, a sticky header with the title, button and a two-line banner would cover a third or more of the screen. That hurts reading, can hide focused elements (WCAG 2.4.11, focus not obscured) and breaks reflow. Guides are short, and the detail view repeats the emergency sentence next to the steps (DE-1), so help is never far away. |
| DE-5 | In a learning app with demo content, should the call button be real or a demo? | **Real.** It stays a working `tel:911` link. It is never a fake, a mock dialer, a disabled button or a "this is a demo" popup. "Demo content" applies to the guides only, and the notice is kept visually apart from the button (DE-3). | Someone in a real emergency may open any first-aid page. A button that looks like it calls 911 but does nothing is the most dangerous possible outcome. A real link costs little, and DE-7 covers accidental taps. |
| DE-6 | What happens on desktops and devices that cannot make calls? | **Keep the same `tel:911` link on every device. No device detection, no fallback popup, no fake dialer, no "copy number" control.** The number is always readable as text: the button says "Call 911" and the banner sentence says "call 911 or your local emergency number". | Desktop browsers handle `tel:` in different ways (a calling app, a "choose an app" prompt, or nothing). Detecting "can this device call?" is unreliable and could hide the button on a phone that can call. Because the number is printed as text, a desktop user still knows what to dial on another phone. |
| DE-7 | Should the app ask "Are you sure?" before dialing? | **No in-app confirmation.** Reduce accidental taps by design instead: a 44×44px or larger target, space around it, no JavaScript on the link, nothing that triggers it automatically. Common mobile browsers already show the dialer or a system prompt with the number before a call is placed, and QA confirms this on the target devices (see Notes). | A confirmation adds a step and a delay for someone in a real emergency, and a stressed user may dismiss it by mistake. The phone's own dialer or prompt already gives a chance to cancel. Our extra dialog would duplicate it and could hide it. |
| DE-8 | What about users outside the US? | **Keep "Call 911" and `tel:911`. The banner and detail sentence add "or your local emergency number" (already in D5). Do not list other countries' numbers, guess the user's location, or claim 911 works abroad.** Record the US assumption in the app's README or docs. | Listing a few numbers suggests the list is complete and correct, and needs upkeep. Geolocation raises privacy and accuracy problems. Local numbers stay out of scope (D8). The generic wording points everyone else to the right action. |
| DE-9 | Can the banner be dismissed or collapsed? | **No.** No close button, no "don't show again", no collapse, and no saved preference in `localStorage` or cookies. The same applies to the learning notice and the "Call 911" link. | These are the app's main safety elements, and D3 requires them in every state. A dismissed banner would stay hidden for the next reader on a shared or classroom device. |
| DE-10 | How should screen readers handle the banner without being noisy? | **Plain static text in the header. No `role="alert"`, no `aria-live`, no announcing it on load or on view changes.** The banner is part of the `<header>` (the page's banner landmark) and is read in normal reading order. The link's accessible name equals its visible text, "Call 911", with no differing `aria-label`. | The banner text never changes, so announcing it on every load or view change would be repeated noise that users learn to ignore. Matching visible and accessible names lets voice-control users say "click Call 911" (WCAG 2.5.3). |
| DE-11 | How should the banner, link and notice print? | **Print all three in black and white: the banner text with its "Emergency:" label and a visible border, "Call 911" as plain text, and the learning notice.** Do not rely on red or a background color, because browsers often drop backgrounds when printing. This is P2, built with the step-by-step print stylesheet (its US-6). | Printed study sheets are read away from the app, where the emergency pointer matters most. This expands step-by-step AC-6.2 (which asks for "Call 911" or the sentence) to include both. |
| DE-12 | Should we track taps on "Call 911"? | **No.** No analytics, logging, click handlers, beacons or third-party scripts on the link or anywhere else for this feature. | A tap on an emergency call button is sensitive information about a person's health or safety. The approved specs already exclude analytics. A click handler is also one more thing that could delay or break the link. |
| DE-13 | Other elements use the reserved red today (the `h1` "InstantAid" title and the red left border on every guide card). Should they change? | **Yes (P1).** Change the `h1` and the card border to neutral colors from the existing palette (for example `#212529` text and `#ced4da` border). Only the banner and "Call 911" use red. | D6 says red is reserved, but the current page uses it for decoration, so red stops meaning "emergency". Red card borders can also look like each guide is urgent, which acts as a severity cue (D2). |

### Amendment to DE-4 (2026-12-12)

QA found that returning from a guide to the list scrolls the header and "Call 911" out of view on small screens. This happens because focus returns to the "View steps" link that opened the guide (step-by-step AC-4.3), and the browser scrolls that link into view. Product chose to keep that behaviour.

- **Returning to the list** (the "Back to all guides" button or browser Back) focuses the "View steps" link of the originating guide card and scrolls only as far as needed to show it. It does not scroll to the top. If the originating card is unknown, for example after opening a guide link directly, focus goes to the first card's "View steps" link, or to the search box if no cards are shown.
- **Why:** keyboard and screen reader users never lose their place, and focus is never moved to an element that is off screen (WCAG 2.4.11, focus not obscured).
- **What still holds:** the header, banner and "Call 911" are still rendered and never hidden, collapsed or dismissed. They are at the top of the page on first load and when opening a guide or the not-found view, and they are reached by scrolling up or with one Tab from the top of the page (AC-5.4).
- **AC-1.5** is read with this exception: in the list view reached by returning from a guide, the link may be above the scrolled position.

### Amendment for the About page (2026-12-12)

`docs/about-page-spec.md` (DA-1 to DA-12, accepted 2026-12-12) adds an About view at `#about`. It extends this spec as follows. Everything else here stands.

- **D3, AC-1.5:** the banner and "Call 911" are also present and visible at the top of the About view when it opens. The header is not changed, re-rendered or moved for it.
- **DE-3, AC-3.2:** the learning notice is also shown exactly once in the About view, directly after its heading, copied from the single source. The grep checks in AC-2.3 and AC-3.4 still find exactly one match each.
- **AC-5.4:** "Call 911" is still reached with one Tab from the top of the page in the About view. The new footer link ("About InstantAid") comes after all content of the current view.
- **Amendment to DE-4:** returning to the list from About focuses the "About InstantAid" footer link if it opened About, and scrolls only as far as needed to show it. Otherwise the guide-return behaviour and fallback above apply.
- **AC-1.6, safety rule 4:** the About body has no call control and no emergency wording, and its "demo content" wording is kept away from the header, banner and "Call 911" (About DA-4, DA-5).

## Current state

- `index.html` line 13: `<a href="tel:911" class="emergency-btn">Call 911</a>` in a `.top-bar` flex row next to the `<h1>`.
- `index.html` lines 15-17: a `.warning-banner` reading "**Emergency Notice:** Call 911 immediately in life-threatening situations[cite: 1]. This app does not replace professional medical advice[cite: 1]." It contains leftover `[cite: 1]` markers.
- The banner and link are static HTML, so they show even if `app.js` fails. That is good and must stay true.
- `.emergency-btn` has `padding: 0.5rem 1rem` on about 16px bold text, so it is about 35px tall. That is **under the 44×44px minimum**. It has no custom focus style.
- Contrast: white on `#d90429` is about 5.2:1, and banner text `#721c24` on `#ffccd5` is about 7.8:1. Both pass WCAG AA. Banner text is `0.85rem` (about 13.6px).
- The banner has no role and no live region.
- Red `#d90429` is also used for the `h1` and the left border of every `.card`.
- There is no learning notice anywhere, and no print or `forced-colors` styles.
- No analytics or tracking exist in the app.
- The approved specs are not built yet. The step-by-step spec defines the detail view, the not-found view and a fixed emergency sentence. This spec works with or without those views built.

## Goal

Make sure every student, on every screen, can see how to reach emergency help and can see that InstantAid is study material, not medical advice. The "Call 911" link is a real link that is easy to find and use, hard to tap by mistake, and accessible. The emergency wording is the same everywhere and never asks the reader to judge how serious an injury is.

## Priorities

| Priority | Item |
|---|---|
| P0 | "Call 911" stays a real `tel:911` link in static HTML, with label exactly "Call 911", no JavaScript on it, and no confirmation step (DE-5, DE-6, DE-7). |
| P0 | "Call 911" target is at least 44×44 CSS px, has a visible focus indicator and keeps AA contrast (accessibility). |
| P0 | Banner wording changes to the DE-1 text. `[cite: 1]` removed. The emergency sentence comes from one source shared with the detail view (DE-1). |
| P0 | Banner and "Call 911" present and visible at the top of every state, never dismissible, and working without JavaScript (D3, DE-4, DE-9). |
| P0 | Learning notice shown exactly once in each view, from one source string, outside the red banner (DE-3). |
| P0 | No horizontal scrolling at 320px wide or 200% zoom. The header is not sticky (DE-4). |
| P0 | Banner not announced as an alert or live region. Accessible name of the link is "Call 911" (DE-10). |
| P0 | No analytics or tracking of any kind (DE-12). |
| P1 | Banner text at least 16px (1rem). |
| P1 | Red removed from the `h1` and card borders (DE-13). |
| P1 | Banner and link stay visible and distinct in Windows high contrast (`forced-colors`). |
| P1 | Wording sign-offs for the emergency sentence, learning notice and button label recorded in `docs/content-review.md` (DE-2). Owned by product. Required before the app is shown outside the development team (same gate as step-by-step DN-8). |
| P2 | Print styles for the banner, link text and notice (DE-11), built with the step-by-step print stylesheet. |

## User stories and acceptance criteria

### US-1: Call emergency services from any screen

As someone using InstantAid, I want a clear "Call 911" control on every screen, so I can reach emergency help quickly if something real happens.

- **AC-1.1** The header contains exactly one link with visible text "Call 911" and `href="tel:911"`. It is an `<a>` element, not a `<button>` that runs script.
- **AC-1.2** The link is in static `index.html`. It shows and works with JavaScript disabled, and before `app.js` loads.
- **AC-1.3** The link has no `click`, `touchstart` or other event listener, no `target` attribute, and is never followed or triggered by script, keyboard shortcuts or page load.
- **AC-1.4** Activating the link goes straight to the device's handling of `tel:` links. The app shows no confirmation dialog, popup, countdown or "calling..." screen.
- **AC-1.5** The link is present and visible at the top of the page, without scrolling or any interaction, in: the list view, every category filter, any search text, the no-results state, every guide detail view, the guide not-found view and the About view (Amendment for the About page).
- **AC-1.6** There is no second call control anywhere (not in the detail view, the emergency sentence or the no-results message). "call 911" inside sentences is plain text, not a link.
- **AC-1.7** On devices that cannot place calls, the page shows no extra message, fallback popup or fake dialer, and does not hide or disable the link.

### US-2: Read one consistent emergency message

As a student, I want the emergency message to say the same thing everywhere, so I am never unsure when to call for help.

- **AC-2.1** The banner reads exactly: "**Emergency:** If someone is badly hurt, or you are not sure, call 911 or your local emergency number." ("Emergency:" is bold.)
- **AC-2.2** The sentence after "Emergency:" is character-for-character identical to the detail-view emergency sentence (step-by-step AC-3.2).
- **AC-2.3** The sentence text is written in the source code only once (see Notes for engineering). A search of `index.html`, `app.js` and `styles.css` for "If someone is badly hurt" finds exactly one match.
- **AC-2.4** The banner no longer contains "life-threatening", "immediately", "This app does not replace professional medical advice", or any `[cite: ...]` marker.
- **AC-2.5** The banner contains no conditions, symptoms, thresholds, or guide-specific text, and it does not change with the filter, search or open guide.

### US-3: Know this is learning material

As a student, I want to see on every screen that this is study material, so I never mistake it for medical advice.

- **AC-3.1** The learning notice reads exactly: "For student learning only. Not medical advice. Demo content."
- **AC-3.2** The notice is visible exactly once in each view: once in the list view (in every filter, search and no-results state), once in the detail view (in the position from step-by-step AC-2.1), once in the not-found view, and once in the About view, directly after its heading (Amendment for the About page).
- **AC-3.3** The notice is not inside the header, the red banner or the "Call 911" link, and is not styled red. It uses a neutral style that is clearly separate from the banner.
- **AC-3.4** The notice text is written in the source code only once. A search of `index.html`, `app.js` and `styles.css` for "For student learning only" finds exactly one match.
- **AC-3.5** The notice does not depend on the filter, search or open guide, and cannot be dismissed.

### US-4: Banner and notice cannot be hidden

As a student on a shared classroom device, I want the safety information to be there every time, even if someone else used the app before me.

- **AC-4.1** The banner, the "Call 911" link and the learning notice have no close, collapse, hide or "don't show again" control.
- **AC-4.2** The app stores nothing about the banner, link or notice in `localStorage`, `sessionStorage`, cookies or the URL.
- **AC-4.3** The header is not `position: fixed` or `position: sticky`. It scrolls with the page.

### US-5: Accessible emergency controls

As a student using a keyboard, screen reader, zoom or a small screen, I want to find and use the emergency information as easily as anyone else.

- **AC-5.1** The "Call 911" link's accessible name is "Call 911", the same as its visible text. It has no `aria-label` or `title` that changes the name.
- **AC-5.2** The link's clickable area is at least 44×44 CSS px (for example `min-height: 44px`, `min-width: 44px` and `display: inline-flex` with centered text). There is at least 8px of space between it and any other interactive control.
- **AC-5.3** The link has a visible focus indicator with at least 3:1 contrast against both the red button and the page background (for example `outline: 3px solid #212529; outline-offset: 2px`). The focus style is never removed.
- **AC-5.4** In keyboard order, "Call 911" comes before the search box and filter, and is reached with one Tab from the top of the page. This holds in every view, including About.
- **AC-5.5** Text contrast is at least 4.5:1 for the link text and the banner text, and for the learning notice. Current colors pass; any new color must be checked.
- **AC-5.6** Meaning does not rely on color alone. The banner has the visible text label "Emergency:", and the link's text says what it does.
- **AC-5.7** The banner and notice have no `role="alert"`, `role="status"` or `aria-live`. They are not re-rendered or moved when the view changes, so screen readers do not re-announce them.
- **AC-5.8** (P1) Banner text is at least 16px (1rem). The "Call 911" text is at least 16px and bold.
- **AC-5.9** At a 320px-wide viewport and at 200% browser zoom, there is no horizontal scrolling. The title and "Call 911" may wrap onto two lines. The link text is never cut off, overlapped or shrunk below 44px tall.
- **AC-5.10** No animation, pulsing, flashing or motion on the link or banner.
- **AC-5.11** (P1) In Windows high contrast (`forced-colors: active`), the link is still visibly a button with a border, and the banner is visibly separated (for example with a border) from the content around it.

### US-6: Red means emergency (P1)

As a student, I want red to mean "emergency" only, so it stands out when it matters.

- **AC-6.1** The `h1` "InstantAid" is not red. Use a neutral dark color such as `#212529`.
- **AC-6.2** Guide cards have no red border or red accents. Use a neutral color such as `#ced4da`. This also applies to the summary cards in the step-by-step spec.
- **AC-6.3** After this change, `#d90429` and the banner's reds (`#ffccd5`, `#721c24`) appear in `styles.css` only in rules for `.emergency-btn` and `.warning-banner` (and their focus and print rules).

### US-7: Print keeps the safety information (P2)

As a student, I want a printed study sheet to still show emergency information and the learning notice.

- **AC-7.1** Applies when the step-by-step print stylesheet (its US-6) is built.
- **AC-7.2** The printout includes the banner text with the "Emergency:" label, the text "Call 911", and the learning notice, all in black on white.
- **AC-7.3** The banner prints with a visible border, so it stands out without color or background.
- **AC-7.4** The link prints as plain text "Call 911". No URL such as "tel:911" is added after it.

## Safety rules for emergency and disclaimer copy

1. **One emergency message.** Use only the D5 sentence, in the banner and the detail view. Do not add other versions like "life-threatening", "serious", "immediately" or "if bleeding won't stop".
2. **No triage.** Nothing on the page asks the user to judge how serious an injury is, and nothing changes the banner or button based on a guide, a search or user input.
3. **The button is always real.** "Call 911" is never mocked, disabled, hidden, delayed or labeled as a demo, in any environment that users can reach.
4. **Demo framing applies to the content, not to help.** "Demo content" sits in the learning notice, away from the red banner and button.
5. **No extra numbers.** Do not add other emergency, poison control or hotline numbers, or location-based numbers, without a separate reviewed spec.
6. **Red is reserved.** Only the banner and "Call 911" use red. No red for severity, categories, steps, diagrams or decoration.
7. **Not dismissible, not tracked.** The banner, button and notice cannot be hidden, and taps are never logged or tracked.
8. **Wording changes need sign-off.** Any change to the emergency sentence needs the content reviewer. Any change to the learning notice or button label needs product (and the instructor or school if the app is shown outside the team). Pull requests that change these strings must name who approved them (DE-2).

## Out of scope

- New guides, or changes to guide titles and steps (D1).
- Severity levels, urgency badges, "Is this an emergency?" checks, symptom checkers, decision trees or triage (D2).
- Changing the emergency number, listing other countries' numbers, geolocation or location-based numbers, and translation (D8, DE-8).
- An in-app confirmation before dialing (DE-7).
- Device detection, desktop fallback messages, "copy number" buttons or a fake dialer (DE-6).
- A sticky or floating call button, or a second call button in the detail view (DE-4, AC-1.6).
- Dismissing, collapsing or remembering the banner or notice (DE-9).
- Analytics, tap logging or any tracking (DE-12).
- Text-to-911, SMS, location sharing, emergency contacts, poison control or other hotline numbers.
- Icons or images in the banner or button.
- Changing how screen readers pronounce "911".
- A backend, API or database.

## Changes to approved specs

This spec now owns the banner, the "Call 911" link and the learning notice. If DE-1 to DE-13 are accepted, the following changes apply. Everything else in the earlier specs stands.

| Spec | What it said | What changes | Guarantee kept |
|---|---|---|---|
| Category, out of scope; step-by-step, out of scope | No changes to the banner or "Call 911" apart from removing `[cite: 1]` (and adding the notice). | Banner wording changes (DE-1), and the link gets a 44px target, focus style and print rules. | Banner and link visible in every state (category AC-4.1, step-by-step AC-3.3, diagrams D3). |
| Category AC-4.2; step-by-step AC-3.1 | Notice on the main screen; notice in the detail view above the steps. | Clarified: one source string, exactly once per view, and also in the not-found view (DE-3). | Exact wording; position in step-by-step AC-2.1 unchanged. |
| Step-by-step DN-10, AC-3.2 | Fixed emergency sentence in the detail view. | The banner now uses the same sentence, from one source (DE-1). | The sentence wording and its place above the steps are unchanged. |
| All three specs, "visible in every state" | Not defined for scrolling. | Defined as present at the top of each view without interaction, not fixed while scrolling (DE-4). Returning to the list keeps focus on the originating guide card instead of scrolling to the top (Amendment to DE-4). | Never hidden, collapsed or dismissed. |
| Step-by-step AC-6.2 | The printout includes "Call 911" or the emergency sentence. | The printout includes both, plus the notice (DE-11). | Print does not rely on color. |
| Category safety rule 4; step-by-step safety rule 6 | Red reserved for the banner and "Call 911". | The `h1` and card borders lose their red (DE-13). | No change in meaning. |

## Notes for engineering and QA

- **One source for each string.** The banner and "Call 911" must stay in static `index.html` (AC-1.2), so the emergency sentence's single source is the banner in `index.html`. Put the sentence in its own element (for example `<span id="emergency-sentence">`), and have `app.js` read its `textContent` for the detail view, instead of repeating the literal string. Do the same for the learning notice: one static element in `index.html` for the list view, which `app.js` reads to fill the detail and not-found views. The grep checks in AC-2.3 and AC-3.4 confirm this. Set all copied text with `textContent`, never `innerHTML`.
- **Do not re-render the header.** View changes must not rebuild or move the banner or link (AC-5.7).
- **Button CSS.** Keep the current colors. Add `display: inline-flex; align-items: center; justify-content: center; min-height: 44px; min-width: 44px;` and a `:focus-visible` outline (AC-5.2, AC-5.3). Let `.top-bar` wrap (`flex-wrap: wrap; gap: 0.5rem`) for 320px and zoom.
- **Never place a real call while testing.** Phones can call 911 without a SIM card and often in airplane mode. To test AC-1.1 to AC-1.4: check `href="tel:911"` in dev tools. On each target phone, tap the link only to confirm that the dialer or system prompt opens with 911 filled in, then **cancel without pressing Call**. Automated tests must assert the attribute and must not activate the link. Tell instructors not to tap the button in class demos.
- **Check the OS prompt (DE-7).** On each target mobile browser, record whether tapping shows a dialer or prompt before any call is placed. If any target browser dials with no OS step, raise it with product before release, because the DE-7 decision depends on it.
- **Desktop check (DE-6).** On a desktop browser, clicking the link may open a calling app, show a prompt or do nothing. All are acceptable. The page must not show errors or change.
- **QA checklist.** Test every acceptance criterion above, plus:
  - Banner, "Call 911" and the notice in: list view, each category, a search with results, no-results, each guide's detail view, `#guide/xyz` not-found, and (P2) print preview.
  - The notice appears exactly once per view, and never inside the red banner.
  - The banner sentence and the detail-view sentence match character for character. Grep checks in AC-2.3 and AC-3.4 return one match each.
  - No `[cite:` text, "life-threatening" or "does not replace professional medical advice" anywhere on the page.
  - With JavaScript disabled, the banner and "Call 911" still show and the link still has `href="tel:911"`.
  - Measure the link: at least 44×44 CSS px. Tab to it: focus outline clearly visible.
  - Screen reader: the banner is read once in reading order, not announced on load or on opening or closing a guide. The link is read as "Call 911, link".
  - 320px viewport and 200% zoom: no horizontal scrolling, link text fully visible, header not stuck to the screen while scrolling.
  - Windows high contrast (P1): link and banner visible and distinct.
  - Network panel and source: no analytics, beacons or third-party requests, and no listener on the link.
  - (P1) No red on the `h1` or cards.

## Follow-up (not part of this feature)

- **Content review log.** Product creates `docs/content-review.md` (also needed by the step-by-step and diagrams specs) and records sign-off for the emergency sentence, learning notice and button label (DE-2).
- **Non-US users.** If the app is used outside the US, write a separate, reviewed spec for local emergency numbers. Do not patch it into this feature.
- **Pronunciation of "911".** If screen reader testing shows "911" is read confusingly (for example as "nine hundred eleven"), raise it as a separate accessibility issue. Do not add an `aria-label` that differs from the visible text without a decision.
- **Search placeholder.** The search box placeholder says "Search injuries". That is owned by the category spec. Product may want to review it for study framing.
