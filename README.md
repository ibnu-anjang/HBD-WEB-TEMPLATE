# Interactive Birthday Gift Web Template

A romantic, multi-scene interactive birthday web experience built with pure **HTML, CSS, and Vanilla JavaScript**—zero build steps or external frameworks required. Fully configurable from a single file (`config.js`) and safe to host publicly with built-in demo placeholders.

**Live Demo (GitHub Pages):** `https://ibnu-anjang.github.io/HBD-WEB-TEMPLATE/`  
*(Add `?preview=1` or keep `previewMode: true` in demo config to unlock the countdown in 3 seconds.)*

---

## Features

- **8 Interactive Scenes** with smooth transitions and ambient starfield/heart-bokeh canvas:
  1. **Countdown Gate** — Locks until a target birthday timestamp (`ISO 8601`), with an optional fast preview mode.
  2. **Gift Box Reveal** — Interactive animated gift box with confetti burst.
  3. **Hero & Floating Polaroids** — Centered display typography surrounded by floating polaroid cards.
  4. **Typewriter Love Letter** — Auto-typing scrollable letter with a skip option.
  5. **Memories Gallery & Lightbox** — Multi-folder polaroid grid that opens a swipeable/keyboard-navigable album modal.
  6. **Video Player** — Portrait/landscape custom video player with multi-video tabs, seek bar, fullscreen toggle, and simulated fallback when no `.mp4` is attached.
  7. **Birthday Wishes Card** — Framed keepsake wishes card.
  8. **Closing Scene** — Rotating typewriter headlines and replay button.
- **Background Music Dock** — Plays a custom `.mp3` track and automatically falls back to a built-in **Web Audio API piano synthesizer** when no audio file is configured, with auto-pause during video playback.
- **Privacy-Friendly Structure** — Personal media folders (`assets/moments/`, `assets/video/`, `assets/music/`) are pre-ignored in `.gitignore`, while `assets/demo/` powers the public template preview.

---

## Project Structure

```text
HBD-WEB-TEMPLATE/
├── index.html           # 8-scene semantic markup
├── style.css            # Responsive dark-rose luxury theme & animations
├── app.js               # Interactive engine, canvas, lightbox, player, synth BGM
├── config.js            # Active site configuration (demo defaults)
├── config.example.js    # Clean template to copy/customize for personal use
└── assets/
    └── demo/            # Lightweight SVG placeholders for the public demo
```

---

## Quick Start & Customization

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ibnu-anjang/HBD-WEB-TEMPLATE.git
   cd HBD-WEB-TEMPLATE
   ```

2. **Copy the example configuration:**
   ```bash
   cp config.example.js config.js
   ```

3. **Add your own media (automatically ignored by `.gitignore`):**
   - Put album photos inside `assets/moments/<folder-name>/`
   - Put videos inside `assets/video/`
   - Put background music `.mp3` inside `assets/music/` (or leave `music.src` empty to use the built-in piano synth)

4. **Edit `config.js`:**
   - Update `targetDate` (e.g. `"2026-12-31T00:00:00+07:00"`), texts, letter paragraphs, photo paths, and video list.
   - Set `previewMode: false` before sharing with your recipient (note: `localhost` / `127.0.0.1` automatically unlocks preview mode for local testing).

5. **Preview locally:**
   ```bash
   python3 -m http.server 8080
   ```
   Open `http://localhost:8080` in your browser.

---

## Deploying Privately vs. Publicly

- **Public Demo (Template):** Host directly on **GitHub Pages** using the `assets/demo/` placeholders.
- **Private Gift (With Real Photos/Videos):** Keep your customized repo **Private** and deploy via **Cloudflare Pages** protected with **Cloudflare Access** (Email OTP) so private media files under `assets/` cannot be accessed directly without authentication.
