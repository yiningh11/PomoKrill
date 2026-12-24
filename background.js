importScripts('core.js');
const load = () => chrome.storage.local.get(DEFAULTS);

async function badge(t) {
  await chrome.action.setBadgeBackgroundColor({ color: t.mode === 'focus' ? '#41654c' : '#ed5086' });
  await chrome.action.setBadgeText({ text: t.running ? String(Math.ceil(secondsLeft(t) / 60)) : '' });
}
async function schedule(t) {
  await chrome.alarms.clear('end');
  await chrome.alarms.clear('badge');
  if (t.running) {
    await chrome.alarms.create('end', { when: t.end });
    await chrome.alarms.create('badge', { periodInMinutes: 0.5 });
  }
  await badge(t);
}
async function bell() {
  const has = await chrome.offscreen.hasDocument();
  if (!has) await chrome.offscreen.createDocument({
    url: 'offscreen.html', reasons: ['AUDIO_PLAYBACK'], justification: 'Ring the bell when the timer ends.'
  });
  chrome.runtime.sendMessage('bell').catch(() => {});
}
async function check() {
  const { timer } = await load();
  if (timer.running && timer.end <= Date.now() + 500) {
    const next = finish(timer);
    await chrome.storage.local.set(next.mode !== timer.mode ? { timer: next, open: true } : { timer: next });
  } else await schedule(timer);
}

chrome.action.onClicked.addListener(async () => {
  const { open } = await load();
  await chrome.storage.local.set({ open: !open });
});
chrome.alarms.onAlarm.addListener(async a => {
  if (a.name === 'end') return check();
  badge((await load()).timer);
});
chrome.storage.onChanged.addListener(async ch => {
  if (!ch.timer) return;
  const now = ch.timer.newValue, was = ch.timer.oldValue || DEFAULTS.timer;
  if (!now) return;
  await schedule(now);
  const breakBegan = was.mode === 'focus' && now.mode === 'break' && !now.manual;
  const breakEnded = !was.over && now.over;
  if (!breakBegan && !breakEnded) return;
  const { sound } = await load();
  if (sound) bell();
  chrome.notifications.create('timer', {
    type: 'basic', iconUrl: 'icons/128.png', silent: true,
    title: breakBegan ? 'Break time' : 'Break is over',
    message: breakBegan ? 'Your trivia cards are ready.' : 'Ready for the next 25 minutes?'
  });
});
chrome.runtime.onStartup.addListener(check);
chrome.runtime.onInstalled.addListener(async () => {
  await check();
  // Tabs that were already open don't get content scripts until they reload.
});
