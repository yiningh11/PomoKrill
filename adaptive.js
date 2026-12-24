// Folds the note down to its countdown while you work, and opens it again. float.js holds the rules;
// this file watches the pointer, the keyboard and the clock, then moves between the two looks.
const Adaptive = (() => {
  const C = TIMER_UI_CONFIG, B = NOTE_BOX, root = document.documentElement, id = x => document.getElementById(x);
  const note = id('note'), mini = id('mini'), digits = id('digits'), main = id('digits-main'), glass = id('glass');
  const solo = window.parent === window; // opened on its own, not inside a web page
  let timer, state, folded = false, openedAt = 0;
  let inside = false, onGrip = false, dragging = false; // pointer over this frame, or over the overlay's drag grip
  let pressing = false, wasEngaged = false, touch = false;
  let quietUntil = location.hash === '#opened' ? Date.now() + C.inactivityDelay : 0; // just opened from the toolbar
  let reminderUntil = 0, lastLeft = null, alarm, landing;

  const px = { '--mini-w': C.minimizedWidth + 'px', '--mini-h': C.minimizedHeight + 'px', '--in': C.expandDuration + 'ms', '--out': C.collapseDuration + 'ms',
    '--unfold': C.expandEasing, '--fold': C.collapseEasing,
    // Where the small timer sits inside the note. The overlay says so through the size of this frame, because
    // Chrome shows a frame's new size and its new contents together; a message would arrive a moment late.
    '--mini-x': solo ? B.width - C.minimizedWidth + 'px' : `calc(100vw - ${B.frameWidth}px)`,
    '--mini-y': solo ? B.height - C.minimizedHeight + 'px' : `calc(100vh - ${B.frameHeight}px)` };
  for (const k in px) root.style.setProperty(k, px[k]);

  // Keyboard focus only: a button that was clicked with the mouse shouldn't hold the note open.
  const focused = () => document.hasFocus() && note.contains(document.activeElement) && document.activeElement.matches(':focus-visible');

  function update(next = timer) {
    if (!next) return;
    timer = next;
    if (dragging) return; // whatever comes due waits until the note is put down
    clearTimeout(alarm);
    const now = Date.now(), awake = document.visibilityState === 'visible', running = timer.mode === 'focus' && timer.running, left = secondsLeft(timer);
    // The reminder needs to see the clock cross the line while this tab is showing. That makes it happen once
    // per session, and never on a refresh, a tab switch or a new page.
    if (running && awake) {
      if (lastLeft > C.reminderThreshold && left <= C.reminderThreshold) reminderUntil = now + C.milestoneDuration;
      lastLeft = left;
    } else { lastLeft = null; if (!running) reminderUntil = 0; }

    const engaged = inside || onGrip || pressing || focused();
    if (wasEngaged && !engaged) quietUntil = Math.max(quietUntil, now + (touch ? C.inactivityDelay : C.hoverExitDelay));
    wasEngaged = engaged;

    const first = !state;
    state = root.dataset.state = uiState({ timer, left, now, engaged, reminderUntil, quietUntil });
    show(state === 'MINIMIZED', awake && !first, first);

    // One timer for whatever comes next. The half-second tick would get there too, just less precisely.
    if (!running) return;
    const due = [timer.end - timer.left * 1000 + C.inactivityDelay, quietUntil, reminderUntil,
      timer.end - C.reminderThreshold * 1000, timer.end - C.finalCountdownThreshold * 1000].filter(t => t > now);
    if (due.length) alarm = setTimeout(update, Math.min(...due) - now + 5);
  }

  // The digits are one element that travels between the small timer and the note's own countdown.
  // This works out where the note's countdown is, as seen from the small timer.
  function aim() {
    const source = [id('clock'), id('left')].find(e => e.offsetParent && e.textContent);
    if (!source) return;
    const box = document.createRange(); box.selectNodeContents(source);
    digits.style.transition = digits.style.transform = 'none';
    const a = main.getBoundingClientRect(), whole = digits.getBoundingClientRect(), b = box.getBoundingClientRect();
    const size = e => parseFloat(getComputedStyle(e).fontSize);
    digits.style.transformOrigin = `${a.left - whole.left + a.width / 2}px 50%`;
    root.style.setProperty('--home', `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${size(source) / size(digits)})`);
    digits.style.transform = ''; void digits.offsetWidth; digits.style.transition = '';
  }

  function show(fold, animate, first) {
    if (fold === folded && !first) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    animate = animate && !calm;
    if (!('flight' in root.dataset)) aim(); // turning back halfway keeps the same path
    folded = fold; clearTimeout(landing);
    root.classList.toggle('still', !animate);
    root.dataset.flight = '';
    void mini.offsetWidth; // start from the current look
    root.dataset.view = fold ? 'mini' : 'full';
    note.inert = fold;
    if (!fold) openedAt = performance.now();
    if (solo) styleGlass(glass, fold, animate); else parent.postMessage({ pomokrill: fold ? 'mini' : 'full', animate }, '*');
    const land = () => { delete root.dataset.flight; void mini.offsetWidth; root.classList.remove('still'); };
    if (animate) landing = setTimeout(land, (fold ? C.collapseDuration : C.expandDuration) + 30); else land();
  }

  // Opened by a click, a tap or a key rather than by hovering: treat it as fresh activity.
  function wake() { quietUntil = Date.now() + C.inactivityDelay; update(); }

  const inMini = e => { const r = mini.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
  // Inside a web page the frame is cut to the visible part, so any pointer event means "over the note".
  const over = e => !solo || (folded ? inMini(e) : e.clientX < B.frameWidth && e.clientY < B.frameHeight);
  function hover(e) {
    const on = over(e); touch = e.pointerType !== 'mouse';
    if (on === inside) return;
    inside = on; onGrip = false; update();
    if (on && !solo) parent.postMessage({ pomokrill: 'hover', since: Date.now() }, '*');
  }
  root.addEventListener('pointerenter', hover);
  root.addEventListener('pointermove', hover);
  root.addEventListener('pointerleave', () => { inside = false; update(); });
  if (!solo) addEventListener('message', e => {
    if (e.source !== parent) return;
    const { pomokrill: what, on } = e.data ?? {};
    if (what === 'pointer') { inside = false; onGrip = on; update(); } // the pointer is out there: on the grip, or on the page
    if (what === 'drag') { dragging = on; update(); }
    if (what === 'open') { onGrip = on; touch = !on; if (on) update(); else wake(); } // clicked; a finger doesn't hover, so it gets longer
  });
  addEventListener('pointerdown', () => { pressing = true; update(); }, true);
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, () => { pressing = false; update(); }, true);
  for (const type of ['focusin', 'focusout', 'focus', 'blur']) addEventListener(type, () => setTimeout(update)); // after focus has settled
  document.addEventListener('visibilitychange', () => { inside = onGrip = pressing = wasEngaged = false; lastLeft = null; update(); });
  // A click meant for the small timer can land just after it has opened. Don't let it press what's underneath.
  addEventListener('click', e => {
    if (e.detail && openedAt && performance.now() - openedAt < C.expandDuration + 150 && inMini(e)) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  mini.onclick = e => {
    wake();
    if (!e.detail) (id('timer').offsetParent ? id('go') : id('tab-list')).focus(); // Enter or Space: carry on inside the note
  };
  return { update, wake };
})();
