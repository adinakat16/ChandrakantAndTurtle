/* ============================================================
   Gallery — Filter, Cards, Artwork Detail Modal
   Depends on: artworks-data.js (must load first)
   Chandrakant Halyal Portfolio
   ============================================================ */

/* ── Badge helpers ── */
const BADGE_MAP = {
  'available':    { cls: 'badge-available', label: 'Available' },
  'sold':         { cls: 'badge-sold',      label: 'Sold' },
  'not-for-sale': { cls: 'badge-nfs',       label: 'Not for sale' },
};

function badgeHtml(availability) {
  if (!availability) return ''; // empty flag = no badge at all
  const b = BADGE_MAP[availability];
  if (!b) return '';
  return `<span class="badge ${b.cls}">${b.label}</span>`;
}

const ENQUIRY_EMAIL = 'chandrakanthalyal4@gmail.com';

function openEnquiry(artwork) {
  var subject = encodeURIComponent('Enquiry about "' + artwork.title + '"');
  var body    = encodeURIComponent(
    'Hello Chandrakant,\n\n'
    + 'I came across your work "' + artwork.title + '" (' + artwork.medium + ') on your website'
    + ' and would love to know more.\n\n'
    + 'Looking forward to hearing from you.'
  );
  window.location.href = 'mailto:' + ENQUIRY_EMAIL + '?subject=' + subject + '&body=' + body;
}

/* ── Artwork card (gallery grid) ── */
function cardHtml(artwork) {
  return `
    <article class="artwork-card"
      data-artwork-id="${artwork.id}"
      data-medium="${artwork.medium}"
      data-availability="${artwork.availability}"
      role="button"
      tabindex="0"
      aria-label="View ${artwork.title}">
      <div class="artwork-card-img">
        <img data-src="${artwork.image}" alt="${artwork.alt}" width="600" height="450">
        <div class="artwork-card-overlay" aria-hidden="true">
          <span class="btn">View details</span>
        </div>
      </div>
      <div class="artwork-card-body">
        <span class="artwork-card-medium">${artwork.medium}</span>
        <h3 class="artwork-card-title">${artwork.title}</h3>
        ${badgeHtml(artwork.availability)}
      </div>
    </article>
  `;
}

/* ── Gallery filter + render ── */
function renderGallery(filter) {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  const artworks = window.ArtworksData ? window.ArtworksData.getAll() : [];

  let filtered;
  if (filter === 'all') {
    filtered = artworks;
  } else if (filter === 'available') {
    filtered = artworks.filter(a => a.availability === 'available');
  } else {
    filtered = artworks.filter(a => a.medium.toLowerCase() === filter.toLowerCase());
  }

  if (!filtered.length) {
    grid.innerHTML = '<p class="gallery-empty">No works found for this filter.</p>';
    return;
  }

  grid.innerHTML = filtered.map(cardHtml).join('');
  attachCardListeners(grid);
  lazyLoadNew(grid);
}

function initGallery() {
  const tabs = document.querySelectorAll('.filter-tab');
  if (!tabs.length) return;

  let activeFilter = 'all';
  renderGallery(activeFilter);

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.dataset.filter;
      renderGallery(activeFilter);
    });
  });
}

