<p align="center">
  <img src="./assets/demo/logo.svg" alt="Her Special Day Emblem" width="128" />
</p>

<h1 align="center">Her Special Day — Interactive Birthday Gift Template</h1>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-E87A9F.svg" alt="License: MIT" /></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26.svg?logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6.svg?logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Vanilla_JS-ES6+-F7DF1E.svg?logo=javascript&logoColor=black" alt="Vanilla JS" />
  <a href="https://ibnu-anjang.github.io/HBD-WEB-TEMPLATE/"><img src="https://img.shields.io/badge/Live_Demo-GitHub_Pages-222222.svg?logo=githubpages&logoColor=white" alt="Live Demo" /></a>
</p>

<p align="center">
  A romantic, <strong>100% client-side</strong> 8-scene interactive birthday gift experience built with pure HTML, CSS, and Vanilla JavaScript—zero frameworks, zero build tools, and configurable from a single file.
</p>

<p align="center">
  <strong><a href="https://ibnu-anjang.github.io/HBD-WEB-TEMPLATE/">View Live Demo</a></strong>
  &nbsp;&middot;&nbsp;
  <a href="#quick-start--customization">Quick Start</a>
  &nbsp;&middot;&nbsp;
  <a href="#privacy-first-deployment-guide">Private Deployment Guide</a>
</p>

---

## Core Highlights

### 1. Eight-Scene Interactive Flow
1. **Countdown Gate** — Locks until a configured ISO 8601 timestamp, with an automatic `localhost` / `?preview=1` fast-preview mode for testing.
2. **Gift Box Reveal** — Animated SVG gift box with lid reveal and canvas confetti burst.
3. **Hero & Floating Polaroids** — Editorial serif typography flanked by floating polaroid cards and soft heart-bokeh canvas particles.
4. **Typewriter Love Letter** — Auto-typing scrollable letter card with a skip-to-full-text action and smart auto-scroll pause when reading manually.
5. **Memories Gallery & Lightbox** — Fanned polaroid stack cards proportional to album photo count, opening a swipeable and keyboard-navigable lightbox modal.
6. **Custom Video Player** — Portrait (`9:16`) or landscape player with multi-video playlist tabs, seek bar, fullscreen toggle, and simulated playback when no `.mp4` is attached.
7. **Birthday Wishes Card** — Ornate keepsake wishes card with corner flourishes.
8. **Closing Scene** — Rotating typewriter headlines and a replay flow jumping back to the gift box.

### 2. Audio & Graceful Fallbacks
- **Built-in Piano Synthesizer**: When `music.src` is left empty (or the audio file is absent), the global music dock seamlessly generates a soft **Web Audio API** arpeggio without external dependencies.
- **Smart BGM Coordination**: Background music automatically pauses when a video starts playing in Scene 6 and resumes when paused or exited.
- **Zero-Broken-UI Placeholders**: Missing photos or videos fall back to styled placeholder cards instead of broken browser icons.

---

## Navigation & Controls

| Interaction | Action |
| :--- | :--- |
| `ArrowLeft` / `ArrowRight` | Navigate previous / next photo inside the album lightbox |
| `Escape` | Close the active album lightbox modal |
| Touch Swipe Left / Right | Browse album photos on mobile and touchscreens |
| `?preview=1` query param | Unlock the countdown in preview mode without editing `config.js` |

---

## Quick Start & Customization

### 1. Clone and Initialize Configuration

```bash
git clone https://github.com/ibnu-anjang/HBD-WEB-TEMPLATE.git
cd HBD-WEB-TEMPLATE
cp config.example.js config.js
```

### 2. Add Your Personal Media

Personal media directories are pre-listed in `.gitignore` so private files are not committed by mistake:
- Place album photos inside `assets/moments/<album-folder>/`
- Place videos inside `assets/video/`
- Place background music `.mp3` inside `assets/music/` (or leave `music.src` empty to use the built-in piano synth)

### 3. Customize `config.js`

- Update `targetDate` (ISO 8601 with timezone offset, e.g., `"2026-12-31T00:00:00+07:00"`).
- Edit texts, letter paragraphs, moment titles, photo paths, and video entries.
- Set `previewMode: false` before sharing the final gift (local `127.0.0.1` / `localhost` automatically stays in preview mode for testing).

### 4. Preview Locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

---

## Privacy-First Deployment Guide

- **Public Portfolio Demo (Template)**: Host directly on **GitHub Pages** using the lightweight SVG placeholders inside `assets/demo/`.
- **Private Personal Gift (Real Photos & Videos)**: Push your customized version to a **Private** GitHub repository and deploy via **Cloudflare Pages** protected with **Cloudflare Access** (Email One-Time PIN) so private media files under `assets/` cannot be accessed publicly.

---

## Project Structure

```text
HBD-WEB-TEMPLATE/
├── .github/workflows/ci.yml   # CI check (JS syntax & SVG XML validation)
├── assets/
│   └── demo/                  # Emblem & lightweight SVG placeholders for the public demo
├── .editorconfig              # Consistent UTF-8 / LF / 2-space formatting
├── .gitignore                 # Ignores personal moments, photos, video, and music folders
├── app.js                     # 8-scene engine, canvas particles, lightbox, player, synth BGM
├── config.example.js          # Clean personal configuration template
├── config.js                  # Active demo configuration
├── index.html                 # Semantic 8-scene HTML structure
├── LICENSE                    # MIT License
└── style.css                  # Responsive dark-rose luxury theme & animations
```

---

## License

Released under the [MIT License](./LICENSE) &copy; 2026 Ibnu Anjang Maulidi.
