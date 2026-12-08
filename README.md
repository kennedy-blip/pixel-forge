# Pixel Forge — Pixel-Art & Game-Sprite Foundry

A Vue 3 + Vite indexed-color sprite studio. The repository intentionally contains **zero TypeScript**.

## Development

```bash
npm install
npm run dev
npm test
npm run build
```

## Deploy to Vercel

Import `kennedy-blip/pixel-forge`, keep the root directory at `.`, build command `npm run build`, and output directory `dist`.

## Android

The GitHub Actions workflow builds the web app and attempts a Capacitor Android release APK using JDK 17 and Android SDK. The CI artifact is the authoritative install package. An unsigned APK is not a Play Store release; configure signing secrets before distribution. The UI does not present a text/ZIP fallback as an installable APK.

## Current implementation scope

Working: indexed framebuffer, crisp canvas drawing, pencil/eraser/fill, Bresenham strokes, curated palettes, local autosave, undo, frame duplication/playback, PNG export, GIF export, project JSON export, portable share-code helpers, Bayer and Floyd–Steinberg algorithms, deterministic atlas manifest, capability simulator labels.

Not yet complete: Rust/WASM parity runtime, Go API, native Java sensor/haptics plugins, full Wang auto-tiling editor, complete layer/cel animation controls, QR sharing, WebCodecs export, perceptual OKLab quantization, and signed APK release. These are not advertised as complete in the interface.
