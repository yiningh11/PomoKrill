// Puts the note on the page, and lets you drag it around. It never reads the page.
// The page gets one closed shadow root. In it, a box that moves as one piece holds:
//   shade  the deeper shadow while the note is lifted
//   glass  the frosted background of the small timer, which must be out here to blur the page
//   frame  the note itself, which keeps its styles, typing and focus separate from the page's
//   grip   an invisible handle over the small timer, or over the empty parts of the open note's header
(() => {
  if (globalThis.pomoKrillLoaded) return; // injected twice
  globalThis.pomoKrillLoaded = true;
  document.querySelectorAll('pomokrill-note').forEach(old => old.remove()); // left behind by an older version

  const C = TIMER_UI_CONFIG, B = NOTE_BOX;
  // The header around the logo, shrimp and status text, inside the note. It leaves out the sound button on
  // the left, the view selector (even when pulled out) and the close button on the right.
  const HEADER = 'polygon(0 0, 245px 0, 245px 41px, 110px 41px, 110px 65px, 37px 65px, 37px 41px, 0 41px)';
  let host, box, shade, glass, frame, grip, watcher;
  let folded = false, ready = false, trimming;
  let position = null, spot; // the saved fractions, and what placeNote() makes of them in this window
  let drag = null, painting = 0;
  let onGrip = false, inFrame = false, since = 0, opening = 0, mustLeave = false;
  const ORIGIN = chrome.runtime.getURL('').slice(0, -1); // asked once, because it can't be after the extension is reloaded
  const alive = () => !!chrome.runtime?.id;
  const style = (el, s) => { for (const k in s) el.style.setProperty(k, s[k], 'important'); };
  const tell = (what, on) => frame?.contentWindow?.postMessage({ pomokrill: what, on }, ORIGIN);

  function build(opened) {
    host = document.createElement('pomokrill-note');
    // Covers the window so it can measure it, but never catches a click.
    style(host, { all: 'initial', position: 'fixed', display: 'block', inset: '0', 'z-index': '2147483647', 'pointer-events': 'none' });
    [box, shade, glass, frame, grip] = ['div', 'div', 'div', 'iframe', 'div'].map(t => document.createElement(t));
    style(box, { position: 'absolute', left: '0', top: '0', 'transform-origin': '0 0' });
    style(shade, { position: 'absolute', 'border-radius': '12px', 'box-shadow': '0 9px 20px rgba(40, 30, 20, .2)', opacity: '0', transition: 'opacity 140ms ease-out' });
    frame.src = chrome.runtime.getURL('note.html') + (opened ? '#opened' : '');
    frame.title = 'PomoKrill'; frame.allow = 'autoplay';
    // Invisible until the note says which size it is, so a new page never flashes the wrong one.
    style(frame, { position: 'absolute', left: '0', top: '0', border: '0', margin: '0', padding: '0', background: 'transparent',
      'color-scheme': 'light', display: 'block', opacity: '0', 'pointer-events': 'none' });
    style(grip, { position: 'absolute', cursor: 'grab', 'touch-action': 'none', 'user-select': 'none', '-webkit-user-select': 'none' });
    grip.setAttribute('aria-hidden', 'true');
    grip.addEventListener('pointerenter', overGrip); grip.addEventListener('pointermove', overGrip);
    grip.addEventListener('pointerdown', press); grip.addEventListener('pointermove', move);
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) grip.addEventListener(type, release);
    // Keep the cursor in whatever field it's in, and keep these events away from the page.
    grip.addEventListener('mousedown', e => e.preventDefault());
    for (const type of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick']) grip.addEventListener(type, e => e.stopPropagation());
    box.append(shade, glass, frame, grip);
    host.attachShadow({ mode: 'closed' }).append(box);
    document.documentElement.append(host);
    place();
    watcher = new ResizeObserver(() => { if (!drag?.moved) place(); }); watcher.observe(host); // resizing, zooming, another screen
  }
  function destroy() {
    clearTimeout(trimming); clearTimeout(opening); cancelAnimationFrame(painting); watcher.disconnect(); unwatch();
    host.remove();
    host = box = shade = glass = frame = grip = drag = null;
    opening = painting = 0; ready = folded = onGrip = inFrame = mustLeave = false;
  }

  // --- position -------------------------------------------------------------------------------------------
  const px = n => n + 'px';
  const moveBox = (x, y) => style(box, { transform: `translate(${x - B.left * spot.scale}px, ${y - B.top * spot.scale}px) scale(${spot.scale})` });
  function place() {
    spot = placeNote(host.clientWidth, host.clientHeight, position);
    moveBox(spot.x, spot.y);
    // The frame's size tells the note where the small timer goes (see adaptive.js). The spare part is cut off.
    style(frame, { width: px(B.frameWidth + spot.miniX), height: px(B.frameHeight + spot.miniY) });
    clearTimeout(trimming); trim();
    styleGlass(glass, folded, false, spot);
  }
  // Only what can be seen can be hovered or clicked. Everything around it belongs to the page.
  function trim() {
    style(frame, { 'clip-path': folded
      ? `inset(${px(B.top + spot.miniY)} ${px(B.frameWidth - B.left - C.minimizedWidth)} ${px(B.frameHeight - B.top - C.minimizedHeight)} ${px(B.left + spot.miniX)} round 12px)`
      : `inset(0 ${px(spot.miniX)} ${px(spot.miniY)} 0)` });
    const small = { left: px(B.left + spot.miniX), top: px(B.top + spot.miniY), width: px(C.minimizedWidth), height: px(C.minimizedHeight) };
    const big = { left: px(B.left), top: px(B.top), width: px(B.width), height: px(B.height) };
    style(shade, folded ? small : big);
    style(grip, { ...(folded ? small : { ...big, height: '65px' }), 'clip-path': folded ? 'inset(0 round 12px)' : HEADER, 'pointer-events': ready ? 'auto' : 'none' });
  }
  function show(mini, animate) {
    clearTimeout(trimming); clearTimeout(opening); opening = 0;
    folded = mini; ready = true;
    if (mini) onGrip = inFrame = false;
    styleGlass(glass, mini, animate, spot);
    style(frame, { opacity: '1', 'pointer-events': 'auto' });
    if (mini && animate) trimming = setTimeout(trim, C.collapseDuration); else trim();
    if (mini && document.activeElement === host) frame.blur(); // give the keyboard back to the page
  }

  // --- hovering -------------------------------------------------------------------------------------------
  // The note's frame notices the pointer by itself. Out here we add the grip, and the one thing a frame can
  // miss: the pointer being somewhere else on the page.
  function watch() { addEventListener('pointermove', elsewhere, { capture: true, passive: true }); document.documentElement.addEventListener('pointerleave', gone); }
  function unwatch() { removeEventListener('pointermove', elsewhere, { capture: true }); document.documentElement.removeEventListener('pointerleave', gone); }
  function overGrip(e) {
    if (drag || e.pointerType !== 'mouse' || e.buttons) return; // e.buttons: selecting text across the note, say
    if (!onGrip && !opening) { since = performance.timeOrigin + e.timeStamp; watch(); }
    if (folded) {
      // Wait a moment before opening: the user may be about to grab it, or may have just put it down here.
      if (!mustLeave && !opening) opening = setTimeout(() => { opening = 0; onGrip = true; tell('pointer', true); }, C.hoverEnterDelay);
    } else if (!onGrip || inFrame) { onGrip = true; inFrame = false; tell('pointer', true); }
  }
  function elsewhere(e) {
    if (drag || e.target === host || performance.timeOrigin + e.timeStamp < since) return; // over the note, or old news
    left();
  }
  function gone(e) { // out of the window, not just into the note's frame
    if (!drag && (e.clientX <= 0 || e.clientY <= 0 || e.clientX >= innerWidth || e.clientY >= innerHeight)) left();
  }
  function left() {
    clearTimeout(opening); opening = 0; mustLeave = false; unwatch();
    if (onGrip || inFrame) tell('pointer', false);
    onGrip = inFrame = false;
  }

  // --- dragging -------------------------------------------------------------------------------------------
  function press(e) {
    if (e.button !== 0 || !e.isPrimary || drag) return;
    clearTimeout(opening); opening = 0;
    drag = { id: e.pointerId, fromX: e.clientX, fromY: e.clientY, x: spot.x, y: spot.y, toX: spot.x, toY: spot.y, moved: false };
    grip.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.fromX, dy = e.clientY - drag.fromY;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) <= C.dragThreshold) return;
      drag.moved = true;
      style(grip, { cursor: 'grabbing' }); style(shade, { opacity: '1' });
      tell('drag', true);
    }
    // Keep all of what's showing inside the window: the small timer, or the whole note.
    const keep = (to, view, inset, size) => {
      const min = C.edgePadding - inset * spot.scale;
      return Math.max(min, Math.min(to, view - C.edgePadding - (inset + size) * spot.scale));
    };
    drag.toX = keep(drag.x + dx, host.clientWidth, folded ? spot.miniX : 0, folded ? C.minimizedWidth : B.width);
    drag.toY = keep(drag.y + dy, host.clientHeight, folded ? spot.miniY : 0, folded ? C.minimizedHeight : B.height);
    painting ||= requestAnimationFrame(() => { painting = 0; if (drag) moveBox(drag.toX, drag.toY); });
  }
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { moved, toX, toY } = drag;
    drag = null; cancelAnimationFrame(painting); painting = 0;
    if (grip.hasPointerCapture(e.pointerId)) grip.releasePointerCapture(e.pointerId);
    if (!moved) {
      if (e.type === 'pointerup' && folded) { // a plain click opens it
        onGrip = e.pointerType === 'mouse'; mustLeave = false;
        if (onGrip) watch();
        tell('open', onGrip);
      }
      return;
    }
    style(grip, { cursor: 'grab' }); style(shade, { opacity: '0' });
    // Back to fractions. If the window is too small to move in one direction, keep that one as it was.
    const fraction = (to, view, inset, size, old) => {
      const room = view - 2 * C.edgePadding - size * spot.scale;
      return room > 0 ? Math.max(0, Math.min(1, (to + inset * spot.scale - C.edgePadding) / room)) : old ?? 1;
    };
    position = {
      x: fraction(toX, host.clientWidth, folded ? spot.miniX : 0, folded ? C.minimizedWidth : B.width, position?.x),
      y: fraction(toY, host.clientHeight, folded ? spot.miniY : 0, folded ? C.minimizedHeight : B.height, position?.y)
    };
    place();
    mustLeave = folded; // don't open under a pointer that has only just put it down
    if (e.pointerType === 'mouse') watch();
    tell('drag', false);
    if (alive()) chrome.storage.local.set({ position });
  }

  async function sync(opened) {
    if (!alive()) { if (host) destroy(); return; }
    const saved = await chrome.storage.local.get({ open: true, position: null });
    if (saved.open && document.visibilityState === 'visible' && !host) { position = saved.position; build(opened === true); }
    else if (!saved.open && host) destroy();
  }
  addEventListener('message', e => {
    if (!frame || e.source !== frame.contentWindow) return;
    const what = e.data?.pomokrill;
    if (what === 'mini' || what === 'full') show(what === 'mini', e.data.animate);
    if (what === 'hover') { inFrame = true; onGrip = false; since = e.data.since; watch(); }
  });
  chrome.storage.onChanged.addListener(c => {
    if (c.open) sync(true);
    if (c.position && host && !drag) { position = c.position.newValue ?? null; place(); } // moved in another tab
  });
  document.addEventListener('visibilitychange', sync);
  sync();
})();
