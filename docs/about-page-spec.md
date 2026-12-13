# Spec: About page

**Product:** InstantAid, a first-aid quick guide for students learning first aid
**Status:** Accepted (DA-1 to DA-12 accepted by product on 2026-12-12). About copy remains a draft until signed off (DA-8, DA-9).
**Date:** 2026-12-12
**Related specs:** `docs/category-organization-spec.md` (approved), `docs/step-by-step-instructions-spec.md` (approved), `docs/visual-diagrams-spec.md` (approved), `docs/emergency-911-spec.md` (approved; owns the banner, "Call 911" and the learning notice)

## Sources

There is no product brief in the repo (`docs/brief.md` does not exist). This spec is based on:

- The InstantAid product context in `.claude/agents/product-manager.md`: student learning, demo data only, no diagnosis, triage or medical advice, and accessibility.
- The feature request: an About page that explains what InstantAid is, that it is a student learning project, the disclaimer, and that all data is fake or demo.
- The current app: `index.html`, `app.js`, `styles.css` and `README.md`. The step-by-step detail view, not-found view, category filter, diagram support and the emergency banner changes are all built.
- The four approved specs listed above, and the sign-off log `docs/content-review.md`. This spec keeps every guarantee they make. The section "Changes to approved specs" lists exactly where they are extended.

## Decisions

These are settled. They carry over from the approved specs.

| # | Decision |
|---|---|
| D1 | No new guides. The About page does not add, remove or reword guides, and adds no first-aid instructions. |
| D2 | No medical or severity features: no severity levels, urgency badges, symptom checkers, decision trees, "when to see a doctor" rules or triage. |
| D3 | The emergency banner and "Call 911" link are present and visible at the top of every view, including the About view. They stay in the static header and are never re-rendered, moved, hidden or dismissed (emergency D3, DE-4, DE-9). |
| D4 | The learning notice is exactly "For student learning only. Not medical advice. Demo content.", has one source (`#learning-notice` in `index.html`), and is shown exactly once in each view (emergency D4, DE-3, AC-3.4). |
| D5 | The emergency sentence has one source (`#emergency-sentence` in the header banner) and is not retyped anywhere (emergency AC-2.3). |
| D6 | Red is reserved for the emergency banner and the "Call 911" link (emergency D6). |
| D7 | Engineers and AI agents do not write final medical, safety or disclaimer wording. Sign-offs are recorded in `docs/content-review.md` (emergency D7, DE-2; step-by-step DN-7). All About body copy in this spec is a **draft** until signed off (see DA-8). |
| D8 | Vanilla HTML, CSS and JavaScript. No build step, framework, backend or new dependency. The page's Content Security Policy stays as it is (`script-src 'self'`, `style-src 'self'`, `connect-src 'none'`): no inline scripts, no `style` attributes, no inline event handlers. |
| D9 | No analytics, tracking, logging or storage of any kind (emergency DE-12; step-by-step out of scope). |

## Product decisions (DA-1 to DA-12)

These were open questions. Product accepted the recommended answer for each one, as written, on 2026-12-12, and the acceptance criteria below are written to match.

