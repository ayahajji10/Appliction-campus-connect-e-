@echo off
echo ========================================
echo   Demarrage Discovery Service (Eureka)
echo ========================================
echo.
cd /d "%~dp0..\discovery-service"
echo Repertoire actuel: %CD%
echo.
echo Demarrage du service sur le port 8761...
echo Dashboard disponible sur: http://localhost:8761
echo.
echo Appuyez sur Ctrl+C pour arreter le service
echo.
cd /d "%~dp0.."
call mvnw.cmd -f discovery-service\pom.xml spring-boot:run
pause

