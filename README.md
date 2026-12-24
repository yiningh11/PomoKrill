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
- Accepted answers, niche answers and known wrong answers: `answers.js` (the format is explained at the top)
- Colors, fonts, spacing and textures: top of `note.css`; paper grain: `art.js`; drawings: `art/`
- Sounds: `sounds.js`

The note can't appear on Chrome's own pages (such as `chrome://` and the new tab page) or the Chrome Web Store.
Everything is saved in your browser. The extension doesn't read pages or send data anywhere.

Fonts, all bundled in `fonts/` with their licenses: Shrikhand, Archivo Black and IBM Plex Mono (SIL Open Font License 1.1), and Coming Soon (Apache License 2.0).
