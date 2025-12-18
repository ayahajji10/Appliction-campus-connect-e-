@echo off
title Frontend (Next.js)
echo Starting Campus Connecte Frontend...
cd /d %~dp0..\campus-connecte-frontend
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)
echo Starting development server...
call npm run dev
pause
