// Shared timer rules, used by both the note and the background worker.
const FOCUS = 25 * 60, BREAK = 5 * 60, MORE = 2 * 60;
const DEFAULTS = {
  open: true, sound: true, tasks: [],
  timer: { mode: 'focus', running: false, left: FOCUS, end: 0, over: false }
};
const secondsLeft = t => t.running ? Math.max(0, Math.ceil((t.end - Date.now()) / 1000)) : t.left;
const startFrom = (t, left) => ({ ...t, running: true, over: false, left, end: Date.now() + left * 1000 });
const pause = t => ({ ...t, running: false, left: secondsLeft(t) });
const newFocus = () => ({ ...DEFAULTS.timer });
const newBreak = manual => startFrom({ mode: 'break', manual: !!manual }, BREAK);
// What happens when the clock reaches zero.
const finish = t => t.mode === 'focus' ? newBreak(false) : { ...t, running: false, left: 0, over: true };