| # | Question | Decision | Why |
|---|---|---|---|
| DA-1 | Is About a separate page (`about.html`) or a view in the existing single page? | **A view in `index.html`, addressed by the hash `#about`**, like `#guide/<id>`. Only an exact `#about` opens it. Every other hash keeps today's behaviour: `#guide/<id>` opens a guide or the guide not-found view, and any other hash (for example `#About`, `#about/x`, `#abuot`) shows the list, as the router does now. `#guide/about` is a guide id that does not exist, so it shows the guide not-found view. | A second HTML file would need its own copy of the header, banner and "Call 911" link, and its own copy of the learning notice, which breaks the single-source rules (D4, D5) and the grep checks in emergency AC-2.3 and AC-3.4. A hash view reuses the header untouched, keeps browser Back working, and needs no server. A new generic "page not found" view for unknown hashes would change approved not-found wording (step-by-step AC-4.4) for no study benefit, so it stays out of scope. |
| DA-2 | Where is the link to About? | **One link, "About InstantAid", in a new static `<footer>` after `<main>`.** It is shown in the list, guide detail and guide not-found views, and hidden (with the `hidden` attribute) in the About view. It is not in the header. | The header is owned by the emergency spec and must not change or move (D3). A link in the header would sit next to "Call 911", compete with it at 320px, and could push it onto another line. A footer link is a familiar place for About, adds one tab stop after all list content, and keeps "Call 911" one Tab from the top (emergency AC-5.4). Hiding it in the About view avoids a link to the page you are already on. |
| DA-3 | Where does the About copy live? | **Static HTML in `index.html`**, in a `<section id="about-view" hidden>` inside `<main>`. `app.js` only shows or hides it, moves focus and sets the title. It never builds About text, and never uses `innerHTML`. The learning notice is a `<p class="learning-notice" data-learning-notice></p>` placeholder that the existing `app.js` code fills with `textContent`. | Reviewers sign off wording in one readable place. No About text depends on data or the URL, so there is nothing to escape. The existing placeholder mechanism already fills the detail and not-found views, so no new copying code is needed and the grep check still finds one match. |
| DA-4 | How do we say "all data is fake"? | **Say "demo content", scoped explicitly to the guides. Never say "fake", "not real" or "all data" on the page.** Draft wording: "The first-aid guides in InstantAid are demo content for study practice." Also state, separately, that the app contains no real patient information, cases or photos. | "Fake" is inaccurate: the guide steps are not invented, they are short study text whose sources are not yet confirmed (`docs/content-review.md`). Calling them fake tells students to ignore them, and "all data is fake" can be read as covering the "Call 911" link, which is real (emergency DE-5, safety rule 4). "Demo content" matches the learning notice word for word in meaning, so the app uses one term everywhere. "No real patient information" is the true and useful part of "fake data". |
| DA-5 | Does the About page repeat the emergency sentence or mention "Call 911"? | **No.** The About body does not contain the emergency sentence, the word "emergency", "911" or any call control. The banner and "Call 911" in the header are already visible at the top of the About view (D3). The About copy also does not say the app is "not for emergencies". | The header already shows the one emergency message on this view, so repeating it adds noise for screen reader users. Keeping all emergency wording out of the About body keeps demo framing textually and visually away from the call button (emergency safety rule 4). "Not for emergencies" would contradict a working emergency button and is new safety copy that needs the content reviewer. A second call control is forbidden (emergency AC-1.6). |
| DA-6 | How do we describe "a student learning project", and do we name the team? | **Say it was built by students as a learning project. No names, photos, school, course, class, email addresses, social handles or contact details.** | Names and school details are personal data about students and may be shared beyond the class. They add no study value, they need consent and upkeep, and a contact address invites people to send real medical questions to students. |
| DA-7 | Can the About page link to external sites (repo, course page, first-aid organizations)? | **No external links.** The only links in the About view are the in-app "Back to all guides" control. | External links leave reviewed content, may carry tracking or referrer data, and can go stale. A link to a first-aid organization is a recommendation of a source, which is the content reviewer's call (step-by-step DN-9) and belongs in a separate, reviewed change. |
| DA-8 | Who signs off the About copy? | **Split by section, as in emergency DE-2.** Product signs off the heading, link label and the "What InstantAid is" and "A student learning project" sections. The "Not medical advice" section is disclaimer copy: product signs it off, and the course instructor or the school's responsible person also confirms it before the app is shown outside the development team (same people as the learning notice). The "About the content" section makes claims about the guides' review status and sources: product signs it off **and** the content reviewer confirms those claims are accurate. The "Your privacy" section (P1) is signed off by product after engineering confirms each statement is technically true. Every sign-off is logged in `docs/content-review.md` with name or role and date. | Each section has a different risk. Engineers and AI agents can check that copy avoids diagnosis, advice and severity cues, and can confirm technical facts, but cannot approve a disclaimer or confirm the state of medical review (D7). |
| DA-9 | Does the About page need sign-off before it ships? | **The code may merge with the draft copy in this spec, after product approves the decisions. Every section must be signed off and logged before the app is shown to anyone outside the development team**, the same gate as step-by-step DN-8 and emergency DE-2. | The draft copy is deliberately narrow and conservative, and adds no medical content. Blocking the code on sign-off adds nothing, but showing unapproved disclaimer copy to a class does. |
| DA-10 | Should the About page say the guides have not been reviewed? | **Yes, in plain terms, and it must always match `docs/content-review.md`.** Draft: "They are short, not complete, and their sources have not yet been confirmed." When the content reviewer signs off guides and confirms sources, product updates this sentence in the same change that updates the log. | Being honest about review status is the real meaning of "demo content" and helps students treat the guides as practice, not reference. Tying the sentence to the log prevents it from going stale in either direction. |
| DA-11 | How do opening and leaving About work (focus, title, Back)? | **Same model as a guide.** Opening About: the page scrolls to the top so the header is visible, focus moves to the About heading (`tabindex="-1"`), and the title becomes "About - InstantAid". The view has a "Back to all guides" button first, reusing the existing back behaviour. Browser Back returns to the previous view. Returning to the list keeps search and category unchanged, and focus goes to the "About InstantAid" link if that opened About; otherwise the existing fallback applies (Amendment to DE-4). | Students learn one navigation pattern. Reusing the back button and history handling keeps browser history tidy and keeps the Amendment to DE-4 (focus returns to where you were, scroll only as far as needed). |
| DA-12 | Does About work with JavaScript disabled? | **No, and the link is not shown without JavaScript.** The footer starts with `hidden` in `index.html` and `app.js` shows it. The header, banner and "Call 911" still work without JavaScript (emergency AC-1.2). | Guide views already need JavaScript. A visible link that does nothing without JavaScript looks broken. A no-script About page would need duplicated markup or CSS `:target` tricks for little value. |

