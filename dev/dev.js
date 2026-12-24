// Development only. Open chrome-extension://<extension id>/dev/index.html (see README). Leave dev/ out of store builds.
(async () => {
  if ((await chrome.management.getSelf()).installType !== 'development') return;
  const $ = id => document.getElementById(id), clock = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  document.querySelector('main').hidden = false;
  const content = document.createElement('script'); content.src = '../content.js'; document.body.append(content); // the same overlay web pages get

  let timer;
  chrome.storage.local.get(DEFAULTS).then(s => { timer = s.timer; });
  chrome.storage.onChanged.addListener(c => { if (c.timer) timer = c.timer.newValue; });
  const log = text => { $('log').textContent = (`${timer ? clock(secondsLeft(timer)) : ''}  ${text}\n` + $('log').textContent).split('\n').slice(0, 8).join('\n'); };
  addEventListener('message', e => { if (['mini', 'full'].includes(e.data?.pomokrill)) log(e.data.pomokrill === 'mini' ? 'folded' : 'opened' + (e.data.animate ? '' : ' (no animation)')); });

  for (const [name, left] of [['25:00', FOCUS], ['10:05', 605], ['10:00', 600.9], ['09:55', 595], ['03:05', 185], ['03:00', 180.9], ['00:05', 5], ['00:00', 0.9]]) {
    const b = document.createElement('button'); b.textContent = name;
    // Except at 25:00, the session "started" long enough ago that its opening 8 seconds are over.
    b.onclick = () => chrome.storage.local.set({ open: true, timer: left === FOCUS ? startFrom(newFocus(), FOCUS) : { ...newFocus(), running: true, end: Date.now() + left * 1000 } });
    $('jumps').append(b);
  }
  $('dark').onclick = () => document.body.classList.toggle('dark');
})();
