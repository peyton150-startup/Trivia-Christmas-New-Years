@echo off
cd /d "%~dp0"
if not exist "dist\index.html" (
  echo Build first with npm ci --legacy-peer-deps and npm run build.
  pause
  exit /b 1
)
start "" /b powershell -NoProfile -Command "for ($attempt = 0; $attempt -lt 60; $attempt++) { try { Invoke-WebRequest -Uri 'http://127.0.0.1:4173' -UseBasicParsing -ErrorAction Stop | Out-Null; Start-Process 'http://127.0.0.1:4173'; break } catch { Start-Sleep -Milliseconds 500 } }"
call npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