/* ── Modal ── */
function injectModal() {
  if (document.getElementById('artwork-modal')) return;
  const el = document.createElement('div');
  el.id = 'artwork-modal';
  el.className = 'artwork-modal';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', 'Artwork detail');
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="artwork-modal-scrim" id="modal-scrim"></div>
    <div class="artwork-modal-panel" id="modal-panel">
      <button class="artwork-modal-close" id="modal-close" aria-label="Close artwork detail">✕</button>
      <div class="artwork-modal-img-wrap">
        <img id="modal-img" src="" alt="" width="900" height="675">
      </div>
      <div class="artwork-modal-body">
        <span class="artwork-card-medium" id="modal-medium"></span>
        <h2 class="artwork-modal-title" id="modal-title"></h2>
        <div class="artwork-modal-desc" id="modal-desc"></div>
        <div class="artwork-modal-badge" id="modal-badge"></div>
        <div class="artwork-modal-footer">
          <button id="modal-enquire" class="artwork-modal-enquire-link" type="button">
            Enquire about this work →
          </button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(el);

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-scrim').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(artworkId) {
  const data = window.ArtworksData ? window.ArtworksData.getById(artworkId) : null;

  // Fallback: read from inline data attribute (for home page hardcoded cards)
  const card = document.querySelector(`[data-artwork-id="${artworkId}"]`);
  let artwork = data;
  if (!artwork && card) {
    artwork = {
      id:           parseInt(artworkId),
      title:        card.querySelector('.artwork-card-title')?.textContent || '',
      medium:       card.querySelector('.artwork-card-medium')?.textContent || '',
      availability: card.dataset.availability || '',
      image:        card.querySelector('img')?.src || card.querySelector('img')?.dataset.src || '',
      alt:          card.querySelector('img')?.alt || '',
      description:  card.dataset.description || '',
    };
  }
  if (!artwork) return;

  const modal  = document.getElementById('artwork-modal');
  const img    = document.getElementById('modal-img');
  img.src      = artwork.image;
  img.alt      = artwork.alt || artwork.title;
  document.getElementById('modal-medium').textContent  = artwork.medium;
  document.getElementById('modal-title').textContent   = artwork.title;

  const descEl = document.getElementById('modal-desc');
  if (artwork.description) {
    descEl.innerHTML = `<p>${artwork.description.replace(/\n/g, '</p><p>')}</p>`;
    descEl.style.display = '';
  } else {
    descEl.innerHTML = '';
    descEl.style.display = 'none';
  }

  document.getElementById('modal-badge').innerHTML = badgeHtml(artwork.availability);
  const enquireBtn = document.getElementById('modal-enquire');
  enquireBtn.onclick = function () { openEnquiry(artwork); };

  modal.setAttribute('aria-hidden', 'false');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Scroll panel to top
  const panel = document.getElementById('modal-panel');
  if (panel) panel.scrollTop = 0;

  // Focus the close button for accessibility
  setTimeout(() => document.getElementById('modal-close')?.focus(), 50);
}

function closeModal() {
  const modal = document.getElementById('artwork-modal');
  if (!modal) return;
  modal.setAttribute('aria-hidden', 'true');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Attach click handlers to cards ── */
function attachCardListeners(root) {
  root = root || document;
  root.querySelectorAll('.artwork-card[data-artwork-id]').forEach(card => {
    // Avoid double-binding
    if (card.dataset.modalBound) return;
    card.dataset.modalBound = '1';

    function openFromCard(e) {
      e.preventDefault();
      // Don't trigger if clicking the enquire link inside the card
      if (e.target.closest('a')) return;
      openModal(parseInt(card.dataset.artworkId));
    }

    card.addEventListener('click', openFromCard);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(parseInt(card.dataset.artworkId));
      }
    });
  });
}

/* ── Lazy load for newly injected images ── */
function lazyLoadNew(root) {
  const imgs = (root || document).querySelectorAll('img[data-src]');
  if (!imgs.length) return;
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
      img.addEventListener('load',  () => img.classList.add('img-loaded'), { once: true });
      img.addEventListener('error', () => img.classList.add('img-loaded'), { once: true });
      obs.unobserve(img);
    });
  }, { rootMargin: '200px 0px' });
  imgs.forEach(img => observer.observe(img));
}

/* ── Init on DOM ready ── */
document.addEventListener('DOMContentLoaded', () => {
  injectModal();

  // Gallery page rendering
  if (document.getElementById('gallery-grid')) {
    initGallery();
  }

  // Home page / any page: attach modal listeners to pre-rendered cards
  attachCardListeners(document);
});