## Current state

- `index.html` has a static `<header>` with the `h1`, the "Call 911" link (`tel:911`) and the banner containing `<span id="emergency-sentence">`, followed by `#list-controls` (search and category filter).
- `<main>` holds three views: `#list-view` (which contains the single source `<p id="learning-notice">`), `<article id="guide-detail" hidden>` and `<section id="guide-not-found" hidden>`. There is no `<footer>` and no About content.
- `app.js` copies the learning notice into every `[data-learning-notice]` element and the emergency sentence into every `[data-emergency-sentence]` element with `textContent`, once at start-up.
- Routing: `route()` runs on load and on `hashchange`. `guideIdFromHash()` returns `null` for any hash that does not start with `#guide/`, so today `#about` (and any other hash) shows the list. `showView()` toggles `#list-controls` and the three views with `hidden`. History entries for guide and not-found views store `{ depth, openerId }` in `history.state`. `backToList()` goes back `depth` entries, or clears the hash in place if the depth is unknown. `focusListAfterReturn()` only knows about the guides' "View steps" links.
- Titles in use: "InstantAid - First Aid Guide" (list), "<guide title> - InstantAid" (detail), "Guide not found - InstantAid".
- A grep of `index.html`, `app.js` and `styles.css` finds "For student learning only" once and "If someone is badly hurt" once.
- `styles.css` has neutral 44×44px controls (`.view-link`, `.back-btn`) with a 3px `#212529` focus outline, and a `.detail` panel style. Red appears only in `.emergency-btn` and `.warning-banner`.
- `docs/content-review.md` has no About section. No copy in it has been signed off yet, and guide sources are not confirmed.

## Goal

Give students one place that explains what InstantAid is, that it was built by students as a learning project, what the learning notice means, and that the guides are demo content with no real patient information. The About page is plain, short and accessible. It adds no medical, safety or emergency guidance, and it changes nothing about the header, the banner, "Call 911" or the learning notice.

## Priorities

