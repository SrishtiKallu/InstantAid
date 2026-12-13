// Topic categories, in alphabetical order. This is the only list of allowed
// categories; the filter buttons are built from it. Categories group study
// material by subject and must never imply severity or priority.
const CATEGORIES = ['Burns', 'Cuts and Wounds', 'Sprains and Strains'];
const ALL = 'All';

// Each guide: id, title, category, steps (array of strings), and an optional
// `source` string. Only the content reviewer fills in `source` (DN-9); leave it
// out rather than guessing.
const guides = [
  { id: 'burns', title: 'Minor Burns', category: 'Burns', steps: ['Cool the burn under cool running water for 10-20 mins.', 'Remove rings or tight items before swelling starts.', 'Cover loosely with sterile plastic wrap or clean cloth.'] },
  { id: 'cuts', title: 'Cuts & Bleeding', category: 'Cuts and Wounds', steps: ['Apply direct pressure with a clean cloth or bandage.', 'Elevate the wound above the heart if possible.', 'Clean with mild soap and water once bleeding stops.'] },
  { id: 'sprains', title: 'Sprains & Strains', category: 'Sprains and Strains', steps: ['Rest the injured joint.', 'Apply an ice pack wrapped in a cloth for 15-20 minutes.', 'Compress with an elastic bandage and elevate the limb.'] }
];

// Flag any guide whose category is not in CATEGORIES so it is caught in review or testing.
guides.forEach(g => {
  if (!CATEGORIES.includes(g.category)) {
    console.warn(`Guide "${g.id}" has unknown category "${g.category}". Allowed: ${CATEGORIES.join(', ')}.`);
  }
});

// Optional step diagrams (docs/visual-diagrams-spec.md). A guide may have a
// `diagrams` array of { step, src, width, height, alt, reviewedStepText, credit }.
// Diagrams and their alt text are medical content: only the content reviewer
// supplies them, and each one is logged in docs/content-review.md with its creator
// and license before merge (D5, D6, DV-2). Credits come from that license record.
// Engineering never adds diagram data. A diagram is shown only if it is valid and
// `reviewedStepText` exactly matches the current step text (DV-10); otherwise it
// is skipped and a console warning is logged (DV-7, AC-3.3).
const DIAGRAM_SRC_PATTERN = /^images\/diagrams\/[a-z0-9-]+\.(svg|png)$/;
const DIAGRAM_ALT_MAX_LENGTH = 150;
const DIAGRAM_ALT_BANNED_PREFIX = /^(image|picture|diagram) of\b/i;

function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}

function isStepInRange(guide, d) {
  return Boolean(d) && Number.isInteger(d.step) && d.step >= 1 && d.step <= guide.steps.length;
}

// Returns a problem description for an invalid entry, or null if it is valid.
function diagramProblem(guide, d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return 'entry is not an object';
  if (!isStepInRange(guide, d)) return `step must be a whole number from 1 to ${guide.steps.length}`;
  if (typeof d.src !== 'string' || !DIAGRAM_SRC_PATTERN.test(d.src)) {
    return 'src must be a relative path like images/diagrams/<lowercase-name>.svg or .png';
  }
  if (typeof d.alt !== 'string' || !d.alt.trim()) return 'alt is missing or empty';
  // Alt is shown exactly as reviewed and logged, so it must not carry stray spaces.
  if (d.alt !== d.alt.trim()) return 'alt must not start or end with spaces';
  if (d.alt.length > DIAGRAM_ALT_MAX_LENGTH) return `alt is longer than ${DIAGRAM_ALT_MAX_LENGTH} characters`;
  if (DIAGRAM_ALT_BANNED_PREFIX.test(d.alt)) return 'alt must not start with "Image of", "Picture of" or "Diagram of"';
  if (!isPositiveInteger(d.width) || !isPositiveInteger(d.height)) return 'width and height must be positive whole numbers';
  if (d.credit != null && typeof d.credit !== 'string') return 'credit must be a string, or left out';
  if (typeof d.reviewedStepText !== 'string') return 'reviewedStepText is missing';
  if (d.reviewedStepText !== guide.steps[d.step - 1]) {
    return 'reviewedStepText does not match the current step text; the diagram needs review again';
  }
  return null;
}

