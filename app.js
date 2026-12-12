// Topic categories, in alphabetical order. This is the only list of allowed
// categories; the filter buttons are built from it. Categories group study
// material by subject and must never imply severity or priority.
const CATEGORIES = ['Burns', 'Cuts and Wounds', 'Sprains and Strains'];
const ALL = 'All';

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

const searchInput = document.getElementById('search-input');
const filterGroup = document.getElementById('category-filter');
const guideList = document.getElementById('guide-list');
const noResults = document.getElementById('no-results');

let selectedCategory = ALL;

function matchesSearch(guide, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  return guide.title.toLowerCase().includes(q) ||
    guide.category.toLowerCase().includes(q) ||
    guide.steps.some(s => s.toLowerCase().includes(q));
}

function buildCard(guide) {
  const card = document.createElement('div');
  card.className = 'card';

  const category = document.createElement('span');
  category.className = 'category';
  category.textContent = guide.category;

  const title = document.createElement('h2');
  title.textContent = guide.title;

  const list = document.createElement('ol');
  guide.steps.forEach(step => {
    const li = document.createElement('li');
    li.textContent = step;
    list.appendChild(li);
  });

  card.append(title, category, list); // heading first, so heading navigation reaches the category label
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

searchInput.addEventListener('input', renderGuides);

buildFilter();
renderGuides();
