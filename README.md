# No Shorts

A lightweight Chrome extension (Manifest V3) that hides YouTube Shorts everywhere on youtube.com — the sidebar entry, homepage shelf, search results, feeds, filter chips, and thumbnail badges.

## Features

- Hides Shorts in all the places they appear:
  - Sidebar and mini sidebar navigation
  - Homepage Shorts shelf
  - Search results and subscription feed
  - Trending / Explore sections
  - "Shorts" filter chip
  - Shorts badge on video thumbnails
- One-click toggle via the extension popup — state is synced across browsers via `chrome.storage.sync`
- Pure CSS hiding (no DOM thrashing) with re-application on YouTube's SPA navigations
- Zero dependencies, no tracking, no remote code

## Install (unpacked)

1. Clone this repo or download a ZIP.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the project folder.

Visit youtube.com — Shorts are gone. Click the extension icon to toggle.

## How it works

A content script applies a `no-shorts` class to `<html>`, which activates CSS rules in `content.css` that target known Shorts containers (`ytd-reel-shelf-renderer`, `ytd-rich-shelf-renderer[is-shorts]`, links to `/shorts/`, etc.). Because YouTube is a single-page app, the script re-applies state on the `yt-navigate-finish` event so Shorts stay hidden across in-app navigations.

## Project structure

```
.
├── manifest.json       # MV3 manifest
├── content.js          # Toggles the no-shorts class on <html>
├── content.css         # Hiding rules
├── popup.html          # Toggle UI
├── popup.js            # Toggle state + messaging
└── icons/              # Extension icons
```

## Contributing

If YouTube changes its DOM and something starts leaking through, open an issue with the page URL and a screenshot, or send a PR with the updated selector in `content.css`.

## License

MIT — see [LICENSE](LICENSE).
