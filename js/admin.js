/* ============================================================
   Admin Panel Logic — Chandrakant Halyal Portfolio
   Depends on: artworks-data.js, media-links-data.js
   ============================================================ */

/* ── Auth ──────────────────────────────────────────────────── */
// Note: client-side password check — protects against casual visitors only.
// For stronger protection, move to a server-side auth system.
const PASS_KEY = 'ch_admin_session';
const PASS_ENCODED = 'dHVydGxlYW5kaWxhaXNsaWZl'; // base64: turtleandilaislife

function isLoggedIn() {
  return sessionStorage.getItem(PASS_KEY) === '1';
}
function login(pwd) {
  return pwd === atob(PASS_ENCODED);
}
function logout() {
  sessionStorage.removeItem(PASS_KEY);
  location.reload();
}

/* ── Toast ─────────────────────────────────────────────────── */
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ── Utility ────────────────────────────────────────────────── */
function $(id) { return document.getElementById(id); }

function availLabel(val) {
  if (!val) return '<span class="avail-pill avail-none">No badge</span>';
  const map = {
    available:    '<span class="avail-pill avail-available">Available</span>',
    sold:         '<span class="avail-pill avail-sold">Sold</span>',
    'not-for-sale':'<span class="avail-pill avail-not-for-sale">Not for sale</span>',
  };
  return map[val] || '<span class="avail-pill avail-none">—</span>';
}

/* ══════════════════════════════════════════════════════════════
   ARTWORKS PANEL
══════════════════════════════════════════════════════════════ */
let editingArtworkId = null;

