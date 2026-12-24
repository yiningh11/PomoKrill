// When the note is full size and when it folds down to just the time. Used by the page overlay (content.js)
// and by the note (adaptive.js). Nothing here touches the timer; it only reads it.
// These are `var` so that injecting the content script twice can't throw.
var TIMER_UI_CONFIG = Object.freeze({
  inactivityDelay: 8000,        // ms the note stays open after a focus session starts or resumes
  hoverExitDelay: 1500,         // ms before folding once the pointer or keyboard focus leaves
  milestoneDuration: 5000,      // ms the gentle reminder stays open
  reminderThreshold: 600,       // seconds left: gentle reminder
  finalCountdownThreshold: 180, // seconds left: stay open until the session ends
  expandDuration: 350, expandEasing: 'cubic-bezier(.22, 1, .36, 1)',
  collapseDuration: 300, collapseEasing: 'cubic-bezier(.4, 0, .2, 1)',
  minimizedWidth: 105, minimizedHeight: 46,
  viewportPadding: 20,          // px from the bottom-right corner, until the user drags the note somewhere
  edgePadding: 8,               // px it always keeps from the edges of the window
  hoverEnterDelay: 300,         // ms over the small timer before it opens, so there is time to grab it
  dragThreshold: 5,             // px the pointer moves before a press becomes a drag
  backdropBlur: 12
});

// The note's fixed size, and the margin around it inside its 300 x 330 frame (room for the shadow).
var NOTE_BOX = Object.freeze({ width: 276, height: 300, left: 12, top: 12, frameWidth: 300, frameHeight: 330 });

// Where everything goes. The saved position is a pair of fractions, 0 to 1, across the room there is to move in.
// The small timer and the open note use the same fraction of their own room. So at 0 the note opens down and to
// the right, at 1 up and to the left, and anywhere between it opens around the timer; it always covers the
// timer, always fits in the window, and always folds back to the same spot. No position yet: bottom-right corner.
var placeNote = (viewWidth, viewHeight, position) => {
  const C = TIMER_UI_CONFIG, B = NOTE_BOX, pad = C.edgePadding;
  const scale = Math.max(0.3, Math.min(1, (viewWidth - 2 * pad) / B.width, (viewHeight - 2 * pad) / B.height));
  const axis = (view, big, small, at) => {
    big *= scale; small *= scale;
    let note = at == null ? Math.max(pad, view - C.viewportPadding - big) : pad + at * Math.max(0, view - 2 * pad - big);
    let mini = at == null ? note + big - small : pad + at * Math.max(0, view - 2 * pad - small);
    note = Math.round(note); mini = Math.max(note, Math.min(note + big - small, Math.round(mini)));
    return { note, inset: (mini - note) / scale }; // inset: the small timer's place inside the note, unscaled
  };
  const x = axis(viewWidth, B.width, C.minimizedWidth, position?.x), y = axis(viewHeight, B.height, C.minimizedHeight, position?.y);
  return { scale, x: x.note, y: y.note, miniX: x.inset, miniY: y.inset };
};

// The one place that decides what shows. The first rule that matches wins. (Closing the note beats all of
// them, because it removes the note altogether.) A running session's start or resume time is
// `end - left`, so every tab works out the same opening period without sharing anything extra.
var uiState = ({ timer, left, now, engaged, reminderUntil, quietUntil }) => {
  const C = TIMER_UI_CONFIG;
  if (timer.mode !== 'focus' || !timer.running) return 'EXPANDED'; // breaks, paused, not started
  if (left <= C.finalCountdownThreshold) return 'FINAL_COUNTDOWN';
  if (engaged) return 'HOVERED';
  if (now < reminderUntil) return 'MILESTONE_REMINDER';
  if (now < Math.max(timer.end - timer.left * 1000 + C.inactivityDelay, quietUntil)) return 'EXPANDED';
  return 'MINIMIZED';
};

// The frosted glass behind the small timer. It has to be in the same document as whatever it blurs.
var styleGlass = (glass, mini, animate, spot = { miniX: NOTE_BOX.width - TIMER_UI_CONFIG.minimizedWidth, miniY: NOTE_BOX.height - TIMER_UI_CONFIG.minimizedHeight }) => {
  const C = TIMER_UI_CONFIG, B = NOTE_BOX, ms = mini ? C.collapseDuration : C.expandDuration, ease = mini ? C.collapseEasing : C.expandEasing;
  const blur = `blur(${C.backdropBlur}px)`, frosted = CSS.supports('backdrop-filter', blur);
  const s = {
    position: 'absolute', left: B.left + (mini ? spot.miniX : 0) + 'px', top: B.top + (mini ? spot.miniY : 0) + 'px', 'box-sizing': 'border-box', 'pointer-events': 'none',
    background: `rgba(250, 247, 237, ${frosted ? 0.64 : 0.94})`, 'backdrop-filter': blur,
    border: '1px solid rgba(255, 255, 255, .35)', 'border-radius': '12px', 'box-shadow': '0 3px 12px rgba(40, 30, 20, .14)',
    transition: !animate ? 'none' : ['left', 'top', 'width', 'height'].map(p => `${p} ${ms}ms ${ease}, `).join('') + (mini
      ? `opacity ${ms * 0.4}ms ease-out` : `opacity ${ms * 0.5}ms ${ms * 0.4}ms ease-out, visibility 0s ${ms}ms`),
    width: (mini ? C.minimizedWidth : B.width) + 'px', height: (mini ? C.minimizedHeight : B.height) + 'px',
    opacity: mini ? '1' : '0', visibility: mini ? 'visible' : 'hidden'
  };
  for (const k in s) glass.style.setProperty(k, s[k]);
};