// Validates a guide's diagrams once and returns a Map of step number -> entry.
function validDiagramsFor(guide) {
  const valid = new Map();
  if (guide.diagrams === undefined) return valid;
  if (!Array.isArray(guide.diagrams)) {
    console.warn(`Guide "${guide.id}": diagrams must be an array. No diagrams shown.`);
    return valid;
  }

  // Duplicates are counted only among entries with an in-range step, so an
  // out-of-range step is reported as such rather than as a duplicate.
  const countByStep = new Map();
  guide.diagrams.forEach(d => {
    if (isStepInRange(guide, d)) countByStep.set(d.step, (countByStep.get(d.step) || 0) + 1);
  });
  const warnedDuplicate = new Set();

  guide.diagrams.forEach((d, i) => {
    const where = d && Number.isInteger(d.step) ? `step ${d.step}` : `entry ${i + 1}`;
    const problem = diagramProblem(guide, d);
    if (problem) console.warn(`Guide "${guide.id}", ${where}: diagram not shown: ${problem}.`);

    if (isStepInRange(guide, d) && countByStep.get(d.step) > 1) {
      if (!warnedDuplicate.has(d.step)) {
        warnedDuplicate.add(d.step);
        console.warn(`Guide "${guide.id}", ${where}: more than one diagram for this step. None shown for this step.`);
      }
      return;
    }
    if (!problem) valid.set(d.step, d);
  });
  return valid;
}

// Keyed by the guide object, not its id, so diagrams can only ever show with the
// steps they were checked against.
const diagramsByGuide = new Map(guides.map(g => [g, validDiagramsFor(g)]));

function buildDiagram(guide, stepNumber, d) {
  const wrapper = document.createElement('div');
  // Kept out of sight (but still able to lazy-load) until the file has loaded, so no
  // empty panel, credit line or alt text shows while loading or for a failed file (DV-7).
  wrapper.className = 'diagram is-loading';
  wrapper.setAttribute('aria-hidden', 'true');

  const panel = document.createElement('div');
  panel.className = 'diagram-panel';

  const img = document.createElement('img');
  img.setAttribute('loading', 'lazy');
  img.decoding = 'async';
  img.width = d.width;
  img.height = d.height;
  img.alt = d.alt;
  img.addEventListener('load', () => {
    wrapper.classList.remove('is-loading');
    wrapper.removeAttribute('aria-hidden');
  }, { once: true });
  img.addEventListener('error', () => {
    wrapper.remove(); // no broken-image icon or placeholder (DV-7)
    console.warn(`Guide "${guide.id}", step ${stepNumber}: diagram file "${d.src}" failed to load and was removed.`);
  }, { once: true });
  img.src = d.src;
  panel.append(img);
  wrapper.append(panel);

  const credit = typeof d.credit === 'string' ? d.credit.trim() : '';
  if (credit) {
    const line = document.createElement('p');
    line.className = 'diagram-credit';
    line.textContent = `Illustration: ${credit}`;
    wrapper.append(line);
  }
  return wrapper;
}

const NO_RESULTS_MESSAGE = 'No guides match. Try a different word or choose All categories.';

const GUIDE_HASH_PREFIX = '#guide/';
const ABOUT_HASH = '#about'; // only this exact hash opens About (about-page spec DA-1)
const ABOUT_TITLE = 'About - InstantAid';
// Opener id recorded when the footer link opens About, so returning to the list focuses
// that link (about-page AC-4.4). Guide openers are guide ids (lowercase slugs), so this
// value starts with ':' to stay distinct from them; never use it as a guide id.
const ABOUT_OPENER = ':about-link';
const LIST_TITLE = document.title;

const searchInput = document.getElementById('search-input');
const filterGroup = document.getElementById('category-filter');
const guideList = document.getElementById('guide-list');
const noResults = document.getElementById('no-results');

const listControls = document.getElementById('list-controls');
const listView = document.getElementById('list-view');
const detailView = document.getElementById('guide-detail');
const notFoundView = document.getElementById('guide-not-found');
const detailCategory = document.getElementById('detail-category');
const detailTitle = document.getElementById('detail-title');
const detailStepCount = document.getElementById('detail-step-count');
const detailSteps = document.getElementById('detail-steps');
const detailSource = document.getElementById('detail-source');
const notFoundTitle = document.getElementById('not-found-title');
const aboutView = document.getElementById('about-view');
const aboutTitle = document.getElementById('about-title');
const siteFooter = document.querySelector('.site-footer');
const aboutLink = document.querySelector('.about-link');

// The learning notice has one source: the static element in index.html.
// Copy its text into the detail, not-found and About views instead of repeating it.
const learningNoticeText = document.getElementById('learning-notice').textContent;
document.querySelectorAll('[data-learning-notice]').forEach(el => {
  el.textContent = learningNoticeText;
});

// The emergency sentence also has one source: the span inside the header banner in
// index.html (emergency-911 spec DE-1). The header itself is never re-rendered or moved.
const emergencySentenceText = document.getElementById('emergency-sentence').textContent.trim();
document.querySelectorAll('[data-emergency-sentence]').forEach(el => {
  el.textContent = emergencySentenceText;
});

