// Puts the note in the corner of the page. It never reads the page.
// The page gets one closed shadow root holding two things: the frosted glass, which must be out here to blur the
// page, and the note's own frame, which keeps its styles, typing and focus separate from the page's.
(() => {
  if (globalThis.pomoKrillLoaded) return; // injected twice
  globalThis.pomoKrillLoaded = true;
  document.querySelectorAll('pomokrill-note').forEach(old => old.remove()); // left behind by an older version

  const C = TIMER_UI_CONFIG, B = NOTE_BOX;
  let host, frame, glass, trimming, hoverSince;
  const alive = () => !!chrome.runtime?.id;
  const style = (el, s) => { for (const k in s) el.style.setProperty(k, s[k], 'important'); };

  function build(opened) {
    host = document.createElement('pomokrill-note');
    style(host, { all: 'initial', position: 'fixed', display: 'block', right: C.viewportPadding - B.right + 'px', bottom: C.viewportPadding - B.bottom + 'px',
      width: B.frameWidth + 'px', height: B.frameHeight + 'px', 'z-index': '2147483647', 'pointer-events': 'none',
      'transform-origin': `${B.frameWidth - B.right}px ${B.frameHeight - B.bottom}px` });
    glass = document.createElement('div'); styleGlass(glass, false, false);
    frame = document.createElement('iframe');
    frame.src = chrome.runtime.getURL('note.html') + (opened ? '#opened' : '');
    frame.title = 'PomoKrill'; frame.allow = 'autoplay';
    // Invisible until the note says which size it is, so a new page never flashes the wrong one.
    style(frame, { position: 'absolute', inset: '0', width: '100%', height: '100%', border: '0', margin: '0', padding: '0', background: 'transparent',
      'color-scheme': 'light', display: 'block', opacity: '0', 'pointer-events': 'none' });
    host.attachShadow({ mode: 'closed' }).append(glass, frame);
    fit(); document.documentElement.append(host);
  }
  // Small windows: shrink the whole note evenly, keeping its bottom-right corner where it is.
  function fit() {
    if (!host) return;
    const room = C.viewportPadding + 8, scale = Math.min(1, (innerWidth - room) / B.width, (innerHeight - room) / B.height);
    style(host, { transform: scale < 1 ? `scale(${Math.max(0.3, scale)})` : 'none' });
  }
  function show(mini, animate) {
    clearTimeout(trimming);
    styleGlass(glass, mini, animate);
    style(frame, { opacity: '1', 'pointer-events': 'auto' });
    // Once folded, only the small timer can be hovered or clicked. Everything around it belongs to the page.
    const trim = () => style(frame, { 'clip-path': mini
      ? `inset(${B.frameHeight - B.bottom - C.minimizedHeight}px ${B.right}px ${B.bottom}px ${B.frameWidth - B.right - C.minimizedWidth}px round 12px)` : 'none' });
    if (mini && animate) trimming = setTimeout(trim, C.collapseDuration); else trim();
    if (mini && document.activeElement === host) frame.blur(); // give the keyboard back to the page
  }

  async function sync(opened) {
    if (!alive()) { host?.remove(); return; }
    const { open } = await chrome.storage.local.get({ open: true });
    if (open && document.visibilityState === 'visible' && !host) build(opened === true);
    else if (!open && host) { clearTimeout(trimming); host.remove(); host = frame = glass = null; }
  }
  addEventListener('message', e => {
    if (!frame || e.source !== frame.contentWindow || !e.data?.pomokrill) return;
    if (e.data.pomokrill !== 'hover') return show(e.data.pomokrill === 'mini', e.data.animate);
    hoverSince = e.data.since;
    addEventListener('pointermove', left, { capture: true, passive: true });
  });
  // The page only gets pointer events when the pointer isn't over the note. One is enough, then stop listening.
  function left(e) {
    if (e.target === host || performance.timeOrigin + e.timeStamp < hoverSince) return; // still over the note, or from before it got there
    removeEventListener('pointermove', left, { capture: true });
    frame?.contentWindow.postMessage({ pomokrill: 'left' }, chrome.runtime.getURL('').slice(0, -1));
  }
  addEventListener('resize', fit);
  chrome.storage.onChanged.addListener(c => { if (c.open) sync(true); });
  document.addEventListener('visibilitychange', sync);
  sync();
})();
