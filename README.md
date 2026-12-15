# NEO TOKYO — Interactive 3D City Map

**Live demo: https://cyberpunk-3d-map.onrender.com**

An explorable, neon-soaked 3D city rendered entirely in the browser with
React, Three.js and custom shaders. No backend — a fully static site.

![NEO TOKYO](src/assets/city.webp)

## Features

- **Procedural night city** — districts, landmarks, traffic and transport
  systems generated and rendered in real time (Three.js + GLSL shaders)
- **Six districts** — City Center, Neon Alley, North Hills, East Industrial,
  Bayfront and Old Town, each with named landmarks and guided viewpoints
- **Free camera** — drag to rotate, scroll/pinch to zoom, jump between
  viewpoints from the map panels
- **Ambient audio** — procedural soundscape via the Web Audio API
- **Static & fast** — assets served byte-identical with immutable caching;
  repeat visits transfer ~1 KB

## Tech stack

React 19 · TypeScript · Three.js · Vite · Tailwind CSS · Motion

## Run locally

```sh
npm ci
npm run dev        # development server
npm run build      # production build (dist/)
npm run preview    # serve the production build
npm run typecheck
```

Requires Node `>=22.12 <25` (see `.node-version`).

A single-file build (everything inlined into one HTML) is also available:

```sh
npm run build:singlefile
```

## Deploy

The repo ships a `render.yaml` Blueprint for a Render Static Site
(CDN-served, no sleep/cold start): Render Dashboard → **New** →
**Blueprint** → select this repository. Any static host works too —
build with `npm ci && npm run build` and publish `dist/`, with an
SPA rewrite of `/*` → `/index.html`.

## License

[MIT](LICENSE) © 2026 Yuichiro Okano. Third-party dependency and font
licenses are collected in [`public/licenses/`](public/licenses/).
