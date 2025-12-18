@echo off
echo ========================================
echo   Demarrage Gateway Service
echo ========================================
echo.
cd /d "%~dp0..\gateway-service"
echo Repertoire actuel: %CD%
echo.
echo Demarrage du service sur le port 8081...
echo.
echo IMPORTANT: Assurez-vous que discovery-service est deja demarre!
echo.
echo Appuyez sur Ctrl+C pour arreter le service
echo.
cd /d "%~dp0.."
call mvnw.cmd -f gateway-service\pom.xml spring-boot:run
pause

