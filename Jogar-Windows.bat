@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Falta instalar o Node.js. Baixe a versao LTS em https://nodejs.org e abra este arquivo de novo.
  pause
  exit /b
)
start "" /min cmd /c "timeout /t 2 >nul & start http://localhost:3000"
node server.js
pause
