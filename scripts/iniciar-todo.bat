@echo off
echo ========================================
echo    INICIANDO FitGoDelivery COMPLETO
echo ========================================
echo.

echo [1/2] Iniciando backend...
start "Backend" cmd /k "cd /d backend && npm start"

echo Esperando 5 segundos...
timeout /t 5 /nobreak > nul

echo [2/2] Iniciando frontend...
echo.
echo ========================================
echo    SISTEMA LISTO
echo ========================================
echo Backend: http://localhost:3000
echo Frontend: http://localhost:8082
echo.
echo Credenciales:
echo Email: admin@FitGoDelivery.com
echo Password: 12345
echo ========================================

npx expo start --port 8082

pause
