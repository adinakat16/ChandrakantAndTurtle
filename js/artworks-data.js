/* ============================================================
   Artworks Data — Chandrakant Halyal Portfolio
   Static list. To add/edit artworks, update this file and
   commit to GitHub. Images live in assets/images/.
   ============================================================ */

window.ArtworksData = (function () {

  const ARTWORKS = [
    // ── Oil Colour ──────────────────────────────────────────
    { id: 1,  title: 'Back on Nature',        medium: 'Oil colour',  availability: 'available',    image: 'assets/images/IMG_2080-BGzmSoNf.jpg', alt: 'Back on Nature — oil colour painting by Chandrakant Halyal',          description: '' },
    { id: 2,  title: 'Life Cycle',             medium: 'Oil colour',  availability: 'available',    image: 'assets/images/IMG_2079-BMTyYoMr.jpg', alt: 'Life Cycle — oil colour painting by Chandrakant Halyal',               description: '' },
    { id: 3,  title: 'Yamuna',                 medium: 'Oil colour',  availability: 'not-for-sale', image: 'assets/images/IMG_2075-DhEffDJu.jpg', alt: 'Yamuna — oil colour painting by Chandrakant Halyal',                   description: '' },
    { id: 4,  title: 'Belife',                 medium: 'Oil colour',  availability: 'available',    image: 'assets/images/IMG_2076-CRTFqTqM.jpg', alt: 'Belife — oil colour painting by Chandrakant Halyal',                   description: '' },
    { id: 5,  title: 'Untitled — Oil Colour',  medium: 'Oil colour',  availability: 'available',    image: 'assets/images/IMG_2074-CCIJ3pmM.jpg', alt: 'Untitled — oil colour painting by Chandrakant Halyal',                  description: '' },
    { id: 6,  title: 'Untitled — Oil Colour',  medium: 'Oil colour',  availability: 'available',    image: 'assets/images/IMG_2077-DrPTDaw4.jpg', alt: 'Untitled — oil colour painting by Chandrakant Halyal',                  description: '' },
    { id: 7,  title: 'Untitled — Oil Colour',  medium: 'Oil colour',  availability: 'available',    image: 'assets/images/IMG_2078-CXjJAACw.jpg', alt: 'Untitled — oil colour painting by Chandrakant Halyal',                  description: '' },
    // ── Sculpture ───────────────────────────────────────────
    { id: 8,  title: 'Chess',                  medium: 'Sculpture',   availability: 'available',    image: 'assets/images/IMG_2081-DJ_8EkOK.jpg', alt: 'Chess — sculpture by Chandrakant Halyal',                              description: '' },
    { id: 9,  title: 'Pond of Inspiration',    medium: 'Sculpture',   availability: 'sold',         image: 'assets/images/IMG_2082-CRKUJNYd.jpg', alt: 'Pond of Inspiration — sculpture by Chandrakant Halyal',                description: '' },
    { id: 10, title: 'Survival',               medium: 'Sculpture',   availability: 'available',    image: 'assets/images/IMG_2083-YUnx3Cys.jpg', alt: 'Survival — sculpture by Chandrakant Halyal',                           description: '' },
    { id: 11, title: 'Resilience',             medium: 'Sculpture',   availability: 'available',    image: 'assets/images/IMG_2084-GmfBmAzX.jpg', alt: 'Resilience — sculpture by Chandrakant Halyal',                         description: '' },
    { id: 12, title: 'Prakriti & Sanskriti',   medium: 'Sculpture',   availability: 'not-for-sale', image: 'assets/images/IMG_2085-pIlyjQg6.jpg', alt: 'Prakriti and Sanskriti — sculpture by Chandrakant Halyal',             description: '' },
    { id: 13, title: 'Kurmavatar',             medium: 'Sculpture',   availability: 'not-for-sale', image: 'assets/images/IMG_2086-Bou89ahl.jpg', alt: 'Kurmavatar — sculpture by Chandrakant Halyal',                         description: '' },
    // ── Watercolour ─────────────────────────────────────────
    { id: 14, title: 'Chitra',                 medium: 'Watercolour', availability: 'not-for-sale', image: 'assets/images/IMG_2091-BPgmm0Eo.jpg', alt: 'Chitra — watercolour painting by Chandrakant Halyal',                  description: '' },
    { id: 15, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: 'assets/images/IMG_2088-D7Bii7PU.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 16, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: 'assets/images/IMG_2089-DyeW3O9K.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 17, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: 'assets/images/IMG_2090-qYL4cgsY.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 18, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: 'assets/images/IMG_2092-mzhGW2ZH.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 19, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: 'assets/images/IMG_2093-GwFEpNTj.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 20, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: 'assets/images/IMG_2094-tzHzoZTA.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
    { id: 21, title: 'Untitled — Watercolour', medium: 'Watercolour', availability: 'available',    image: 'assets/images/IMG_2095-DEyhlgJB.jpg', alt: 'Untitled — watercolour painting by Chandrakant Halyal',                description: '' },
  ];

  function getAll()    { return ARTWORKS; }
  function getById(id) { return ARTWORKS.find(a => a.id === id) || null; }

  return { getAll, getById };

})();