| Priority | Item |
|---|---|
| P0 | `#about` opens an About view in `index.html`. Other hashes behave as today (DA-1). |
| P0 | One "About InstantAid" link in a static footer, at least 44×44 CSS px, visible focus, shown in list, detail and not-found views, hidden in About and without JavaScript (DA-2, DA-12). |
| P0 | About copy is static HTML with four sections: what InstantAid is, a student learning project, not medical advice, about the content. Draft copy below, pending sign-off (DA-3, DA-8). |
| P0 | Learning notice shown exactly once in the About view, copied from the single source. Grep checks in emergency AC-2.3 and AC-3.4 still find exactly one match each (D4, D5). |
| P0 | Header, banner and "Call 911" untouched and visible at the top of the About view. No emergency wording, "911" or call control in the About body (D3, DA-5). |
| P0 | Demo framing says "demo content", scoped to the guides. No "fake" (DA-4). |
| P0 | Focus, title, back button and browser Back work as in DA-11. Search and category are kept. |
| P0 | Accessibility: headings, keyboard order, 320px and 200% zoom with no horizontal scrolling, AA contrast, neutral colors. |
| P0 | No personal data, external links, analytics, storage or network requests (DA-6, DA-7, D9). |
| P1 | "Your privacy" section, with each statement confirmed true by engineering (DA-8). |
| P1 | Sign-offs for every section logged in `docs/content-review.md`. Owned by product. Required before the app is shown outside the development team (DA-8, DA-9). |
| P1 | `README.md` lists this spec under "Specs". |
| P1 | Footer link and About view stay visible and distinct in Windows high contrast (`forced-colors`). |
| P2 | Print: if the step-by-step print stylesheet exists, the About view prints cleanly and keeps the banner text, "Call 911" text and learning notice (emergency DE-11). |

## Draft About copy (pending sign-off)

**DRAFT. Not final wording.** Written by an AI agent acting as product manager, as a starting point only. Each section must be signed off by the people in DA-8 before the app is shown outside the development team. Reviewers may change any of it, within the safety rules below.

Order in the view (top to bottom):

1. Button: "Back to all guides" (existing label, already in use)
2. Heading (`h2`): "About InstantAid" — *product*
3. Learning notice (copied from the single source; not retyped)
4. Section heading (`h3`) "What InstantAid is" — *product*
   > InstantAid is a study aid for students who are learning first aid. It collects a few short first-aid guides, grouped by topic, so you can read and review the steps in one place.
5. Section heading (`h3`) "A student learning project" — *product*
   > InstantAid was built by students as a learning project. It is not a medical product or service.
6. Section heading (`h3`) "Not medical advice" — *product, plus course instructor or school before release outside the team*
   > InstantAid gives general study information only. It does not diagnose injuries, judge how serious they are, or tell you what to do for a particular person. It is not a substitute for first-aid training or for help from a qualified person.
7. Section heading (`h3`) "About the content" — *product, with the content reviewer confirming accuracy*
   > The first-aid guides in InstantAid are demo content for study practice. They are short, not complete, and their sources have not yet been confirmed. Learn first aid from your course materials and a qualified instructor.
   >
   > The app contains no real patient information, cases or photos.
8. (P1) Section heading (`h3`) "Your privacy" — *product, after engineering confirms each statement*
   > InstantAid has no accounts. It does not save or send what you search for or which guides you open, and it has no analytics or tracking.

Footer link label: "About InstantAid" — *product*.

Notes on the draft:

- It does not contain "For student learning only" or "If someone is badly hurt", so the grep checks still pass (AC-3.3).
- It does not contain "fake", "not real", "all data", "emergency", "911", "life-threatening", "does not replace professional medical advice", or any severity word ("Minor", "Severe", "Critical", "Urgent").
- "Not medical advice" appears as a section heading. The learning notice also contains "Not medical advice." That is intended: the heading names the topic the notice raises. The section is styled as ordinary body text, not as a second notice.
- The "About the content" sentence on sources must change when `docs/content-review.md` records confirmed sources (DA-10).

## User stories and acceptance criteria

### US-1: Open the About page

As a student, I want to find out what InstantAid is, so I know how to use it for study.

