# Quill.js Desktop Editor PoC

Proof of Concept für einen Rich-Text-Editor mit [Quill.js](https://quilljs.com/), implementiert in zwei Varianten:

- **Electron** - Chromium-basierte Desktop-App
- **Tauri** - Leichtgewichtige Alternative mit System WebView + Rust

Beide Projekte verwenden **Svelte 5** + **TypeScript** + **Vite**.

## Projektstruktur

```
desktop-editor/
├── electron-quill-poc/    # Electron-Variante
└── tauri-quill-poc/       # Tauri-Variante
```

---

## Voraussetzungen

### Alle Plattformen

- [Node.js](https://nodejs.org/) 18+
- npm (kommt mit Node.js)

### Zusätzlich für Tauri

- [Rust](https://rustup.rs/) (via rustup installieren)

#### Linux (Debian/Ubuntu)

```bash
sudo apt update
sudo apt install -y pkg-config libglib2.0-dev libwebkit2gtk-4.1-dev \
  libappindicator3-dev librsvg2-dev libssl-dev
```

#### macOS

```bash
xcode-select --install
```

#### Windows

- [Visual Studio Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
- Bei Installation "Desktop development with C++" auswählen

---

## Installation

### Electron-Projekt

```bash
cd electron-quill-poc
npm install
```

### Tauri-Projekt

```bash
cd tauri-quill-poc
npm install
```

---

## Entwicklung

### Electron

```bash
cd electron-quill-poc
npm run dev
```

Öffnet automatisch das Electron-Fenster mit Hot-Reload.

### Tauri

```bash
cd tauri-quill-poc

# Nur Frontend im Browser testen
npm run dev

# Als native App starten
npm run tauri:dev
```

---

## Build für Produktion

### Electron

```bash
cd electron-quill-poc

# Für aktuelles OS
npm run build

# Plattform-spezifisch
npm run build:linux   # AppImage, deb
npm run build:win     # exe, portable
npm run build:mac     # dmg, zip
```

Build-Artefakte: `electron-quill-poc/release/`

### Tauri

```bash
cd tauri-quill-poc
npm run tauri:build
```

Build-Artefakte: `tauri-quill-poc/src-tauri/target/release/bundle/`

---

## Features

| Feature | Electron | Tauri |
|---------|----------|-------|
| Rich-Text Editor (Quill.js) | ✅ | ✅ |
| File > New (Ctrl+N) | ✅ | ✅ |
| File > Open (Ctrl+O) | ✅ | ✅ |
| File > Save (Ctrl+S) | ✅ | ✅ |
| File > Save As (Ctrl+Shift+S) | ✅ | ✅ |
| Native Menüleiste | ✅ | ❌ (Web-basiert) |
| Bundle-Größe | ~150+ MB | ~10-15 MB |

---

## Vergleich Electron vs Tauri

| Aspekt | Electron | Tauri |
|--------|----------|-------|
| Runtime | Chromium + Node.js | System WebView + Rust |
| Bundle-Größe | Groß (~150+ MB) | Klein (~10-15 MB) |
| RAM-Verbrauch | Höher | Niedriger |
| Backend-Sprache | JavaScript | Rust |
| Plattform-APIs | Node.js APIs | Tauri APIs (Rust) |
| Lernkurve | Einfacher | Steiler (Rust) |

---

## Lizenz

MIT
