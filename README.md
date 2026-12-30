# assettokavsa

**Browser-based Tokyo Shutoko C1 night-driving simulator built from scratch in Rust, WebGPU (`wgpu`), and WebAssembly — with real-time multiplayer.**

**[Play Live Demo → assettokavsa.vercel.app](https://assettokavsa.vercel.app)** *(requires a WebGPU-capable desktop browser such as Chrome or Edge)*

![Cockpit 4K Night Drive](docs/screenshots/highway-cockpit-4k.jpg)

![Chase Camera 4K Night Drive](docs/screenshots/highway-chase-4k.jpg)

---

## Overview

`assettokavsa` is a custom browser 3D engine and driving sandbox written without an off-the-shelf game engine. The renderer, map streamer, traffic AI, weather/lighting system, and vehicle physics bridge are implemented in Rust (`~40k` LoC) and WGSL (`31` custom GPU shaders), compiled to WebAssembly, and paired with a zero-dependency Node.js binary WebSocket relay for multiplayer rooms.

### Key Features

- **Custom Rust + WebGPU (`wgpu`) Renderer**
  - `1920×1080` internal rendering with `4× MSAA`, AMD FSR 1.0 upscaling (EASU + RCAS), and FXAA, plus native high-DPI / 4K render override (`?render=3840x2160`).
  - `31` custom WGSL shaders covering PBR materials, dynamic street lighting grid, emissive bloom/halos, volumetric sky/clouds, and cockpit instrument illumination.
  - Real-time interior and side mirrors rendered into dedicated offscreen targets.
  - Dynamic rain and windscreen wiper system with per-pane water/drop shaders.
- **Large-Scale Streaming Highway Map (Shutoko Revival Project 0.9.3)**
  - On-demand tile, collision mesh, and compressed DDS/KTX2 texture streaming directly from Rust/WASM.
  - Multiple parking area and highway spawn points across the expressway network.
- **Vehicle Physics & Controls**
  - Assetto Corsa–derived suspension, drivetrain, and tire physics bridge (`rustyac-physics`) running in WASM.
  - Keyboard and Gamepad support with steering smoothing and dual-motor haptics.
  - Cockpit, Chase, Hood, and Bumper cameras with configurable FOV and seating position.
- **AI Traffic & Real-Time Multiplayer**
  - Multi-lane AI traffic fleet (`32` active vehicles) with collision handling and night taillight/brake-light logic.
  - Room-based multiplayer (up to `12` players per room) over a zero-dependency binary WebSocket relay (`server/relay.mjs`) with `60 Hz` pose broadcast (adaptive `30 Hz` congestion fallback) and `15 Hz` host-authoritative traffic sync.

---

## Architecture

```text
┌────────────────────────────────────────────────────────────────┐
│ Browser Client (Vercel)                                        │
│  ├── web/           Vite + ES modules UI, input, MP client     │
│  ├── src/           Rust + wgpu renderer, 31 WGSL shaders,     │
│  │                  map streamer, traffic AI, weather/rain     │
│  └── physics/       Rust vehicle physics bridge (WASM)         │
└───────────────────────────────┬────────────────────────────────┘
                                │ Binary WebSocket (60 Hz pose / 15 Hz traffic)
                                ▼
┌────────────────────────────────────────────────────────────────┐
│ Multiplayer Relay (Render — server/relay.mjs)                  │
│  Zero-dependency Node.js RFC 6455 WebSocket room relay         │
└────────────────────────────────────────────────────────────────┘
```

---

## Controls

| Action | Key |
| --- | --- |
| Throttle / Brake | `W` / `S` (or `↑` / `↓`) |
| Steer | `A` / `D` (or `←` / `→`) |
| Shift Up / Down | `E` / `Q` |
| Headlights (Off / Low / High) | `L` |
| Cycle Camera | `C` |
| Reset Car | `R` |

Gamepad (Xbox / DualSense) steering, triggers, shifting, and vibration are supported out of the box.

---

## Local Development

### Prerequisites

- Rust (stable) + [`wasm-pack`](https://rustwasm.github.io/wasm-pack/)
- Node.js 20+

### Build & Run

```sh
# 1. Compile the Rust/WebGPU engine to WebAssembly
wasm-pack build --target web --out-dir web/pkg

# 2. Install web dependencies and start the dev server (http://127.0.0.1:8781)
npm --prefix web install
npm --prefix web run dev

# 3. (Optional) Start the local multiplayer WebSocket relay (ws://127.0.0.1:8782)
npm --prefix web run relay
```

### Production Build

```sh
npm --prefix web run build
```

The production build packages and gzip-compresses map textures and active traffic models into `web/dist/`.

---

## Repository Structure

- `src/` — Rust WebGPU engine, shaders (`src/shaders/`), map streaming, traffic AI, cockpit & rain systems
- `physics/` — Rust vehicle physics bridge compiled into the WASM module
- `web/` — Frontend shell, HUD, camera/environment panels, multiplayer client, and Vite config
- `server/` — Standalone Node.js WebSocket relay (`relay.mjs`) + Render deployment config (`render.yaml`)
- `tests/` — Rust loader and meshopt integration tests
- `scripts/` — Headless Playwright WebGPU probes and benchmark runners (excluded from web deploys)
