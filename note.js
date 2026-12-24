const $ = id => document.getElementById(id);
const inChrome = !!globalThis.chrome?.storage;
let state = structuredClone(DEFAULTS), page = 'timer', card = -1, quiz;
const deck = CARDS.map((_, i) => i).sort(() => Math.random() - 0.5);

const save = change => {
  Object.assign(state, change);
  if (inChrome) chrome.storage.local.set(change);
  render();
};
const play = name => { if (state.sound) Sounds[name](); };
const clockText = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

const put = (id, text) => { if ($(id).textContent !== text) $(id).textContent = text; };

function turn() {
  play('flip');
  for (const id of ['timer', 'break', 'list']) { $(id).classList.remove('turn', 'fresh'); void $(id).offsetWidth; $(id).classList.add('turn'); }
}
function go(to) {
  page = to; $('writing').hidden = true; $('hint').hidden = false;
  render(); turn();
}
const onBreak = () => state.timer.mode === 'break' && !state.timer.over;
const focusGuess = () => { if (page === 'timer' && onBreak() && document.visibilityState === 'visible') $('guess').focus(); };

function tick() {
  const t = state.timer, left = secondsLeft(t);
  if (t.running && left === 0 && document.visibilityState === 'visible') {
    const next = finish(t), began = next.mode !== t.mode;
    if (!inChrome) play('bell');
    if (began) { page = 'timer'; deal(); }
    save({ timer: next });
    if (began) focusGuess();
    return;
  }
  // Once a break is over, the big clock shows the focus session that "start" will begin.
  put('clock', clockText(t.over ? FOCUS : left));
  put('label', t.over ? "break's over" : t.mode);
  // The small clock covers the views that don't have the big one.
  put('left', t.over || (page === 'timer' && !onBreak()) ? '' : clockText(left));
  // The folded timer reads MM:SS. Its name changes once a minute, so it never chatters to screen readers.
  put('digits-main', clockText(t.over ? FOCUS : left)); $('digits-lead').hidden = left >= 600 || t.over;
  const name = `Focus timer, ${Math.ceil(left / 60)} min left. Open PomoKrill`;
  if ($('mini').getAttribute('aria-label') !== name) $('mini').setAttribute('aria-label', name);
  Adaptive.update(t);
}
function render() {
  const t = state.timer, quizzing = onBreak();
  $('timer').hidden = page !== 'timer' || quizzing;
  $('break').hidden = page !== 'timer' || !quizzing;
  $('list').hidden = page !== 'list';
  for (const name of ['timer', 'list']) {
    $('tab-' + name).setAttribute('aria-selected', page === name);
    $('tab-' + name).tabIndex = page === name ? 0 : -1;
  }
  $('tab-timer').setAttribute('aria-controls', quizzing ? 'break' : 'timer');
  $('sound').title = state.sound ? 'sound on' : 'sound off';
  $('sound').setAttribute('aria-pressed', state.sound);
  $('go').textContent = t.running ? 'pause' : t.left < FOCUS && !t.over ? 'resume' : 'start';
  $('reset').hidden = t.over || (!t.running && t.left === FOCUS);
  $('rest').hidden = t.over;
  $('more').hidden = !t.over;
  renderCard(); renderTasks(); tick();
}

