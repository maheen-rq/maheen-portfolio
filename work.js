// Work page filters.
//
// Each filter has its own layout, copied from the Figma frames. A layout is a
// list of rows. Each row says how wide its cards are and which projects go in it:
//   'wide-narrow'  = big card then small card     'narrow-wide' = small then big
//   'half'         = two equal cards              'full'        = one full-width card
// To change what a filter shows, edit the lists below.

const LAYOUTS = {
  'all': [
    ['wide-narrow', ['saas', 'jump']],
    ['narrow-wide', ['alerti', 'careem-incentives']],
    ['wide-narrow', ['careem-blocking', 'careem-scorecard']],
    ['narrow-wide', ['pioneer', 'al-ghurair']],
    ['full',        ['venturedive']]
  ],
  'ux-strategy': [
    ['half',        ['saas', 'careem-incentives']],
    ['wide-narrow', ['careem-blocking', 'careem-scorecard']]
  ],
  'mobile-app': [
    ['half',        ['saas', 'careem-incentives']],
    ['wide-narrow', ['careem-blocking', 'careem-scorecard']],
    ['narrow-wide', ['pioneer', 'al-ghurair']],
    ['full',        ['venturedive']]
  ],
  'web': [
    ['full',        ['saas']],
    ['half',        ['alerti', 'jump']],
    ['narrow-wide', ['pioneer', 'al-ghurair']],
    ['full',        ['venturedive']]
  ],
  'web-mobile': [
    ['full',        ['saas']],
    ['narrow-wide', ['pioneer', 'al-ghurair']],
    ['full',        ['venturedive']]
  ]
};

const list = document.getElementById('work-list');
const count = document.getElementById('work-count');
const chips = document.querySelectorAll('.chip');

// Collect every card once, keyed by its data-id
const cards = {};
list.querySelectorAll('.card').forEach(function (card) {
  cards[card.dataset.id] = card;
});

function show(filter) {
  if (!LAYOUTS[filter]) filter = 'all';

  // Rebuild the rows for this filter
  list.innerHTML = '';
  let total = 0;
  LAYOUTS[filter].forEach(function (row) {
    const rowEl = document.createElement('div');
    rowEl.className = 'work-row row-' + row[0];
    row[1].forEach(function (id) {
      rowEl.appendChild(cards[id]);
      total += 1;
    });
    list.appendChild(rowEl);
  });

  // Update the pills and the count
  chips.forEach(function (chip) {
    chip.setAttribute('aria-pressed', chip.dataset.filter === filter ? 'true' : 'false');
  });
  count.textContent = total + (total === 1 ? ' project' : ' projects');
}

chips.forEach(function (chip) {
  chip.addEventListener('click', function () {
    const filter = chip.dataset.filter;
    show(filter);
    // Put the filter in the address so it can be shared, e.g. work.html#web
    history.replaceState(null, '', filter === 'all' ? location.pathname : '#' + filter);
  });
});

// Open the right filter if the address has one (work.html#mobile-app)
function fromAddress() { show(location.hash.replace('#', '') || 'all'); }
window.addEventListener('hashchange', fromAddress);
fromAddress();
