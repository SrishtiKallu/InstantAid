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

const NO_RESULTS_MESSAGE = 'No guides match. Try a different word or choose All categories.';

const GUIDE_HASH_PREFIX = '#guide/';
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

// The learning notice has one source: the static element in index.html.
// Copy its text into the detail and not-found views instead of repeating it.
const learningNoticeText = document.getElementById('learning-notice').textContent;
document.querySelectorAll('[data-learning-notice]').forEach(el => {
  el.textContent = learningNoticeText;
});

// The emergency sentence also has one source: a static template in index.html.
const emergencySentenceText = document.getElementById('emergency-sentence').content.textContent.trim();
document.querySelectorAll('[data-emergency-sentence]').forEach(el => {
  el.textContent = emergencySentenceText;
});

let selectedCategory = ALL;
let currentView = 'list';
let isInitialRoute = true;
let pendingOpenerId = null; // set by a plain click on a "View steps" link, used by the next route
// History state of the guide or not-found entry being shown: { depth, openerId }.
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

  detailSteps.replaceChildren(...guide.steps.map((step, i) => {
    const li = document.createElement('li');
    const label = document.createElement('span');
    label.className = 'step-label';
    label.textContent = `Step ${i + 1}`;
    const text = document.createElement('span');
    text.className = 'step-text';
    text.textContent = step;
    li.append(label, text);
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

function showView(view) {
  const isList = view === 'list';
  listControls.hidden = !isList;
  listView.hidden = !isList;
  detailView.hidden = view !== 'detail';
  notFoundView.hidden = view !== 'not-found';
  currentView = view;
}

function focusListAfterReturn(openerId) {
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

  const id = guideIdFromHash();

  if (id === null) {
    showView('list');
    document.title = LIST_TITLE;
    currentEntry = null;
    if (previousView !== 'list') focusListAfterReturn(previousEntry && previousEntry.openerId);
    return;
  }

  // Work out this entry's distance from the list. Back/forward entries and reloads
  // already carry it in history.state; new entries get it from the previous view.
  const saved = window.history.state;
  if (saved && Number.isInteger(saved.depth) && saved.depth > 0) {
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

  const guide = id === undefined ? undefined : guides.find(g => g.id === id);
  window.scrollTo(0, 0); // keep the header and banner at the top of the new view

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

document.querySelectorAll('.back-btn').forEach(btn => btn.addEventListener('click', backToList));
window.addEventListener('hashchange', route);

buildFilter();
renderGuides();
route();
