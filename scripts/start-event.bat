@echo off
title Event Service
echo Demarrage du Event Service...
cd /d %~dp0..\event-service
..\mvnw.cmd spring-boot:run
pause