let selectedCategory = ALL;
let currentView = 'list';
let isInitialRoute = true;
let pendingOpenerId = null; // set by a plain click on a "View steps" or About link, used by the next route
// History state of the guide, not-found or About entry being shown: { depth, openerId }.
// `depth` is how many entries this one is past the list entry (null if unknown, for
// example a link opened directly). It is kept in history.state so it survives reloads.
let currentEntry = null;

function matchesSearch(guide, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  return guide.title.toLowerCase().includes(q) ||
    guide.category.toLowerCase().includes(q) ||
    guide.steps.some(s => s.toLowerCase().includes(q));
}

function stepCountText(guide) {
  const n = guide.steps.length;
  return `${n} ${n === 1 ? 'step' : 'steps'}`;
}

function buildCard(guide) {
  const card = document.createElement('div');
  card.className = 'card';

  const category = document.createElement('span');
  category.className = 'category';
  category.textContent = guide.category;

  const title = document.createElement('h2');
  title.textContent = guide.title;

  const count = document.createElement('p');
  count.className = 'step-count';
  count.textContent = stepCountText(guide);

  // One control per card. Its accessible name starts with the visible text and
  // includes the guide title.
  const link = document.createElement('a');
  link.className = 'view-link';
  link.href = GUIDE_HASH_PREFIX + encodeURIComponent(guide.id);
  link.dataset.guideId = guide.id;
  link.textContent = 'View steps';
  link.setAttribute('aria-label', `View steps: ${guide.title}`);

  card.append(title, category, count, link); // heading first, so heading navigation reaches the category label
  return card;
}

function showNoResults(show) {
  const isShown = noResults.childElementCount > 0;
  if (show === isShown) return; // avoid re-announcing on every keystroke

  noResults.replaceChildren();
  if (!show) return;

  const message = document.createElement('p');
  message.textContent = NO_RESULTS_MESSAGE;

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'reset-btn';
  reset.textContent = 'Reset';
  reset.addEventListener('click', resetFilters);

  noResults.append(message, reset);
}

function renderGuides() {
  const query = searchInput.value.trim();
  const filtered = guides.filter(g =>
    (selectedCategory === ALL || g.category === selectedCategory) && matchesSearch(g, query)
  );

  guideList.replaceChildren(...filtered.map(buildCard));
  showNoResults(filtered.length === 0);
}

function selectCategory(category) {
  selectedCategory = category;
  filterGroup.querySelectorAll('button').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.category === category));
  });
  renderGuides();
}

function resetFilters() {
  searchInput.value = '';
  searchInput.focus();
  selectCategory(ALL);
}

function buildFilter() {
  [ALL, ...CATEGORIES].forEach(category => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn';
    btn.dataset.category = category;
    btn.textContent = category;
    btn.setAttribute('aria-pressed', String(category === selectedCategory));
    btn.addEventListener('click', () => selectCategory(category));
    filterGroup.appendChild(btn);
  });
}

function renderDetail(guide) {
  detailCategory.textContent = guide.category;
  detailTitle.textContent = guide.title;
  detailStepCount.textContent = stepCountText(guide);

  const diagrams = diagramsByGuide.get(guide);
  detailSteps.replaceChildren(...guide.steps.map((step, i) => {
    const li = document.createElement('li');
    const label = document.createElement('span');
    label.className = 'step-label';
    label.textContent = `Step ${i + 1}`;
    const text = document.createElement('span');
    text.className = 'step-text';
    text.textContent = step;
    li.append(label, text);
    // Optional diagram, after the step text (AC-1.2). Steps make sense without it.
    const diagram = diagrams && diagrams.get(i + 1);
    if (diagram) li.append(buildDiagram(guide, i + 1, diagram));
    return li;
  }));

  const source = typeof guide.source === 'string' ? guide.source.trim() : '';
  detailSource.textContent = source ? `Source: ${source}` : '';
  detailSource.hidden = !source;
}

// Returns the guide id named by the hash, null for the list, or undefined if the
// hash is malformed. The hash is untrusted: it is only ever used to look up a guide.
function guideIdFromHash() {
  const hash = window.location.hash;
  if (!hash.startsWith(GUIDE_HASH_PREFIX)) return null;
  try {
    return decodeURIComponent(hash.slice(GUIDE_HASH_PREFIX.length));
  } catch {
    return undefined;
  }
}