- **AC-1.1** `index.html` has a `<footer>` after `<main>` containing exactly one link, `<a href="#about" class="about-link">About InstantAid</a>`. Its accessible name equals its visible text. The footer has the `hidden` attribute in `index.html`, and `app.js` removes it on start-up (DA-12).
- **AC-1.2** The footer link is visible in the list view (in every filter, search and no-results state), every guide detail view and the guide not-found view. It is hidden with the `hidden` attribute in the About view.
- **AC-1.3** Activating the link sets the hash to `#about` and shows the About view. Loading the page with `#about` opens the About view directly.
- **AC-1.4** Only an exact `#about` opens the About view. `#About`, `#about/`, `#about/x`, `#abuot` and any other hash not starting with `#guide/` show the list view, as today. `#guide/about` shows the guide not-found view, as today.
- **AC-1.5** The About view is a `<section id="about-view">` inside `<main>`, labelled by its heading. Only one of the list, guide detail, guide not-found and About views is shown at a time. Hidden views use the `hidden` attribute and cannot be reached by Tab or screen reader. In the About view, `#list-controls` (search and filter) is hidden, as in the guide views.
- **AC-1.6** The page `<title>` is "About - InstantAid" in the About view and returns to the list, guide or not-found title when leaving it.

### US-2: Understand what InstantAid is

As a student, I want a short, plain explanation of the app, so I understand it is a student-built study aid with demo content.

- **AC-2.1** The About view shows, from top to bottom: a "Back to all guides" button, the heading "About InstantAid" (`h2`), the learning notice, then the sections "What InstantAid is", "A student learning project", "Not medical advice" and "About the content", each with an `h3` heading, and (P1) "Your privacy".
- **AC-2.2** All About text is static HTML in `index.html`. `app.js` does not create or change any About text, and nothing from the URL is inserted into the About view.
- **AC-2.3** The About text matches the signed-off wording logged in `docs/content-review.md`. Until sign-off, it matches the draft copy in this spec exactly, and the app is not shown outside the development team (DA-9).
- **AC-2.4** The About body uses "demo content" for the guides and does not contain "fake", "not real" or "all data" (DA-4).
- **AC-2.5** The About body contains no names, photos, school or course names, email addresses, phone numbers, social handles, contact forms or other personal details (DA-6).
- **AC-2.6** The About view contains no external links and no links other than in-app navigation. It contains no images, icons, embeds or iframes (DA-7).

### US-3: Safety information stays the same on About

As a student, I want the same emergency and learning information on the About page as everywhere else, so nothing contradicts it.

- **AC-3.1** The header, banner and "Call 911" link are not changed, re-rendered or moved by this feature. In the About view they are present and visible at the top of the page without scrolling or interaction when the view opens.
- **AC-3.2** The learning notice appears exactly once in the About view, directly after the heading, in a `<p class="learning-notice" data-learning-notice>` filled by the existing `app.js` code with `textContent`. It is not inside the header or banner and is not styled red.
- **AC-3.3** A search of `index.html`, `app.js` and `styles.css` for "For student learning only" still finds exactly one match, and for "If someone is badly hurt" still finds exactly one match (emergency AC-2.3, AC-3.4).
- **AC-3.4** The About body (everything in `#about-view` except the copied learning notice) contains no "911", no "emergency", no `tel:` link and no call button (DA-5, emergency AC-1.6).
- **AC-3.5** The About body gives no first-aid instructions, no diagnosis, no severity or urgency wording, and no advice about what to do for a specific person or situation. It does not say or suggest that the app is for use during a real emergency.
- **AC-3.6** No About text, heading or style uses red. "Demo content" wording is never inside or next to the header, the banner or the "Call 911" link.

### US-4: Go back to where I was

As a student, I want to return from About to the guide list without losing my search or my place.

