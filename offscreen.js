chrome.runtime.onMessage.addListener(m => { if (m === 'bell') Sounds.bell(); });