function renderArtworksTable() {
  const wrap = $('artworks-table-wrap');
  const artworks = ArtworksData.getAll();

  if (!artworks.length) {
    wrap.innerHTML = '<div class="empty-state">No artworks yet. Add one above.</div>';
    return;
  }

  wrap.innerHTML = `
    <table class="artworks-table">
      <thead>
        <tr>
          <th style="width:64px;">Image</th>
          <th>Title</th>
          <th>Medium</th>
          <th>Availability</th>
          <th style="width:120px;">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${artworks.map(a => `
          <tr>
            <td>
              ${a.image
                ? `<img class="thumb" src="${a.image}" alt="${a.alt || ''}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="thumb-placeholder" style="display:none;">🖼</div>`
                : `<div class="thumb-placeholder">🖼</div>`}
            </td>
            <td>
              <div class="cell-title">${a.title}</div>
              ${a.description ? `<div class="cell-meta">${a.description.substring(0,60)}${a.description.length > 60 ? '…' : ''}</div>` : ''}
            </td>
            <td style="font-size:13px; color:var(--stone);">${a.medium}</td>
            <td>${availLabel(a.availability)}</td>
            <td>
              <div class="cell-actions">
                <button class="btn btn-secondary btn-sm" onclick="editArtwork(${a.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteArtwork(${a.id})">Delete</button>
              </div>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function showArtworkForm(artwork) {
  const panel = $('artwork-form-panel');
  panel.classList.add('show');
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  if (artwork) {
    $('artwork-form-title').textContent = 'Edit artwork';
    $('artwork-id').value         = artwork.id;
    $('aw-title').value           = artwork.title;
    $('aw-medium').value          = artwork.medium;
    $('aw-image').value           = artwork.image;
    $('aw-description').value     = artwork.description || '';
    $('aw-availability').value    = artwork.availability || '';
    $('aw-alt').value             = artwork.alt || '';
    updateImagePreview(artwork.image);
    editingArtworkId = artwork.id;
  } else {
    $('artwork-form-title').textContent = 'Add new artwork';
    $('artwork-form').reset();
    $('artwork-id').value = '';
    updateImagePreview('');
    editingArtworkId = null;
  }
}

function hideArtworkForm() {
  $('artwork-form-panel').classList.remove('show');
  $('artwork-form').reset();
  editingArtworkId = null;
  updateImagePreview('');
}

function updateImagePreview(url) {
  const img = $('aw-preview-img');
  const placeholder = document.querySelector('.img-preview-placeholder');
  if (url && url.startsWith('http')) {
    img.src = url;
    img.style.display = 'block';
    if (placeholder) placeholder.style.display = 'none';
  } else {
    img.src = '';
    img.style.display = 'none';
    if (placeholder) placeholder.style.display = '';
  }
}

function editArtwork(id) {
  const artwork = ArtworksData.getById(id);
  if (artwork) showArtworkForm(artwork);
}

function deleteArtwork(id) {
  const artwork = ArtworksData.getById(id);
  if (!artwork) return;
  if (!confirm(`Delete "${artwork.title}"? This cannot be undone.`)) return;
  ArtworksData.remove(id);
  renderArtworksTable();
  showToast(`"${artwork.title}" deleted.`);
}

function initArtworksPanel() {
  renderArtworksTable();

  // Add button
  $('artwork-add-btn').addEventListener('click', () => {
    const panel = $('artwork-form-panel');
    if (panel.classList.contains('show') && editingArtworkId === null) {
      hideArtworkForm();
    } else {
      showArtworkForm(null);
    }
  });

  // Cancel
  $('artwork-cancel-btn').addEventListener('click', hideArtworkForm);

  // Image URL preview
  $('aw-image').addEventListener('input', e => updateImagePreview(e.target.value));

  // Save
  $('artwork-form').addEventListener('submit', e => {
    e.preventDefault();
    const title       = $('aw-title').value.trim();
    const medium      = $('aw-medium').value;
    const image       = $('aw-image').value.trim();
    const description = $('aw-description').value.trim();
    const availability= $('aw-availability').value;
    const altInput    = $('aw-alt').value.trim();
    const alt         = altInput || `${title} — ${medium.toLowerCase()} by Chandrakant Halyal`;

    if (!title) { alert('Title is required.'); return; }

    const fields = { title, medium, image, description, availability, alt };

    if (editingArtworkId !== null) {
      ArtworksData.update(editingArtworkId, fields);
      showToast(`"${title}" updated.`);
    } else {
      ArtworksData.add(fields);
      showToast(`"${title}" added.`);
    }

    hideArtworkForm();
    renderArtworksTable();
  });

  // Reset
  $('artwork-reset-btn').addEventListener('click', () => {
    if (!confirm('Reset all artworks to the original defaults? Any admin changes will be lost.')) return;
    ArtworksData.resetToDefaults();
    renderArtworksTable();
    showToast('Artworks reset to defaults.');
  });
}

/* ══════════════════════════════════════════════════════════════
   MEDIA LINKS PANEL
══════════════════════════════════════════════════════════════ */
let editingMediaId = null;

const PLATFORM_LABEL = { Instagram: '📷', YouTube: '▶', Facebook: '🌐', X: '𝕏', Other: '🔗' };

function renderMediaTable() {
  const wrap = $('media-table-wrap');
  const links = MediaLinksData.getAll();

  if (!links.length) {
    wrap.innerHTML = '<div class="empty-state">No media links yet. Add one above.</div>';
    return;
  }

  wrap.innerHTML = `
    <table class="artworks-table">
      <thead>
        <tr>
          <th style="width:40px;">Src</th>
          <th>Title</th>
          <th>Category</th>
          <th style="width:120px;">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${links.map(l => `
          <tr>
            <td style="font-size:18px; text-align:center;">${PLATFORM_LABEL[l.platform] || '🔗'}</td>
            <td>
              <div class="cell-title"><a href="${l.url}" target="_blank" rel="noopener">${l.title}</a></div>
              <div class="cell-meta">${l.platform}</div>
            </td>
            <td>
              <span class="avail-pill avail-available" style="background:#F0EDE8;color:var(--dark);">${l.category}</span>
            </td>
            <td>
              <div class="cell-actions">
                <button class="btn btn-secondary btn-sm" onclick="editMedia(${l.id})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteMedia(${l.id})">Delete</button>
              </div>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function showMediaForm(link) {
  const panel = $('media-form-panel');
  panel.classList.add('show');
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  if (link) {
    $('media-form-title').textContent = 'Edit media link';
    $('media-id').value       = link.id;
    $('ml-title').value       = link.title;
    $('ml-url').value         = link.url;
    $('ml-category').value    = link.category;
    $('ml-platform').value    = link.platform;
    editingMediaId = link.id;
  } else {
    $('media-form-title').textContent = 'Add media link';
    $('media-form').reset();
    $('media-id').value = '';
    editingMediaId = null;
  }
}

function hideMediaForm() {
  $('media-form-panel').classList.remove('show');
  $('media-form').reset();
  editingMediaId = null;
}

function editMedia(id) {
  const link = MediaLinksData.getAll().find(l => l.id === id);
  if (link) showMediaForm(link);
}

function deleteMedia(id) {
  const link = MediaLinksData.getAll().find(l => l.id === id);
  if (!link) return;
  if (!confirm(`Delete "${link.title}"?`)) return;
  MediaLinksData.remove(id);
  renderMediaTable();
  showToast(`Link deleted.`);
}

function initMediaPanel() {
  renderMediaTable();

  $('media-add-btn').addEventListener('click', () => {
    const panel = $('media-form-panel');
    if (panel.classList.contains('show') && editingMediaId === null) {
      hideMediaForm();
    } else {
      showMediaForm(null);
    }
  });

  $('media-cancel-btn').addEventListener('click', hideMediaForm);

  $('media-form').addEventListener('submit', e => {
    e.preventDefault();
    const title    = $('ml-title').value.trim();
    const url      = $('ml-url').value.trim();
    const category = $('ml-category').value;
    const platform = $('ml-platform').value;

    if (!title || !url) { alert('Title and URL are required.'); return; }

    const fields = { title, url, category, platform };

    if (editingMediaId !== null) {
      MediaLinksData.update(editingMediaId, fields);
      showToast('Link updated.');
    } else {
      MediaLinksData.add(fields);
      showToast('Link added.');
    }

    hideMediaForm();
    renderMediaTable();
  });

  $('media-reset-btn').addEventListener('click', () => {
    if (!confirm('Reset all media links to defaults?')) return;
    MediaLinksData.resetToDefaults();
    renderMediaTable();
    showToast('Media links reset to defaults.');
  });
}

/* ══════════════════════════════════════════════════════════════
   TABS
══════════════════════════════════════════════════════════════ */
function initTabs() {
  document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      $('panel-' + tab.dataset.panel).classList.add('active');
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   BOOT
══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  if (isLoggedIn()) {
    $('login-screen').style.display = 'none';
    $('admin-screen').classList.add('show');
    initTabs();
    initArtworksPanel();
    initMediaPanel();
  }

  /* Login form */
  $('login-form').addEventListener('submit', e => {
    e.preventDefault();
    const pwd = $('password-input').value;
    if (login(pwd)) {
      sessionStorage.setItem(PASS_KEY, '1');
      $('login-screen').style.display = 'none';
      $('admin-screen').classList.add('show');
      initTabs();
      initArtworksPanel();
      initMediaPanel();
    } else {
      $('login-error').classList.add('show');
      $('password-input').value = '';
      $('password-input').focus();
    }
  });

  /* Logout */
  $('logout-btn').addEventListener('click', logout);
});