// Trivia. `quiz` holds everything about the current question except the text being typed, which stays
// in the input, so timer ticks, storage updates and view switches can redraw without losing anything.
function deal() {
  card = (card + 1) % deck.length;
  quiz = { card: CARDS[deck[card]], sent: '', verdict: '', near: '', open: false };
  quiz.picks = Answers.others(quiz.card).slice(0, 5);
  $('guess').value = '';
}
function renderCard() {
  const [cat, ask, rare, fact, extra, wiki] = quiz.card, sent = !!quiz.sent;
  // The mark belongs to the answer that was sent, so it lifts off while a new one is being typed.
  const marked = sent && Answers.plain($('guess').value) === Answers.plain(quiz.sent);
  $('cat').textContent = cat; $('ask').textContent = ask;
  $('break').dataset.verdict = marked ? quiz.verdict : '';
  $('guess').readOnly = quiz.verdict === 'right';
  $('enter').hidden = marked;
  const say = !marked ? '' : quiz.verdict === 'right' ? "that's right!" : quiz.verdict === 'wrong' ? 'not quite! try another' :
    quiz.near.length > 15 ? 'so close! check your spelling' : quiz.near ? 'did you mean ' + quiz.near + '?' : "not in my notes, but it may count";
  if ($('feedback').textContent !== say) $('feedback').textContent = say;
  $('after').hidden = !sent;
  $('others').setAttribute('aria-expanded', quiz.open);
  $('responses').hidden = !quiz.open;
  $('break').classList.toggle('expanded', quiz.open);
  $('break').classList.toggle('sent', sent);
  const shown = quiz.open ? quiz.picks.filter(p => !Answers.same(quiz.card, p, quiz.sent)).slice(0, 4) : [];
  $('labels').replaceChildren(...shown.map(p => {
    const li = document.createElement('li');
    if (p !== rare) { li.textContent = p; return li; }
    const a = document.createElement('a');
    a.href = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(wiki); a.target = '_blank'; a.rel = 'noopener'; a.textContent = p; a.title = fact + ' ' + extra;
    li.append(a); return li;
  }));
  // The fact about the rare answer is a bonus: it gives way when a long question leaves no room, and so does a fourth label.
  $('fact').textContent = shown.includes(rare) ? rare + ': ' + fact : '';
  const full = () => $('responses').getBoundingClientRect().bottom > $('break').getBoundingClientRect().bottom;
  if (quiz.open && full()) $('fact').textContent = '';
  if (quiz.open && shown.length > 3 && full()) $('labels').lastChild.remove();
}
function submit() {
  const text = $('guess').value.trim();
  if (!Answers.plain(text) || quiz.verdict === 'right' || Answers.plain(text) === Answers.plain(quiz.sent)) return;
  const { verdict, near = '' } = Answers.check(quiz.card, text);
  Object.assign(quiz, { sent: text, verdict, near });
  play('pencil');
  $('break').classList.remove('turn', 'fresh'); void $('break').offsetWidth; $('break').classList.add('fresh');
  renderCard();
  if (verdict === 'wrong') $('guess').select(); // typing again replaces it
}
function renderTasks() {
  const kept = document.activeElement?.id;
  $('tasks').replaceChildren(...state.tasks.map((task, i) => {
    const li = document.createElement('li'), box = document.createElement('input'), text = document.createElement('label'), words = document.createElement('span'), x = document.createElement('button');
    li.className = task.done ? 'done' : '';
    box.type = 'checkbox'; box.id = 'task' + i; box.checked = task.done;
    text.htmlFor = box.id; words.textContent = task.text; text.append(words);
    x.className = 'plain'; x.textContent = '\u00d7'; x.setAttribute('aria-label', 'Erase ' + task.text);
    box.onchange = () => { play(box.checked ? 'strike' : 'erase'); save({ tasks: state.tasks.map((o, j) => j === i ? { ...o, done: box.checked } : o) }); };
    x.onclick = () => { play('erase'); save({ tasks: state.tasks.filter((_, j) => j !== i) }); $('list').focus(); };
    li.append(box, text, x); return li;
  }));
  $('list').classList.toggle('long', state.tasks.length > 3); // no room left for the kelp
  if (kept?.startsWith('task')) $(kept)?.focus();
}
function write() {
  Adaptive.wake();
  if (page !== 'list') go('list');
  $('writing').hidden = false; $('hint').hidden = true; $('new').value = ''; $('new').focus();
  $('writing').scrollIntoView({ block: 'nearest' });
}
function stopWriting() { $('writing').hidden = true; $('hint').hidden = false; $('list').focus(); }

