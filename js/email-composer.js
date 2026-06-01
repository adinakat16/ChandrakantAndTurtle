/* ============================================================
   Email Composer — mailto: with editable pre-filled fields
   Chandrakant Halyal Portfolio

   TODO: Replace CONTACT_EMAIL with the real address.
   ============================================================ */

// ── CONFIG ──────────────────────────────────────────────────
const CONTACT_EMAIL = 'chandrakanthalyal4@gmail.com';

window.EmailComposer = (function () {

  /* Inject the modal into <body> once */
  function inject() {
    if (document.getElementById('email-composer')) return;

    const el = document.createElement('div');
    el.id = 'email-composer';
    el.className = 'email-composer';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Send a message');
    el.setAttribute('aria-hidden', 'true');

    el.innerHTML = `
      <div class="ec-scrim" id="ec-scrim"></div>
      <div class="ec-panel" id="ec-panel">
        <div class="ec-header">
          <h2 class="ec-title">Send a message</h2>
          <button class="ec-close" id="ec-close" aria-label="Close">✕</button>
        </div>

        <div class="ec-body">
          <div class="ec-field">
            <span class="ec-label">To</span>
            <div class="ec-to-display">${CONTACT_EMAIL}</div>
          </div>

          <div class="ec-field">
            <label class="ec-label" for="ec-subject">Subject</label>
            <input
              type="text"
              id="ec-subject"
              class="ec-input"
              placeholder="What is your message about?">
          </div>

          <div class="ec-field">
            <label class="ec-label" for="ec-message">Message</label>
            <textarea
              id="ec-message"
              class="ec-input ec-textarea"
              placeholder="Write your message here…"></textarea>
          </div>
        </div>

        <div class="ec-footer">
          <p class="ec-hint">Clicking below opens your email app with this message pre-filled. You can still edit before sending.</p>
          <div class="ec-actions">
            <button class="btn btn-primary" id="ec-send">Open email app →</button>
            <button class="btn btn-secondary" id="ec-cancel">Cancel</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(el);

    document.getElementById('ec-close').addEventListener('click', close);
    document.getElementById('ec-cancel').addEventListener('click', close);
    document.getElementById('ec-scrim').addEventListener('click', close);
    document.getElementById('ec-send').addEventListener('click', send);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.getElementById('email-composer').classList.contains('open')) {
        close();
      }
    });
  }

  /* Open with optional pre-filled content */
  function open(opts) {
    opts = opts || {};
    inject();

    const el = document.getElementById('email-composer');
    document.getElementById('ec-subject').value = opts.subject || '';
    document.getElementById('ec-message').value = opts.body    || '';

    el.setAttribute('aria-hidden', 'false');
    el.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Focus subject if empty, else message
    setTimeout(function () {
      const target = opts.subject
        ? document.getElementById('ec-message')
        : document.getElementById('ec-subject');
      target.focus();
    }, 60);
  }

  function close() {
    const el = document.getElementById('email-composer');
    if (!el) return;
    el.setAttribute('aria-hidden', 'true');
    el.classList.remove('open');
    document.body.style.overflow = '';
  }

  function send() {
    const subject = document.getElementById('ec-subject').value.trim();
    const body    = document.getElementById('ec-message').value.trim();

    const mailto = 'mailto:' + encodeURIComponent(CONTACT_EMAIL)
      + '?subject=' + encodeURIComponent(subject)
      + '&body='    + encodeURIComponent(body);

    // Open email client
    const a = document.createElement('a');
    a.href = mailto;
    a.click();

    // Close composer after a brief pause
    setTimeout(close, 600);
  }

  return { open, close };

})();
