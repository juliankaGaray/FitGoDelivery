@echo off
echo ========================================
echo    INICIANDO FitGoDelivery COMPLETO
echo ========================================

echo.
echo 1. Iniciando Backend...
start "Backend FitGoDelivery" cmd /k "cd /d C:\android\MyApp\frontend_mob\backend && npm start"

echo.
echo 2. Esperando 3 segundos para que el backend inicie...
timeout /t 3 /nobreak > nul

echo.
echo 3. Iniciando Frontend...
start "Frontend FitGoDelivery" cmd /k "cd /d C:\android\MyApp\frontend_mob && npx expo start --port 8085"

echo.
echo ========================================
echo    AMBOS SERVICIOS INICIADOS
echo ========================================
echo.
echo Backend: http://localhost:3000
echo Frontend: http://localhost:8085
echo.
echo Presiona cualquier tecla para cerrar...
pause > nul
