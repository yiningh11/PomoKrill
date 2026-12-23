// The page menu in the top-right corner. It only knows page names; note.js decides what a page change does.
const Nav = (() => {
  const nav = document.getElementById('nav'), trigger = document.getElementById('page'), menu = document.getElementById('pages');
  const items = [...menu.querySelectorAll('[data-page]')];
  const CLOSE_DELAY = 150;
  let timer, pinned = false; // pinned: opened by click or keyboard, so moving the mouse away doesn't close it
  const api = { show, onPick() {} };

  function show(page) {
    for (const item of items) {
      const on = item.dataset.page === page;
      item.setAttribute('aria-checked', on);
      if (on) document.getElementById('page-name').textContent = item.textContent;
    }
  }
  function open(pin) {
    clearTimeout(timer);
    pinned = pinned || pin;
    menu.hidden = false; trigger.setAttribute('aria-expanded', 'true');
  }
  function close() {
    clearTimeout(timer);
    if (menu.contains(document.activeElement)) trigger.focus();
    pinned = false;
    menu.hidden = true; trigger.setAttribute('aria-expanded', 'false');
  }
  const focusItem = i => items[(i + items.length) % items.length].focus();

  nav.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(false); });
  nav.addEventListener('pointerleave', e => {
    if (e.pointerType === 'mouse' && !pinned) { clearTimeout(timer); timer = setTimeout(close, CLOSE_DELAY); }
  });
  trigger.addEventListener('click', () => pinned ? close() : open(true));
  for (const item of items) item.addEventListener('click', () => { close(); api.onPick(item.dataset.page); });

  nav.addEventListener('keydown', e => {
    if (e.key === 'Tab') { if (!menu.hidden) close(); return; }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key], at = items.indexOf(document.activeElement);
    if (!step) return;
    e.preventDefault();
    if (at >= 0) return focusItem(at + step);
    open(true); focusItem(items.findIndex(x => x.getAttribute('aria-checked') === 'true'));
  });
  // Capture, so Escape closes the menu first and leaves a half-written task alone.
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { e.preventDefault(); e.stopPropagation(); close(); }
  }, true);
  document.addEventListener('pointerdown', e => { if (!menu.hidden && !nav.contains(e.target)) close(); });
  // A click on the web page around the note.
  window.addEventListener('blur', () => { if (!menu.hidden) close(); });
  return api;
})();