// Reads the hash into the view it asks for: { view: 'list' }, { view: 'about' }, or
// { view: 'guide', id } where id is undefined for a malformed hash (shown as not-found).
// Only an exact '#about' opens About (about-page DA-1); every other hash follows the
// guide rules, so '#About', '#about/x' and the like show the list as before.
function targetFromHash() {
  if (window.location.hash === ABOUT_HASH) return { view: 'about' };
  const id = guideIdFromHash();
  return id === null ? { view: 'list' } : { view: 'guide', id };
}

// Shows one view and hides the rest. route() calls this on start-up, which is also what
// first reveals the footer: it starts `hidden` in index.html so there is no dead About link
// without JavaScript (about-page DA-12). Keep that first route() call if this changes.
function showView(view) {
  const isList = view === 'list';
  listControls.hidden = !isList;
  listView.hidden = !isList;
  detailView.hidden = view !== 'detail';
  notFoundView.hidden = view !== 'not-found';
  aboutView.hidden = view !== 'about';
  siteFooter.hidden = view === 'about'; // no link to the page you are on (DA-2)
  currentView = view;
}

function focusListAfterReturn(openerId) {
  if (openerId === ABOUT_OPENER) {
    aboutLink.focus();
    return;
  }
  const links = [...guideList.querySelectorAll('a.view-link')];
  const opener = links.find(a => a.dataset.guideId === openerId);
  (opener || links[0] || searchInput).focus();
}

function route() {
  const previousView = currentView;
  const previousEntry = currentEntry;
  const initial = isInitialRoute;
  isInitialRoute = false;
  const openerId = pendingOpenerId;
  pendingOpenerId = null;

  const target = targetFromHash();

  if (target.view === 'list') {
    showView('list');
    document.title = LIST_TITLE;
    currentEntry = null;
    if (previousView !== 'list') focusListAfterReturn(previousEntry && previousEntry.openerId);
    return;
  }

  // Work out this entry's distance from the list (About, guide and not-found entries alike).
  // Back/forward entries and reloads already carry it in history.state; new entries get it
  // from the previous view. history.state is only trusted if it is plausible: a depth that
  // fits inside this tab's history and an opener that is a string or null. Anything else
  // (for example a forged { depth: 50 }) is treated as unknown, so "Back to all guides"
  // clears the hash in place instead of jumping far back in history.
  const saved = window.history.state;
  const savedIsValid = saved && Number.isInteger(saved.depth) && saved.depth > 0 &&
    saved.depth < window.history.length &&
    (typeof saved.openerId === 'string' || saved.openerId === null);
  if (savedIsValid) {
    currentEntry = saved;
  } else {
    let depth = null;
    let entryOpener = null;
    if (!initial && previousView === 'list') {
      depth = 1;
      entryOpener = openerId;
    } else if (!initial && previousEntry && previousEntry.depth) {
      depth = previousEntry.depth + 1;
      entryOpener = previousEntry.openerId;
    }
    currentEntry = { depth, openerId: entryOpener };
    if (depth) window.history.replaceState(currentEntry, '');
  }

  window.scrollTo(0, 0); // keep the header and banner at the top of the new view

  if (target.view === 'about') {
    showView('about');
    document.title = ABOUT_TITLE;
    aboutTitle.focus({ preventScroll: true });
    return;
  }

  const guide = target.id === undefined ? undefined : guides.find(g => g.id === target.id);
  if (guide) {
    renderDetail(guide);
    showView('detail');
    document.title = `${guide.title} - InstantAid`;
    detailTitle.focus({ preventScroll: true });
  } else {
    // Unknown id, or a malformed hash that could not be decoded.
    showView('not-found');
    document.title = 'Guide not found - InstantAid';
    notFoundTitle.focus({ preventScroll: true });
  }
}

function backToList() {
  if (currentEntry && currentEntry.depth) {
    // The list is `depth` entries back; going there keeps browser history tidy.
    window.history.go(-currentEntry.depth);
  } else {
    // Opened directly (shared link, reload of an unknown entry or typed hash): clear the
    // hash in place without leaving the page.
    const url = new URL(window.location.href);
    url.hash = '';
    window.history.replaceState(null, '', url);
    route();
  }
}

searchInput.addEventListener('input', renderGuides);

guideList.addEventListener('click', event => {
  // Ignore clicks that open the guide in another tab or window.
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a.view-link');
  if (link) pendingOpenerId = link.dataset.guideId;
});

aboutLink.addEventListener('click', event => {
  // Ignore clicks that open About in another tab or window.
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  pendingOpenerId = ABOUT_OPENER;
});

document.querySelectorAll('.back-btn').forEach(btn => btn.addEventListener('click', backToList));
window.addEventListener('hashchange', route);

buildFilter();
renderGuides();
route();