- **AC-4.1** The About view's first control is a `<button type="button" class="back-btn">Back to all guides</button>` that uses the existing back behaviour (`backToList()`), and the existing history `depth` handling applies to the About entry like a guide entry.
- **AC-4.2** "Back to all guides" and browser Back both work. Browser Back returns to the previous view (list, guide or not-found). "Back to all guides" returns to the list. In both cases the search text and selected category are the same as before.
- **AC-4.3** When the About view opens, the page scrolls to the top and keyboard focus moves to the "About InstantAid" heading (`tabindex="-1"`, focused without scrolling it away from the top). The heading's focus outline follows the existing `.detail h2` style.
- **AC-4.4** When returning to the list from an About view that was opened from the list's footer link, focus moves to the "About InstantAid" link and the page scrolls only as far as needed to show it (Amendment to DE-4). If About was opened from a guide, the existing guide-return behaviour applies. If the opener is unknown (for example `#about` opened directly), focus follows the existing fallback: the first card's "View steps" link, or the search box if no cards are shown.
- **AC-4.5** Opening `#about` directly (new tab, reload, shared link) and pressing "Back to all guides" shows the list without leaving the page, as for a directly opened guide.

### US-5: Accessible About page

As a student using a keyboard, screen reader, zoom or a small screen, I want the About page to be as easy to use as the rest of the app.

- **AC-5.1** In keyboard order, "Call 911" is still reached with one Tab from the top of the page in every view, including About. The footer link comes after all content of the current view.
- **AC-5.2** The footer link and the About back button are at least 44×44 CSS px, with at least 8px of space from other controls, and have a visible focus indicator (`outline: 3px solid #212529; outline-offset: 2px`) with at least 3:1 contrast. The focus style is never removed.
- **AC-5.3** All About text and the footer link have at least 4.5:1 contrast. Body text is at least 16px (1rem). The link is identifiable without color (for example underlined).
- **AC-5.4** Heading structure: `h1` "InstantAid" (header), `h2` "About InstantAid", `h3` per section. No skipped levels.
- **AC-5.5** At a 320px-wide viewport and at 200% zoom there is no horizontal scrolling in the About view or the footer, and no text is cut off or overlapped.
- **AC-5.6** No `aria-live`, `role="alert"` or `role="status"` in the About view or footer. Opening About is announced through the focused heading only.
- **AC-5.7** (P1) In Windows high contrast (`forced-colors: active`), the footer link and back button are visibly controls (for example with a border), and the About panel is visibly separated from the page.
- **AC-5.8** No animation, transitions or motion in the About view or footer.

### US-6: Privacy statement (P1)

As a student, I want to know whether the app keeps anything about me.

- **AC-6.1** The About view includes the "Your privacy" section once its wording is signed off.
  - **Note (product, 2026-12-12): DA-9 takes priority over AC-6.1.** The "Your privacy" section merges now with the draft wording, like the other About sections (AC-2.1, AC-2.3). Engineering has verified each statement against the code (AC-6.2), and the pull request includes that confirmation plus this caveat: the app itself saves and sends nothing, but the browser's own history records `#guide/<id>` and `#about` URLs and may sync them. Sign-off is still required before the app is shown outside the development team (DA-9).
- **AC-6.2** Before sign-off, engineering confirms in the pull request that each statement is true of the code: no accounts, no `localStorage`, `sessionStorage`, cookies or IndexedDB, nothing sent over the network (CSP `connect-src 'none'`), and no analytics or third-party scripts. (The URL hash and `history.state` hold only the current view and navigation depth, which the browser keeps locally; they are not "sent" or "saved" by the app.)
- **AC-6.3** If any future change makes a statement untrue, that change must update or remove the statement and get it signed off again.

### US-7: Print (P2)

- **AC-7.1** Applies only once the step-by-step print stylesheet (its US-6) exists.
- **AC-7.2** Printing from the About view prints the About text, the banner text with its "Emergency:" label, the text "Call 911" and the learning notice, in black on white, as set out in emergency DE-11 and AC-7.1 to AC-7.4. The footer link and back button are not printed.

## Safety rules for About copy

These apply to all About text now and to any later change.

