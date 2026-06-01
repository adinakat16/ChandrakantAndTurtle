/* ============================================================
   Shared Components — Nav + Footer
   Chandrakant Halyal Portfolio
   ============================================================ */

const LOGO_SVG = `<svg viewBox="0 0 200 44" xmlns="http://www.w3.org/2000/svg"
  aria-label="Chandrakant Halyal — Artist and Conservationist">
  <g class="turtle-mark" fill="#5C6645">
    <ellipse cx="14" cy="20" rx="11" ry="14"/>
    <ellipse cx="30" cy="20" rx="11" ry="14"/>
    <ellipse cx="22" cy="5" rx="5" ry="5"/>
    <ellipse cx="4" cy="9" rx="4.5" ry="3" transform="rotate(-30 4 9)"/>
    <ellipse cx="40" cy="9" rx="4.5" ry="3" transform="rotate(30 40 9)"/>
    <ellipse cx="4" cy="31" rx="4.5" ry="3" transform="rotate(30 4 31)"/>
    <ellipse cx="40" cy="31" rx="4.5" ry="3" transform="rotate(-30 40 31)"/>
    <ellipse cx="22" cy="37" rx="3" ry="4.5"/>
    <line x1="22" y1="6" x2="22" y2="35" stroke="#F5EFE4" stroke-width="1" opacity="0.3"/>
    <ellipse cx="14" cy="20" rx="7.5" ry="10" fill="none" stroke="#F5EFE4" stroke-width="0.8" opacity="0.25"/>
    <ellipse cx="30" cy="20" rx="7.5" ry="10" fill="none" stroke="#F5EFE4" stroke-width="0.8" opacity="0.25"/>
  </g>
  <text x="52" y="18"
    font-family="'Cormorant Garamond', Georgia, serif"
    font-size="17" font-weight="500"
    letter-spacing="0.04em"
    fill="#3B3229">Chandrakant Halyal</text>
  <text x="53" y="30"
    font-family="'DM Sans', system-ui, sans-serif"
    font-size="7.5" font-weight="500"
    letter-spacing="0.16em"
    fill="#A89F8C">ARTIST &amp; CONSERVATIONIST</text>
</svg>`;

const NAV_LINKS = [
  { href: 'index.html',        label: 'Home' },
  { href: 'about.html',        label: 'About' },
  { href: 'gallery.html',      label: 'Works' },
  { href: 'blog.html',         label: 'Journal' },
  { href: 'conservation.html', label: 'Conservation' },
  { href: 'contact.html',      label: 'Contact' },
];

function getCurrentPage() {
  const path = window.location.pathname;
  const file = path.split('/').pop();
  return file || 'index.html';
}

function renderNav() {
  const navEl = document.getElementById('site-nav');
  if (!navEl) return;

  const current = getCurrentPage();

  const desktopLinks = NAV_LINKS.map(({ href, label }) =>
    `<li><a href="${href}"${current === href ? ' aria-current="page"' : ''}>${label}</a></li>`
  ).join('');

  const overlayLinks = NAV_LINKS.map(({ href, label }) =>
    `<a href="${href}"${current === href ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('');

  navEl.innerHTML = `
    <div class="nav-inner">
      <a href="index.html" class="nav-logo" aria-label="Chandrakant Halyal — Home">${LOGO_SVG}</a>
      <ul class="nav-links">${desktopLinks}</ul>
      <button class="nav-toggle" id="nav-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="nav-overlay">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="nav-overlay" id="nav-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <button class="nav-overlay-close" id="nav-overlay-close" aria-label="Close navigation">✕</button>
      ${overlayLinks}
    </div>
  `;

  const toggle  = document.getElementById('nav-toggle');
  const overlay = document.getElementById('nav-overlay');
  const closeBtn = document.getElementById('nav-overlay-close');

  function openMenu() {
    overlay.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    overlay.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeMenu();
  });
}

function renderFooter() {
  const footerEl = document.getElementById('site-footer');
  if (!footerEl) return;
  footerEl.innerHTML = `
    <p>© ${new Date().getFullYear()} Chandrakant Halyal</p>
    <p>Aami Art Studio · Ganeshpeth, Panchgani</p>
  `;
}

function initLazyLoad() {
  const imgs = document.querySelectorAll('img[data-src]');
  if (!imgs.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute('data-src'); // Remove so CSS img[data-src]{opacity:0} stops applying
      img.addEventListener('load', () => img.classList.add('img-loaded'), { once: true });
      img.addEventListener('error', () => img.classList.add('img-loaded'), { once: true });
      obs.unobserve(img);
    });
  }, { rootMargin: '200px 0px' });

  imgs.forEach(img => observer.observe(img));
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
  initLazyLoad();
});
