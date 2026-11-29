# Sultan of the Desert — Web Edition

Mobile-first HTML5 client for AppCreator24 WebView.

## Live page
https://ha0580389-create.github.io/ZENO/sultan-web/

## What works in this first city build
- Isometric city scene rendered from the project's existing embedded city backdrop.
- Transparent building sprites placed as independent interactive objects.
- Tap a building to open its existing upgrade/management flow.
- Tap an empty outer plot to choose a resource or support building.
- Pan the city with one finger and zoom with pinch or mouse wheel.
- Existing resource generation, build queues, timers, training, reports, and local save logic remain in the inherited game client.
- Existing save key is preserved: `desert_sultan_4x_slg_v1`.

## Important status
This is the first playable city-scene web build. Player accounts, shared multiplayer state, and server-authoritative combat are not connected yet. GitHub Pages serves static files only; it is not the game API or database.

## Project separation
- `/index.html` — existing root game file, unchanged.
- `/preview/` — previous visual preview, unchanged.
- `/sultan-web/` — new AppCreator24 WebView city build.

The build is based on the existing Sultan of the Desert HTML client and its embedded art assets. The separate MIT-licensed Unity clone repository is used as a technical reference only; no code from its Unity client/server or database was copied into this web build.