1. **Describe the app, never advise.** About text explains what InstantAid is and is not. It gives no first-aid steps, no diagnosis, no severity cues and no advice for a particular person or situation.
2. **No emergency wording on About.** The header banner is the only emergency message on this view. The About body does not mention emergencies, "911", or calling, and has no call control (DA-5).
3. **"Demo content", scoped to the guides.** Never "fake", "not real" or "all data". Demo framing never sits in or next to the header, banner or "Call 911" (DA-4, emergency safety rule 4).
4. **Do not retype single-source strings.** The learning notice and emergency sentence are only ever copied with `textContent` from their sources in `index.html` (D4, D5).
5. **Honest about review status.** Statements about review or sources must match `docs/content-review.md` and be updated in the same change as the log (DA-10).
6. **No personal data, contacts or external links** (DA-6, DA-7).
7. **Neutral style.** No red, no alert styling, no icons that suggest danger.
8. **Wording changes need sign-off** from the people in DA-8. Pull requests that change About text must name who approved it and point to its row in `docs/content-review.md`.

## Out of scope

- New guides, guide wording changes, or any first-aid content on the About page (D1).
- Severity levels, triage, symptom checkers, "when to see a doctor" rules, or "not for emergencies" statements (D2, DA-5).
- Changes to the header, banner, "Call 911" link, emergency sentence or learning notice wording, styling or position.
- A separate `about.html` file or any server-side page (DA-1).
- A generic "page not found" view for unknown hashes (DA-1).
- Team bios, names, photos, school or course names, credits for individuals, contact forms, email addresses or feedback forms (DA-6).
- External links of any kind, including the source repository, course pages and first-aid organizations (DA-7).
- Version numbers, "last updated" dates or changelogs.
- An About page that works without JavaScript (DA-12).
- Analytics, cookies, storage, consent banners or any tracking (D9).
- Images, logos, icons or illustrations on the About page.
- Translation or localization.
- Changes to the search placeholder or other existing labels.
- A backend, API, database or new dependency (D8).

## Changes to approved specs

DA-1 to DA-12 were accepted on 2026-12-12, so these extensions apply. They are recorded in `docs/emergency-911-spec.md` and `docs/step-by-step-instructions-spec.md` ("Amendment for the About page"). Everything else in the earlier specs stands.

| Spec | What it said | What changes | Guarantee kept |
|---|---|---|---|
| Emergency D3, AC-1.5 | Banner and "Call 911" visible in: list (all states), guide detail, guide not-found and print. | The About view is added to the list of views. | Static header, never re-rendered, moved or dismissed; visible at the top when a view opens. |
| Emergency DE-3, AC-3.2 | Learning notice exactly once in each of the list, detail and not-found views. | Also exactly once in the About view, directly after its heading. | One source string; grep finds one match (AC-3.4). |
| Emergency AC-5.4 | "Call 911" before the search box, one Tab from the top. | Holds in the About view too. The new footer link comes last in keyboard order. | "Call 911" is the first control after the top of the page. |
| Emergency Amendment to DE-4 | Returning to the list focuses the originating guide card's "View steps" link. | Also covers returning from About: focus goes to the "About InstantAid" link when it opened About (AC-4.4). | Focus never lost; scroll only as far as needed. |
| Step-by-step AC-4.6 | Only the list or the detail view is shown at a time. | Only one of list, detail, not-found and About is shown at a time. | Hidden views not reachable by Tab or screen reader. |
| Step-by-step AC-4.3, AC-4.5 | Focus and `<title>` rules for opening and leaving a guide. | Same rules applied to About, with the title "About - InstantAid" (DA-11). | Unchanged for guides. |
| Step-by-step, out of scope | "The URL hash for an open guide is the only state kept." | The hash `#about` is also kept. No other state is added. | No storage or saved state between visits. |
| `docs/content-review.md` | Reviewer table covers guides, the emergency sentence, the learning notice, the button label and diagrams. | An "About page" table is added with one row per section in DA-8, with the reviewer roles filled in and name, date and outcome left pending. Engineering may add the table with these placeholders; only the named reviewers record sign-off. | Engineers and AI agents do not sign off wording. |

## Notes for engineering and QA

