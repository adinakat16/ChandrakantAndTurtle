/* ============================================================
   Media Links Data — Chandrakant Halyal Portfolio
   Static list. To add/edit links, update this file and commit.
   ============================================================ */

window.MediaLinksData = (function () {

  const LINKS = [
    { id: 1,  title: 'Exhibition at Monalisa Kalagram',              category: 'Exhibition',  platform: 'Instagram', url: 'https://www.instagram.com/p/DY1j5dNOH7i/' },
    { id: 2,  title: 'Exhibition reel — Monalisa Kalagram',          category: 'Exhibition',  platform: 'Instagram', url: 'https://www.instagram.com/reel/DYpBmh1sC5i/' },
    { id: 3,  title: 'Monalisa Kalagram — opening',                  category: 'Exhibition',  platform: 'Instagram', url: 'https://www.instagram.com/reel/DYuCDO_Ob6W/' },
    { id: 4,  title: 'Devrai Art Village — exhibition recap',         category: 'Exhibition',  platform: 'Facebook',  url: 'https://www.facebook.com/DevraiArtVillage/posts/yesterday-at-this-time-we-were-at-monalisa-kalagram-for-our-artist-chandrakant-h' },
    { id: 5,  title: 'Devrai Art Village — exhibition photos',        category: 'Exhibition',  platform: 'Facebook',  url: 'https://www.facebook.com/DevraiArtVillage/photos/2591240010941862/' },
    { id: 6,  title: 'Devrai Art Village — reel',                    category: 'Exhibition',  platform: 'Instagram', url: 'https://www.instagram.com/reel/DMwZOnayHr6/' },
    { id: 7,  title: 'ITCAN Saturday Saviour Feature',               category: 'Recognition', platform: 'Facebook',  url: 'https://www.facebook.com/itcanindia/posts/saturdaysaviour-today-we-are-ecstatic-to-feature-mr-chandrakant-halyal-from-kolh/31093' },
    { id: 8,  title: 'Turtle conservation recognition',              category: 'Recognition', platform: 'Instagram', url: 'https://www.instagram.com/p/DJ_U4nAsAT5/' },
    { id: 9,  title: "India's first prosthetic turtle flipper — video", category: 'Press',    platform: 'YouTube',   url: 'https://www.youtube.com/watch?v=i_D8hdgoXCY' },
    { id: 10, title: 'Prosthetic flipper — news coverage',           category: 'Press',       platform: 'Facebook',  url: 'https://www.facebook.com/jayant.be.joshi/photos/artist-chandrakant-halyal-has-successfully-designed-a-prosthetic-leg-for-a-sea-t' },
    { id: 11, title: 'Live session — reel',                          category: 'Event',       platform: 'Instagram', url: 'https://www.instagram.com/reel/DYuTEfJyXWV/' },
    { id: 12, title: 'Workshop / session',                           category: 'Event',       platform: 'Instagram', url: 'https://www.instagram.com/p/DVI2Ifzk6_7/' },
    { id: 13, title: 'Event highlights — reel',                      category: 'Event',       platform: 'Instagram', url: 'https://www.instagram.com/reel/DYoAERNIGZz/' },
    { id: 14, title: 'Instagram — @chandrakanthalyal',               category: 'Profile',     platform: 'Instagram', url: 'https://www.instagram.com/chandrakanthalyal/' },
    { id: 15, title: 'X (Twitter) — @chandrahalyal',                 category: 'Profile',     platform: 'X',         url: 'https://x.com/chandrahalyal' },
  ];

  const ICON = { Instagram: '📷', YouTube: '▶', Facebook: '🌐', X: '𝕏', Other: '🔗' };

  function getAll()      { return LINKS; }
  function getIcon(p)    { return ICON[p] || ICON.Other; }

  return { getAll, getIcon };

})();
