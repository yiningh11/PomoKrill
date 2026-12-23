# PomoKrill
A Pomodoro Chrome extension that turns your 5-minute study breaks into bite-sized trivia sessions. Stay focused, get smarter, and train for Krillion.

## Install
1. Clone or download this repository somewhere you'll keep it.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose this folder (the one containing `manifest.json`).
4. Refresh any tab that was already open. Click the toolbar icon to hide or show the note.

## Where to change things
- Timer lengths: top of `core.js`
- Trivia cards: `cards.js`
- Colors and text: top of `note.css`; print inks and shapes: `art.js`
- Sounds: `sounds.js`
- Mascot: `krill.webp`; page menu: `nav.js`

The note can't appear on Chrome's own pages (such as `chrome://` and the new tab page) or the Chrome Web Store.
Everything is saved in your browser. The extension doesn't read pages or send data anywhere.

Font: Coming Soon, Apache License 2.0 (`fonts/LICENSE.txt`).
