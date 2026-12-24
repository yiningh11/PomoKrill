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
  viewportPadding: 20,          // px between the note and the edges of the window
  backdropBlur: 12
});

// The note's fixed size, and the margin around it inside its 300 x 330 frame (room for the shadow).
var NOTE_BOX = Object.freeze({ width: 276, height: 300, right: 12, bottom: 18, frameWidth: 300, frameHeight: 330 });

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
var styleGlass = (glass, mini, animate) => {
  const C = TIMER_UI_CONFIG, B = NOTE_BOX, ms = mini ? C.collapseDuration : C.expandDuration, ease = mini ? C.collapseEasing : C.expandEasing;
  const blur = `blur(${C.backdropBlur}px)`, frosted = CSS.supports('backdrop-filter', blur);
  const s = {
    position: 'absolute', right: B.right + 'px', bottom: B.bottom + 'px', 'box-sizing': 'border-box', 'pointer-events': 'none',
    background: `rgba(250, 247, 237, ${frosted ? 0.64 : 0.94})`, 'backdrop-filter': blur,
    border: '1px solid rgba(255, 255, 255, .35)', 'border-radius': '12px', 'box-shadow': '0 3px 12px rgba(40, 30, 20, .14)',
    transition: !animate ? 'none' : `width ${ms}ms ${ease}, height ${ms}ms ${ease}, ` + (mini
      ? `opacity ${ms * 0.4}ms ease-out` : `opacity ${ms * 0.5}ms ${ms * 0.4}ms ease-out, visibility 0s ${ms}ms`),
    width: (mini ? C.minimizedWidth : B.width) + 'px', height: (mini ? C.minimizedHeight : B.height) + 'px',
    opacity: mini ? '1' : '0', visibility: mini ? 'visible' : 'hidden'
  };
  for (const k in s) glass.style.setProperty(k, s[k]);
};
