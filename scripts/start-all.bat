@echo off
echo ========================================
echo   Demarrage de TOUS les services
echo ========================================
echo.
echo Ce script va ouvrir 6 fenetres de terminal:
echo   1. Discovery Service (Eureka) - Port 8761
echo   2. Config Service - Port 8888
echo   3. Gateway Service - Port 8081
echo   4. User Service - Port 8082
echo   5. Club Service - Port 8083
echo   6. Event Service - Port 8084
echo.
echo ATTENTION: Chaque service s'ouvrira dans une nouvelle fenetre.
echo S'il vous plait, attendez que le Discovery Service soit pret avant que les autres ne demarrent completement.
echo.
pause

start "Discovery Service" cmd /k "cd /d %~dp0..\discovery-service && ..\mvnw.cmd spring-boot:run"
timeout /t 15 /nobreak >nul
echo Discovery Service lance...

start "Config Service" cmd /k "cd /d %~dp0..\config-service && ..\mvnw.cmd spring-boot:run"
timeout /t 10 /nobreak >nul
echo Config Service lance...

start "Gateway Service" cmd /k "cd /d %~dp0..\gateway-service && ..\mvnw.cmd spring-boot:run"
echo Gateway Service lance...

start "User Service" cmd /k "cd /d %~dp0..\user-service && ..\mvnw.cmd spring-boot:run"
echo User Service lance...

start "Club Service" cmd /k "cd /d %~dp0..\club-service && ..\mvnw.cmd spring-boot:run"
echo Club Service lance...

start "Event Service" cmd /k "cd /d %~dp0..\event-service && ..\mvnw.cmd spring-boot:run"
echo Event Service lance...

echo.
echo Tous les services sont en cours de demarrage...
echo.
echo URLs importantes:
echo   - Eureka Dashboard: http://localhost:8761
echo   - Gateway: http://localhost:8081
echo   - Swagger UI (via Gateway): http://localhost:8081/webjars/swagger-ui/index.html
echo.
pause