document.addEventListener('keydown', e => {
  if (e.key === '/' && !['new', 'guess'].includes(e.target.id) && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); write(); }
});
$('new').onkeydown = e => {
  if (e.isComposing) return;
  if (e.key === 'Escape') return stopWriting();
  if (e.key !== 'Enter') return;
  const text = $('new').value.trim();
  if (!text) return stopWriting();
  play('pencil');
  save({ tasks: [...state.tasks, { text, done: false }] });
  stopWriting(); $('hint').scrollIntoView({ block: 'nearest' });
};
$('new').onblur = () => { if (!$('new').value.trim()) { $('writing').hidden = true; $('hint').hidden = false; } };
$('hint').onclick = write;

// View selector: only the current view shows until it is hovered, clicked or reached with the keyboard.
const view = $('view');
let folding;
function unfold() {
  clearTimeout(folding);
  if (view.classList.contains('open')) return;
  // The current view stays under the pointer on the right, and the other one slides out to its left.
  for (const tab of view.children) tab.style.order = tab.getAttribute('aria-selected') === 'true' ? 2 : 1;
  view.classList.add('open');
}
function fold() {
  clearTimeout(folding);
  folding = setTimeout(() => { if (!view.matches(':hover') && !view.querySelector(':focus-visible')) view.classList.remove('open'); }, 300);
}
function pick(to, e) {
  const same = page === to;
  if (!same) go(to);
  if (same && e.detail) return unfold(); // a click on the current view only opens the selector
  if (to === 'list') $('list').focus(); else focusGuess();
}
view.onpointerenter = unfold; view.onpointerleave = fold;
view.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) unfold(); });
view.addEventListener('focusout', fold);
view.onkeydown = e => {
  if (e.key === 'Escape') return view.classList.remove('open');
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault(); unfold();
  const to = page === 'timer' ? 'list' : 'timer'; go(to); $('tab-' + to).focus();
};
$('tab-timer').onclick = e => pick('timer', e);
$('tab-list').onclick = e => pick('list', e);

$('go').onclick = () => {
  const t = state.timer; play('pencil');
  save({ timer: t.running ? pause(t) : t.over ? startFrom(newFocus(), FOCUS) : startFrom(t, t.left) });
};
$('reset').onclick = () => { play('erase'); save({ timer: newFocus() }); $('go').focus(); };
$('rest').onclick = () => { deal(); save({ timer: newBreak(true) }); turn(); focusGuess(); };
$('more').onclick = () => { play('pencil'); save({ timer: startFrom(state.timer, MORE) }); focusGuess(); };
$('guess').onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (!e.repeat) submit(); } };
$('guess').oninput = renderCard;
$('others').onclick = () => { quiz.open = !quiz.open; play('pencil'); renderCard(); };
$('next').onclick = () => { deal(); renderCard(); turn(); focusGuess(); };
$('sound').onclick = () => save({ sound: !state.sound });
$('close').onclick = () => { if (inChrome) chrome.storage.local.set({ open: false }); };

Art($('grain'));
deal();
if (inChrome) {
  // Opening a page mid-break must not pull the cursor out of that page, so only focus if we already have it.
  chrome.storage.local.get(DEFAULTS).then(s => { state = s; render(); if (document.hasFocus()) focusGuess(); setInterval(tick, 500); });
  chrome.storage.onChanged.addListener(ch => {
    let changed = false, began = false;
    for (const k in ch) if (k in DEFAULTS && JSON.stringify(state[k]) !== JSON.stringify(ch[k].newValue)) {
      if (k === 'timer' && ch[k].newValue?.mode !== state.timer.mode) { page = 'timer'; began = ch[k].newValue?.mode === 'break'; }
      state[k] = ch[k].newValue ?? DEFAULTS[k]; changed = true;
    }
    if (began) deal();
    if (changed) render();
    if (began) focusGuess();
  });
} else {
  state.tasks = [{ text: 'read chapter 4', done: true }, { text: 'sketch two layouts', done: false }, { text: 'reply to Sam', done: false }];
  render(); setInterval(tick, 500);
}
