@echo off
title Club Service
echo Demarrage du Club Service...
cd /d %~dp0..\club-service
..\mvnw.cmd spring-boot:run
pause
