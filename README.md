# Candor: Siege of Newharf

Over-the-shoulder archery and parkour wave survival in the browser. You play Candor Nockcrest holding the rooftops of Newharf while goblins, bombers and orc brutes pour through the broken gates, wave after wave.

![CI](../../actions/workflows/ci.yml/badge.svg)

## Features
- Third-person bow combat: hold to draw, release to loose, aim-in-air slows time, arrows lean toward nearby foes
- Parkour: sprint, wall-run, wall-kick, ledge grab, slide, plunge attack
- Endless waves with score, combo and a "Smith" super meter
- Physics by [Rapier](https://rapier.rs/) (WASM), rendering and post-processing (bloom, GTAO) by [three.js](https://threejs.org/)
- Desktop (mouse + keyboard) and touch controls, four graphics presets

## Stack
Single `index.html`, no build step. three.js 0.170 and `@dimforge/rapier3d-compat` 0.14 load through an import map from jsDelivr.

## Run locally
```bash
npm start            # python3 -m http.server 4173
# open http://localhost:4173
```
Any static file server works; opening the file directly (`file://`) won't, because ES modules need HTTP.

## Controls
| Input | Action |
|---|---|
| WASD / mouse | Move / look |
| Shift | Sprint |
| Space | Jump, wall kick, wall jump |
| LMB (hold) | Draw bow, release to loose |
| RMB | Aim (slows time in the air) |
| F or E | Blade (in the air: plunge) |
| C or Ctrl | Slide |
| R | Become Smith when the bar is full |
| Q | Swap shoulder |
| Esc / M | Pause / mute |

## Tests and CI
- `npm run check`: validates the import map and syntax-checks the game's module script with Node (no browser).
- `npx playwright test`: headless Chromium smoke test. Serves the page, waits for three.js and Rapier to load, starts a run, checks the HUD appears and no page errors fire, and saves menu and in-game screenshots.

GitHub Actions runs both on every push and pull request and uploads the screenshots as a build artifact.
