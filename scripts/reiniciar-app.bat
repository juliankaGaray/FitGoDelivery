@echo off
echo ========================================
echo    REINICIANDO FitGoDelivery
echo ========================================
echo.

echo [1/4] Deteniendo procesos existentes...
taskkill /f /im node.exe 2>nul
taskkill /f /im expo.exe 2>nul
echo Procesos detenidos.

echo [2/4] Limpiando caché de Metro...
cd /d "%~dp0"
npx expo r -c 2>nul
echo Caché limpiado.

echo [3/4] Iniciando backend...
start "Backend FitGoDelivery" cmd /k "cd /d backend && npm start"

echo Esperando 3 segundos...
timeout /t 3 /nobreak > nul

echo [4/4] Iniciando frontend...
echo.
echo ========================================
echo    APLICACIÓN REINICIADA
echo ========================================
echo Backend: http://localhost:3000
echo Frontend: http://localhost:8083
echo.
echo Presiona 'w' para web o 'a' para Android
echo ========================================

npx expo start --port 8083

pause