- **Markup.** Add `<section id="about-view" class="detail" aria-labelledby="about-title" hidden>` inside `<main>`, after `#guide-not-found`, with the back button, `<h2 id="about-title" tabindex="-1">About InstantAid</h2>`, `<p class="learning-notice" data-learning-notice></p>`, and the section headings and paragraphs from the draft copy. Add `<footer class="site-footer" hidden><a href="#about" class="about-link">About InstantAid</a></footer>` after `</main>`. No `style` attributes, no inline scripts or handlers (CSP).
- **Learning notice.** The existing start-up code fills every `[data-learning-notice]` element, so it fills the About placeholder with no new code. Do not add a new copy of the string anywhere.
- **Do not touch the header.** No change to `<header>`, `.top-bar`, `.emergency-btn`, `.warning-banner` or their CSS.
- **Routing.** In `route()`, check for an exact `window.location.hash === '#about'` before the guide logic, and treat the About entry like a guide entry for history `depth` and `openerId`. Keep `window.scrollTo(0, 0)`, focus the About heading with `{ preventScroll: true }`, and set `document.title = 'About - InstantAid'`. Extend `showView()` with an `'about'` view that also toggles the footer (`hidden` in About only). Never insert the hash into the page.
- **Opener tracking.** Today `pendingOpenerId` is set only by clicks on guide "View steps" links, and `focusListAfterReturn()` only searches those links. Record a distinct opener for the footer link (for example `'about-link'`, set by a plain left click, ignoring modifier clicks as the guide list does) and make `focusListAfterReturn()` focus the footer link for that opener. Keep the existing fallback order otherwise (AC-4.4).
- **Back button.** The existing `document.querySelectorAll('.back-btn')` wiring picks up the new button if it is in the HTML before `app.js` runs.
- **CSS.** Reuse `.detail` for the panel. Add `.site-footer` (centered, `max-width: 500px`) and `.about-link` (`display: inline-flex; min-height: 44px; min-width: 44px;` neutral colors, underlined) with the shared 3px `#212529` `:focus-visible` outline. Add `h3` spacing inside `.detail`. Add `forced-colors` borders for P1. No red.
- **Copy is fixed.** Engineering copies the draft or signed-off text exactly and does not edit wording. If a wording problem is found, raise it with product.
- **QA checklist.** Test every acceptance criterion above, plus:
  - Open About from the footer in the list view, a filtered list, a no-results state, a guide and the not-found view. Return with the back button and with browser Back each time; check search text, category and focus.
  - Load `#about` directly in a new tab; press "Back to all guides". Load `#About`, `#about/x`, `#abuot` (list) and `#guide/about` (not-found).
  - Load `#about<script>alert(1)</script>` and `#guide/<img src=x onerror=alert(1)>`: nothing runs, no raw HTML shows.
  - In the About view: banner and "Call 911" visible at the top on open; one Tab from the top reaches "Call 911"; the learning notice appears exactly once; the footer is hidden.
  - Grep `index.html`, `app.js` and `styles.css`: "For student learning only" = 1 match, "If someone is badly hurt" = 1 match.
  - Search the About body text for "fake", "not real", "all data", "911", "emergency", "Minor", "Severe", "Critical", "Urgent", "life-threatening": no matches (the copied learning notice is excluded).
  - JavaScript disabled: no footer link visible; header, banner and "Call 911" still work.
  - Keyboard-only, screen reader (heading announced on open, `h2`/`h3` structure, no live announcements), 320px viewport, 200% zoom, Windows high contrast (P1).
  - Network panel and source: no new requests, no external links, no storage use, no CSP violations in the console.
  - Never activate "Call 911" during testing beyond the dialer check in the emergency spec.

## Follow-up (not part of this feature)

- **Content review log.** The "About page" table in `docs/content-review.md` (one row per section from DA-8: heading and link label, "What InstantAid is", "A student learning project", "Not medical advice", "About the content", "Your privacy") is added with role-based placeholders when the feature is built. Product and the named reviewers fill in name or role, date and outcome.
- **Keep "About the content" current.** When the content reviewer confirms guide sources or completes the flagged-wording review, product updates the "About the content" sentence in the same change (DA-10).
- **README.** Add `docs/about-page-spec.md` to the "Specs" list in `README.md` when the feature is built.
- **Unknown hashes.** If students report confusion from mistyped hashes silently showing the list, consider a separate spec for a generic not-found view.
- **Course context.** If the instructor wants the course or school named, write a separate decision covering consent and who maintains it (DA-6).
