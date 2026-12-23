const $ = id => document.getElementById(id);
const inChrome = !!globalThis.chrome?.storage;
let state = structuredClone(DEFAULTS), page = 'timer', card = 0, shown = 0, painted = '';
const deck = CARDS.map((_, i) => i).sort(() => Math.random() - 0.5);

const save = change => {
  Object.assign(state, change);
  if (inChrome) chrome.storage.local.set(change);
  render();
};
const play = name => { if (state.sound) Sounds[name](); };
const clockText = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

function turn() {
  play('flip');
  $('note').classList.remove('turn'); void $('note').offsetWidth; $('note').classList.add('turn');
}
function go(to) {
  page = to; $('writing').hidden = true; $('hint').hidden = false;
  render(); turn();
}
function tick() {
  const t = state.timer, left = secondsLeft(t);
  if (t.running && left === 0 && document.visibilityState === 'visible') {
    const next = finish(t);
    if (!inChrome) play('bell');
    if (next.mode !== t.mode) { page = 'timer'; shown = 0; }
    return save({ timer: next });
  }
  $('clock').textContent = clockText(left);
  $('label').textContent = t.mode === 'focus' ? 'focus' : t.over ? 'break is over' : 'break ' + clockText(left);
  const scene = page === 'list' ? 'list' : t.mode === 'focus' ? 'focus' : 'break';
  const p = scene === 'focus' ? Math.round((1 - left / FOCUS) * 100) / 100 : 0;
  if (painted !== scene + p) { Art($('art'), scene, p); painted = scene + p; }
}
function render() {
  const t = state.timer, onBreak = t.mode === 'break';
  $('timer').hidden = page !== 'timer' || onBreak;
  $('break').hidden = page !== 'timer' || !onBreak;
  $('list').hidden = page !== 'list';
  $('tab-timer').setAttribute('aria-selected', page === 'timer');
  $('tab-list').setAttribute('aria-selected', page === 'list');
  $('tab-timer').setAttribute('aria-controls', onBreak ? 'break' : 'timer');
  $('sound').textContent = state.sound ? 'sound on' : 'sound off';
  $('sound').setAttribute('aria-pressed', state.sound);
  $('go').textContent = t.running ? 'pause' : t.left < FOCUS ? 'keep going' : 'start';
  $('more').hidden = !t.over;
  const next = state.tasks.find(x => !x.done);
  $('now').textContent = next ? next.text : state.tasks.length ? 'all done!' : '';
  renderCard(); renderTasks(); tick();
}
function renderCard() {
  const [cat, ask, answer, fact, extra, wiki] = CARDS[deck[card]];
  $('cat').textContent = cat; $('ask').textContent = ask;
  $('answer').textContent = ''; $('fact').textContent = '';
  if (shown) { const s = document.createElement('span'); s.textContent = answer; $('answer').append(s); $('fact').textContent = shown > 1 ? extra + ' ' : fact; }
  if (shown > 1) {
    const a = document.createElement('a');
    a.href = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(wiki); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'read more';
    $('fact').append(a);
  }
  $('reveal').textContent = shown ? 'learn more' : 'show a rare answer';
  $('reveal').hidden = shown > 1;
}
function renderTasks() {
  const kept = document.activeElement?.id;
  $('tasks').replaceChildren(...state.tasks.map((task, i) => {
    const li = document.createElement('li'), box = document.createElement('input'), text = document.createElement('label'), x = document.createElement('button');
    li.className = task.done ? 'done' : '';
    box.type = 'checkbox'; box.id = 'task' + i; box.checked = task.done;
    text.htmlFor = box.id; text.textContent = task.text;
    x.className = 'plain'; x.textContent = '\u00d7'; x.setAttribute('aria-label', 'Erase ' + task.text);
    box.onchange = () => { play(box.checked ? 'strike' : 'erase'); save({ tasks: state.tasks.map((o, j) => j === i ? { ...o, done: box.checked } : o) }); };
    x.onclick = () => { play('erase'); save({ tasks: state.tasks.filter((_, j) => j !== i) }); $('list').focus(); };
    li.append(box, text, x); return li;
  }));
  if (kept?.startsWith('task')) $(kept)?.focus();
}
function write() {
  if (page !== 'list') go('list');
  $('writing').hidden = false; $('hint').hidden = true; $('new').value = ''; $('new').focus();
  $('writing').scrollIntoView({ block: 'nearest' });
}
function stopWriting() { $('writing').hidden = true; $('hint').hidden = false; $('list').focus(); }

document.addEventListener('keydown', e => {
  if (e.key === '/' && e.target.id !== 'new' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); write(); }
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
$('tab-timer').onclick = () => { if (page !== 'timer') go('timer'); };
$('tab-list').onclick = () => { if (page !== 'list') { go('list'); $('list').focus(); } };
document.querySelector('nav').onkeydown = e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const to = page === 'timer' ? 'list' : 'timer'; go(to); $('tab-' + to).focus();
};
$('go').onclick = () => { const t = state.timer; play('pencil'); save({ timer: t.running ? pause(t) : startFrom(t, t.left) }); };
$('rest').onclick = () => { shown = 0; save({ timer: newBreak(true) }); turn(); };
$('reveal').onclick = () => { shown++; play('pencil'); renderCard(); };
$('next').onclick = () => { card = (card + 1) % deck.length; shown = 0; renderCard(); turn(); };
$('back').onclick = () => { save({ timer: startFrom(newFocus(), FOCUS) }); turn(); };
$('more').onclick = () => { play('pencil'); save({ timer: startFrom(state.timer, MORE) }); };
$('sound').onclick = () => save({ sound: !state.sound });
$('close').onclick = () => { if (inChrome) chrome.storage.local.set({ open: false }); };

if (inChrome) {
  chrome.storage.local.get(DEFAULTS).then(s => { state = s; render(); });
  chrome.storage.onChanged.addListener(ch => {
    let changed = false;
    for (const k in ch) if (JSON.stringify(state[k]) !== JSON.stringify(ch[k].newValue)) {
      if (k === 'timer' && ch[k].newValue?.mode !== state.timer.mode) { page = 'timer'; shown = 0; }
      state[k] = ch[k].newValue ?? DEFAULTS[k]; changed = true;
    }
    if (changed) render();
  });
} else {
  state.tasks = [{ text: 'read chapter 4', done: true }, { text: 'sketch two layouts', done: false }, { text: 'reply to Sam', done: false }];
  render();
}
setInterval(tick, 500);
