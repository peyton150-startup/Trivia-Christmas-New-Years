# Navidad Guanaca

A bilingual Salvadoran Christmas trivia game for a host and family watching on a TV. The complete bank contains 30 approved questions across all ten categories, each with a bilingual answer, background explanation and references.

## Windows setup

1. Install Node.js 22 or later.
2. From this directory run `npm ci --legacy-peer-deps` and `npm run build`.
3. Double-click `Start-Game.cmd` to start the local server. Open http://127.0.0.1:4173 if the browser does not open automatically. Leave the launcher window open during the game.
4. Connect the laptop to the TV over HDMI. Press Windows+P and choose Duplicate or Second screen only. Select 1920×1080 or the TV's native resolution, then use the game's fullscreen button.

The installed production app loads entirely from the laptop and works with the network disconnected.

### Run from PowerShell

```powershell
Set-Location "C:\Users\nicol\Christmas-Trivia"
npm.cmd ci --legacy-peer-deps
npm.cmd run build
.\Start-Game.cmd
```

For subsequent sessions, run `.\Start-Game.cmd` directly. To start the production server manually, run `npm.cmd run preview -- --host 127.0.0.1 --port 4173 --strictPort` and open http://127.0.0.1:4173.

## Question bank

Edit [src/questions.json](src/questions.json). Each object has a stable unique ID, a category ID listed in [src/content.ts](src/content.ts), a difficulty (`easy`, `moderate`, or `hard`), bilingual `question`, `answer` and `fact` objects with `en` and `es` strings, optional bilingual `alternatives`, and an array of reference URLs. Maintain exactly one question per difficulty in each of the ten categories (30 in total). Keep IDs stable for the same questions to preserve existing progress.

Run `npm run test` to require all 30 questions and validate their structure. Manually review translations and sources when editing the bank.

## Testing

- `npm run ci` runs validation tests, TypeScript, production build and browser tests.
- Run `npx playwright install chromium` before browser tests on Windows.
- To use an already installed Microsoft Edge browser on Windows, set `$env:TRIVIA_BROWSER_CHANNEL = 'msedge'` in PowerShell before running `npm run test:e2e`.
- `docker compose run --build --rm ci` performs the same CI in an isolated Linux container.

The consolidated requirements are in [PROJECT_BRIEF.md](PROJECT_BRIEF.md).
