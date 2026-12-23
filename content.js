// Puts the note in the corner of the page. It never reads the page.
(() => {
  let frame;
  const alive = () => !!chrome.runtime?.id;
  async function sync() {
    if (!alive()) { frame?.remove(); return; }
    const { open } = await chrome.storage.local.get({ open: true });
    const want = open && document.visibilityState === 'visible';
    if (want && !frame) {
      frame = document.createElement('iframe');
      frame.src = chrome.runtime.getURL('note.html');
      frame.title = 'Sticky Pomodoro';
      frame.allow = 'autoplay';
      const s = { position: 'fixed', right: '12px', bottom: '12px', width: '300px', height: '330px', border: '0',
        margin: '0', padding: '0', background: 'transparent', 'color-scheme': 'light', 'z-index': '2147483647', display: 'block' };
      for (const k in s) frame.style.setProperty(k, s[k], 'important');
      document.documentElement.append(frame);
    } else if (!open && frame) { frame.remove(); frame = null; }
  }
  chrome.storage.onChanged.addListener(c => { if (c.open) sync(); });
  document.addEventListener('visibilitychange', sync);
  sync();
})();
