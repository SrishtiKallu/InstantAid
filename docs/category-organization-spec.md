# Spec: Category organization

**Product:** InstantAid, a first-aid quick guide for students learning first aid
**Status:** Ready for implementation
**Date:** 2026-12-12

## Sources

There is no product brief in the repo (`docs/brief.md` does not exist). This spec is based on:

- The InstantAid product context in `.claude/agents/product-manager.md`: student learning, demo data only, no diagnosis, triage or medical advice, and accessibility.
- The current app: `index.html`, `app.js` and `styles.css`.

## Decisions

| # | Decision |
|---|---|
| D1 | Replace the category `Trauma` with three topic categories, listed alphabetically: **Burns**, **Cuts and Wounds**, **Sprains and Strains**. |
| D2 | The category filter and the search text work together. A guide is shown only if it is in the selected category **and** matches the search text. When nothing matches, show a no-results message with a reset button. |
| D3 | Adding new guides is out of scope. |
| D4 | Medical and severity features (severity levels, urgency badges, symptom checkers, triage flows) are out of scope. |

Each existing guide moves to a new category:

| Guide (`id`) | Old category | New category |
|---|---|---|
| Minor Burns (`burns`) | Trauma | Burns |
| Cuts & Bleeding (`cuts`) | Trauma | Cuts and Wounds |
| Sprains & Strains (`sprains`) | Trauma | Sprains and Strains |

## Current state

- `app.js` holds three hard-coded guides, all in the category `Trauma`.
- Each card shows its category as a small label. There is no way to browse or filter by category.
- Search is free text. It matches title, category or any step, and updates on every keystroke.
- When search matches nothing, the list goes blank with no message.
- The search box has placeholder text but no `<label>`.
- Cards are rendered with `innerHTML` from strings that are not escaped (`app.js` lines 15-21).
- Text users see contains leftover `[cite: 1]` markers (`index.html` line 16, `app.js` lines 2-4).
- The warning banner says the app does not replace professional medical advice. Nothing says the content is for learning only or is demo content.

## Goal

Let students browse first-aid study topics one area at a time, using a small set of plain, neutral topic categories. Categories group study material by subject. They must never suggest severity, priority or what a user should do medically.

## Priorities

| Priority | Item |
|---|---|
| P0 | Guides use the three categories in D1, one each, and each card shows its category. |
| P0 | A category filter that works with keyboard and screen reader. |
| P0 | Filter and search combine as in D2, with a no-results message and reset button. |
| P0 | The emergency banner and "Call 911" link stay visible in every state. |
| P0 | The search box and the category filter have accessible labels. |
| P1 | Remove the `[cite: 1]` markers from text users see. |
| P1 | Add a visible "for student learning only" notice. |
| P2 | Show the number of guides in each category. |

## User stories and acceptance criteria

### US-1: Browse by category

As a student, I want to see the topic areas the guide covers, so I can study one area at a time.

- **AC-1.1** A category filter shows, in this order: **All**, **Burns**, **Cuts and Wounds**, **Sprains and Strains**. "All" is selected when the page loads.
- **AC-1.2** Selecting a category shows only that category's guides. Selecting "All" shows every guide.
- **AC-1.3** The selected option is shown by more than color alone (for example a border or weight change), and is exposed to assistive technology (for example `aria-pressed="true"` on a toggle button).
- **AC-1.4** The filter works with the keyboard alone (Tab to reach, Enter or Space to select) and has a visible focus outline.
- **AC-1.5** Each option is at least 44×44 CSS px. At a 320px-wide viewport the page does not scroll sideways; the options wrap instead.
- **AC-1.6** The filter is a row of toggle buttons in a group named "Filter by category" (for example `role="group"` with `aria-label`).

### US-2: Every guide has a category

As a student, I want each guide labeled with its topic, so I understand where it fits.

- **AC-2.1** The allowed categories are defined once in `app.js` as a single list, and the filter buttons are built from that list.
- **AC-2.2** Every guide has exactly one `category`, and its value is in that list. A guide with a category that is not in the list must be visible in review or testing (for example a console warning).
- **AC-2.3** The category label on each card uses exactly the same text as its filter button.

### US-3: Search within a category

As a student, I want search and the category filter to work together, so I can narrow results quickly.

- **AC-3.1** The guides shown are those in the selected category that also match the search text. With "All" selected, search behaves as it does today.
- **AC-3.2** Search still matches title, category name and steps, ignoring case.
- **AC-3.3** Changing the category keeps the search text. Changing the search text keeps the selected category.
- **AC-3.4** When no guides match, the list area shows: "No guides match. Try a different word or choose All categories." The message is in an `aria-live="polite"` region so screen readers announce it.
- **AC-3.5** The no-results message includes a **Reset** button. Pressing it clears the search text, selects "All", shows every guide, and moves keyboard focus to the search box.
- **AC-3.6** No-results wording must not sound clinical (for example, not "Condition not found").

### US-4: Safety information stays visible

As a student, I always want to see emergency guidance and know this is learning material.

- **AC-4.1** The emergency banner and "Call 911" link are visible in every filter, search and no-results state.
- **AC-4.2** (P1) A short notice is visible on the main screen: "For student learning only. Not medical advice. Demo content." It does not depend on the filter.
- **AC-4.3** No category name, button label or message tells the user what condition they have or what they should do medically.

### US-5: Accessible labels

- **AC-5.1** The search box has a `<label>` (it may be visually hidden). Placeholder text alone is not enough.
- **AC-5.2** The category filter has an accessible group name (see AC-1.6).

## Safety rules for categories

1. **Topic, not severity.** Category names describe what a guide is about. Do not use words like "Critical", "Urgent", "Severe" or "Minor" for categories.
2. **Alphabetical order only.** Categories are listed alphabetically after "All". Do not order them by danger or by how common they are.
3. **No symptom flows.** The filter must not work as "pick your symptom, get an action".
4. **No severity colors.** All category buttons and labels share one style. Red stays reserved for the emergency banner and "Call 911".

## Out of scope

- Adding new guides, or rewriting guide steps beyond removing `[cite: 1]`.
- Severity levels, urgency badges, "when to see a doctor" logic, symptom checkers, decision trees or triage.
- Subcategories, tags, or guides in more than one category.
- A grouped view with a heading per category (this version uses a filtered list).
- Saving the selected category in the URL or between visits.
- Accounts, favorites, history or analytics.
- A backend, API or database. Categories stay in `app.js`.
- Changing the emergency number or translating the app.
- Changes to the emergency banner or "Call 911" link. Their wording, styling and the placement of the learning notice are owned by `docs/emergency-911-spec.md`. This spec only requires that both stay visible (AC-4.1).

## Notes for engineering and QA

- **Escaping.** Cards are built with `innerHTML` from unescaped strings. This is safe today only because all data is hard-coded. New code for this feature (filter buttons, the no-results message) should set text with `textContent` or escape it, so that later changes cannot introduce injected HTML.
- **QA checklist.** Test every acceptance criterion above, plus:
  - Each category with empty search shows exactly one guide.
  - A search word from another category (for example "burn" with "Sprains and Strains" selected) shows the no-results message.
  - Reset restores all three guides and puts focus in the search box.
  - Keyboard-only use, a screen reader (the no-results message is announced), and a 320px-wide viewport.
  - The banner and "Call 911" link are visible in every state.

## Follow-up (not part of this feature)

Some existing guide text could read as a severity judgment or a treatment instruction, for example the title "Minor Burns" and the step "Elevate the wound above the heart if possible." Category labels make these more visible. They need a separate content-safety review.
