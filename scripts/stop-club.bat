@echo off
echo Stopping Club Service (Port 8083)...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8083" ^| find "LISTENING"') do taskkill /f /pid %%a
echo Done.
pause
