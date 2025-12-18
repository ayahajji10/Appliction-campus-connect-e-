@echo off
echo ========================================
echo   Demarrage Config Service
echo ========================================
echo.
cd /d "%~dp0..\config-service"
echo Repertoire actuel: %CD%
echo.
echo Demarrage du service sur le port 8888...
echo.
echo IMPORTANT: Assurez-vous que discovery-service est deja demarre!
echo.
echo Appuyez sur Ctrl+C pour arreter le service
echo.
cd /d "%~dp0.."
call mvnw.cmd -f config-service\pom.xml spring-boot:run
pause

