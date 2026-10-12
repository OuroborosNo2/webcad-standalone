@echo off
cd /d "%~dp0"
node --env-file-if-exists=.env tools/serve.mjs
if errorlevel 1 pause
