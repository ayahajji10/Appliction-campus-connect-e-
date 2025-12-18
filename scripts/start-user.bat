@echo off
title User Service
echo Demarrage du User Service...
cd /d %~dp0..\user-service
..\mvnw.cmd spring-boot:run
pause
