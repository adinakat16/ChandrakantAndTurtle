/* ============================================================
   Media Links Data Layer — Chandrakant Halyal Portfolio
   Shared between page renders and admin.js
   ============================================================ */

window.MediaLinksData = (function () {

  const STORAGE_KEY = 'ch_media_links_v1';

  /* ── Base links (all provided reference URLs) ── */
  const BASE_LINKS = [
    // Exhibitions
    { id: 1,  title: 'Exhibition at Monalisa Kalagram',        category: 'Exhibition',    platform: 'Instagram', url: 'https://www.instagram.com/p/DY1j5dNOH7i/' },
    { id: 2,  title: 'Exhibition reel — Monalisa Kalagram',    category: 'Exhibition',    platform: 'Instagram', url: 'https://www.instagram.com/reel/DYpBmh1sC5i/' },
    { id: 3,  title: 'Monalisa Kalagram — opening',            category: 'Exhibition',    platform: 'Instagram', url: 'https://www.instagram.com/reel/DYuCDO_Ob6W/' },
    { id: 4,  title: 'Devrai Art Village — exhibition recap',  category: 'Exhibition',    platform: 'Facebook',  url: 'https://www.facebook.com/DevraiArtVillage/posts/yesterday-at-this-time-we-were-at-monalisa-kalagram-for-our-artist-chandrakant-h' },
    { id: 5,  title: 'Devrai Art Village — exhibition photos', category: 'Exhibition',    platform: 'Facebook',  url: 'https://www.facebook.com/DevraiArtVillage/photos/2591240010941862/' },
    { id: 6,  title: 'Devrai Art Village — reel',              category: 'Exhibition',    platform: 'Instagram', url: 'https://www.instagram.com/reel/DMwZOnayHr6/' },
    // Conservation & Recognition
    { id: 7,  title: 'ITCAN Saturday Saviour Feature',         category: 'Recognition',   platform: 'Facebook',  url: 'https://www.facebook.com/itcanindia/posts/saturdaysaviour-today-we-are-ecstatic-to-feature-mr-chandrakant-halyal-from-kolh/31093' },
    { id: 8,  title: 'Turtle conservation recognition',        category: 'Recognition',   platform: 'Instagram', url: 'https://www.instagram.com/p/DJ_U4nAsAT5/' },
    // Turtle Prosthetic
    { id: 9,  title: "India's first prosthetic turtle flipper — video", category: 'Press', platform: 'YouTube',   url: 'https://www.youtube.com/watch?v=i_D8hdgoXCY' },
    { id: 10, title: 'Prosthetic flipper — news coverage',     category: 'Press',         platform: 'Facebook',  url: 'https://www.facebook.com/jayant.be.joshi/photos/artist-chandrakant-halyal-has-successfully-designed-a-prosthetic-leg-for-a-sea-t' },
    // Events
    { id: 11, title: 'Live session — reel',                    category: 'Event',         platform: 'Instagram', url: 'https://www.instagram.com/reel/DYuTEfJyXWV/' },
    { id: 12, title: 'Workshop / session',                     category: 'Event',         platform: 'Instagram', url: 'https://www.instagram.com/p/DVI2Ifzk6_7/' },
    { id: 13, title: 'Event highlights — reel',                category: 'Event',         platform: 'Instagram', url: 'https://www.instagram.com/reel/DYoAERNIGZz/' },
    // Social profiles
    { id: 14, title: 'Instagram — @chandrakanthalyal',         category: 'Profile',       platform: 'Instagram', url: 'https://www.instagram.com/chandrakanthalyal/' },
    { id: 15, title: 'X (Twitter) — @chandrahalyal',          category: 'Profile',       platform: 'X',         url: 'https://x.com/chandrahalyal' },
  ];

  const PLATFORM_ICONS = {
    Instagram: '&#x1F4F7;',
    YouTube:   '&#x25B6;',
    Facebook:  '&#x1F30D;',
    X:         '&#x1D54F;',
    Other:     '&#x1F517;',
  };

  const CATEGORIES = ['Exhibition', 'Conservation', 'Recognition', 'Press', 'Event', 'Profile'];

  function getAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return JSON.parse(JSON.stringify(BASE_LINKS));
  }

  function save(links) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
  }

  function add(fields) {
    const list = getAll();
    const maxId = list.reduce((m, l) => Math.max(m, l.id), 0);
    const link = {
      id:       maxId + 1,
      title:    fields.title    || 'Untitled',
      category: fields.category || 'Other',
      platform: fields.platform || 'Other',
      url:      fields.url      || '#',
    };
    list.push(link);
    save(list);
    return link;
  }

  function update(id, fields) {
    const list = getAll();
    const i = list.findIndex(l => l.id === id);
    if (i === -1) return false;
    list[i] = { ...list[i], ...fields };
    save(list);
    return true;
  }

  function remove(id) {
    save(getAll().filter(l => l.id !== id));
  }

  function getIcon(platform) {
    return PLATFORM_ICONS[platform] || PLATFORM_ICONS.Other;
  }

  function resetToDefaults() {
    localStorage.removeItem(STORAGE_KEY);
  }

  return { getAll, save, add, update, remove, getIcon, resetToDefaults, CATEGORIES };

})();
