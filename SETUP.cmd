@echo off
cd /d "%~dp0"
call pnpm install --frozen-lockfile
if errorlevel 1 goto failed
call pnpm build
if errorlevel 1 goto failed
echo Build complete. Run START.cmd.
pause
exit /b 0
:failed
echo Setup failed. Review the error above.
pause
exit /b 1
