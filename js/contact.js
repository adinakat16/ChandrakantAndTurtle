/* ============================================================
   Contact Page — URL Param Pre-fill
   Chandrakant Halyal Portfolio
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);

  // Pre-fill inquiry type from ?type=Commission (or whatever)
  const type = params.get('type');
  if (type) {
    const select = document.getElementById('inquiry-type');
    if (select) {
      const option = Array.from(select.options).find(
        o => o.value.toLowerCase() === type.toLowerCase()
      );
      if (option) select.value = option.value;
    }
  }

  // Pre-fill message with artwork title from ?artwork=Title
  const artwork = params.get('artwork');
  if (artwork) {
    const message = document.getElementById('message');
    if (message) {
      message.value = `I am interested in enquiring about "${artwork}".`;
    }
  }
});
