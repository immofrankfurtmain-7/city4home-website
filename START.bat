@echo off
cd /d "%~dp0"
taskkill /F /IM node.exe >nul 2>&1
if exist .next rmdir /S /Q .next
call npm install
call npm run dev
pause
