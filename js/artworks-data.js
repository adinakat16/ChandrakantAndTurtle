/* ============================================================
   Artworks Data Layer — Chandrakant Halyal Portfolio
   Shared between gallery.js and admin.js
   ============================================================ */

window.ArtworksData = (function () {

  const STORAGE_KEY = 'ch_artworks_v1';
  const BASE = 'https://chandrakant-portfolio.vercel.app/assets/';

  /* ── Base artworks (source of truth when no admin edits exist) ── */
  const BASE_ARTWORKS = [
    // Oil Colour
    { id: 1,  title: 'Back on Nature',        medium: 'Oil colour',  availability: 'available',    image: BASE + 'IMG_2080-BGzmSoNf.jpg', alt: 'Back on Nature — oil colour painting by Chandrakant Halyal',          description: '' },
    { id: 2,  title: 'Life Cycle',             medium: 'Oil colour',  availability: 'available',    image: BASE + 'IMG_2079-BMTyYoMr.jpg', alt: 'Life Cycle — oil colour painting by Chandrakant Halyal',               description: '' },
    { id: 3,  title: 'Yamuna',                 medium: 'Oil colour',  availability: 'not-for-sale', image: BASE + 'IMG_2075-DhEffDJu.jpg', alt: 'Yamuna — oil colour painting by Chandrakant Halyal',                   description: '' },
    { id: 4,  title: 'Belife',                 medium: 'Oil colour',  availability: 'available',    image: BASE + 'IMG_2076-CRTFqTqM.jpg', alt: 'Belife — oil colour painting by Chandrakant Halyal',                   description: '' },
    { id: 5,  title: 'Untitled — Oil Colour',  medium: 'Oil colour',  availability: 'available',    image: BASE + 'IMG_2074-CCIJ3pmM.jpg', alt: 'Untitled — oil colour painting by Chandrakant Halyal',                  description: '' },
    { id: 6,  title: 'Untitled — Oil Colour',  medium: 'Oil colour',  availability: 'available',    image: BASE + 'IMG_2077-DrPTDaw4.jpg', alt: 'Untitled — oil colour painting by Chandrakant Halyal',                  description: '' },
    { id: 7,  title: 'Untitled — Oil Colour',  medium: 'Oil colour',  availability: 'available',    image: BASE + 'IMG_2078-CXjJAACw.jpg', alt: 'Untitled — oil colour painting by Chandrakant Halyal',                  description: '' },
    // Sculpture
    { id: 8,  title: 'Chess',                  medium: 'Sculpture',   availability: 'available',    image: BASE + 'IMG_2081-DJ_8EkOK.jpg', alt: 'Chess — sculpture by Chandrakant Halyal',                              description: '' },
    { id: 9,  title: 'Pond of Inspiration',    medium: 'Sculpture',   availability: 'sold',         image: BASE + 'IMG_2082-CRKUJNYd.jpg', alt: 'Pond of Inspiration — sculpture by Chandrakant Halyal',                description: '' },
    { id: 10, title: 'Survival',               medium: 'Sculpture',   availability: 'available',    image: BASE + 'IMG_2083-YUnx3Cys.jpg', alt: 'Survival — sculpture by Chandrakant Halyal',                           description: '' },
    { id: 11, title: 'Resilience',             medium: 'Sculpture',   availability: 'available',    image: BASE + 'IMG_2084-GmfBmAzX.jpg', alt: 'Resilience — sculpture by Chandrakant Halyal',                         description: '' },
    { id: 12, title: 'Prakriti & Sanskriti',   medium: 'Sculpture',   availability: 'not-for-sale', image: BASE + 'IMG_2085-pIlyjQg6.jpg', alt: 'Prakriti and Sanskriti — sculpture by Chandrakant Halyal',             description: '' },
    { id: 13, title: 'Kurmavatar',             medium: 'Sculpture',   availability: 'not-for-sale', image: BASE + 'IMG_2086-Bou89ahl.jpg', alt: 'Kurmavatar — sculpture by Chandrakant Halyal',                         description: '' },
    // Watercolour
    { id: 14, title: 'Chitra',                 medium: 'Watercolour', availability: 'not-for-sale', image: BASE + 'IMG_2091-BPgmm0Eo.jpg', alt: 'Chitra — watercolour painting by Chandrakant Halyal',                  description: '' },
    { id: 15, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: BASE + 'IMG_2088-D7Bii7PU.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 16, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: BASE + 'IMG_2089-DyeW3O9K.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 17, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: BASE + 'IMG_2090-qYL4cgsY.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 18, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: BASE + 'IMG_2092-mzhGW2ZH.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 19, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: BASE + 'IMG_2093-GwFEpNTj.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 20, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: BASE + 'IMG_2094-tzHzoZTA.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 21, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: BASE + 'IMG_2095-DEyhlgJB.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
  ];

  /* ── Public API ── */

  function getAll() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    // Return a deep copy of base data so callers can't mutate it
    return JSON.parse(JSON.stringify(BASE_ARTWORKS));
  }

  function getById(id) {
    return getAll().find(a => a.id === id) || null;
  }

  function save(artworks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(artworks));
  }

  function add(fields) {
    const list = getAll();
    const maxId = list.reduce((m, a) => Math.max(m, a.id), 0);
    const artwork = {
      id:           maxId + 1,
      title:        fields.title        || 'Untitled',
      medium:       fields.medium       || 'Oil colour',
      availability: fields.availability ?? '',      // '' = no badge
      image:        fields.image        || '',
      alt:          fields.alt          || `${fields.title || 'Artwork'} by Chandrakant Halyal`,
      description:  fields.description  || '',
    };
    list.push(artwork);
    save(list);
    return artwork;
  }

  function update(id, fields) {
    const list = getAll();
    const i = list.findIndex(a => a.id === id);
    if (i === -1) return false;
    list[i] = { ...list[i], ...fields };
    save(list);
    return true;
  }

  function remove(id) {
    save(getAll().filter(a => a.id !== id));
  }

  function resetToDefaults() {
    localStorage.removeItem(STORAGE_KEY);
  }

  return { getAll, getById, save, add, update, remove, resetToDefaults };

})();
