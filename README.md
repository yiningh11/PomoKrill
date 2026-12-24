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
- When the note folds and unfolds: `TIMER_UI_CONFIG` and `uiState` in `float.js`; the movement itself is in `adaptive.js` and the end of `note.css`

- Where the note sits and how dragging feels: `TIMER_UI_CONFIG` and `placeNote` in `float.js`; the dragging itself is in `content.js`

## Moving the note
Drag the small timer from anywhere on it, or the open note by its header (the logo and shrimp). It stays where you drop it, in every tab, and is remembered after Chrome restarts.

## Testing the folding timer
1. In `chrome://extensions`, reload PomoKrill and copy its ID.
2. Open `chrome-extension://<that ID>/dev/index.html`. Its buttons jump the shared timer to 25:00, 10:05, 10:00, 09:55, 03:05, 03:00, 00:05 or 00:00.
3. Move the pointer off the note to let it fold. Other open tabs follow the same timer.

Nothing in the extension links to this page, and it only works in an unpacked install. Leave `dev/` out when you zip the extension for the Chrome Web Store.

The note can't appear on Chrome's own pages (such as `chrome://` and the new tab page) or the Chrome Web Store.
Everything is saved in your browser. The extension doesn't read pages or send data anywhere.

Fonts, all bundled in `fonts/` with their licenses: Shrikhand, Archivo Black and IBM Plex Mono (SIL Open Font License 1.1), and Coming Soon (Apache License 2.0).
