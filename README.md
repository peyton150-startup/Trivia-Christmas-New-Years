# 2027 New Year's Trivia / Trivia de Año Nuevo

A bilingual Salvadoran-American New Year’s trivia game for a host and family watching on a TV. The current bank contains 57 questions across eight categories, each with a bilingual answer, background explanation and references.

## Windows setup

1. Install Node.js 22 or later.
2. From this directory run `npm ci --legacy-peer-deps` and `npm run build`.
3. Double-click `Start-Game.cmd` to start the local server. Open http://127.0.0.1:4173 if the browser does not open automatically. Leave the launcher window open during the game.
4. Connect the laptop to the TV over HDMI. Press Windows+P and choose Duplicate or Second screen only. Select 1920×1080 or the TV's native resolution, then use the game's fullscreen button.

The installed production app loads entirely from the laptop and works with the network disconnected.

### Run from PowerShell

```powershell
Set-Location "C:\Users\nicol\Christmas-New-Years-Trivia"
npm.cmd ci --legacy-peer-deps
npm.cmd run build
.\Start-Game.cmd
```

For subsequent sessions, run `.\Start-Game.cmd` directly. To start the production server manually, run `npm.cmd run preview -- --host 127.0.0.1 --port 4173 --strictPort` and open http://127.0.0.1:4173.

## Question bank

Edit [src/questions.json](src/questions.json). Each object has a stable unique ID, a category ID listed in [src/content.ts](src/content.ts), a difficulty (`easy`, `moderate`, or `hard`), bilingual `question`, `hint`, `answer` and `fact` objects with `en` and `es` strings, optional bilingual `alternatives`, and an array of reference URLs. Categories can contain any number of questions at any difficulty. Add category metadata in `src/content.ts` when introducing a new category. Keep IDs stable for the same questions to preserve existing progress.

Run `npm run test` to validate the active bank. Manually review translations and sources when editing the bank.

## Testing

- `npm run ci` runs validation tests, TypeScript, production build and browser tests.
- Run `npx playwright install chromium` before browser tests on Windows.
- To use an already installed Microsoft Edge browser on Windows, set `$env:TRIVIA_BROWSER_CHANNEL = 'msedge'` in PowerShell before running `npm run test:e2e`.
- `docker compose run --build --rm ci` performs the same CI in an isolated Linux container.

Visual parameters are in `src/celebration.tsx` (the exported `animation` object) and `src/styles.css` (palette, layout, and CSS keyframes). The finale countdown is ceremonial.

Animation quality is available in Settings. Off, Low, Standard and High adjust passive visual effects while preserving the game.
