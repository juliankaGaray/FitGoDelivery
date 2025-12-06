@echo off
echo ===============================
echo REINICIANDO TODO EL SISTEMA
echo ===============================
echo.

echo 1. Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
taskkill /f /im expo.exe 2>nul

echo.
echo 2. Iniciando backend...
start "Backend FitGoDelivery" cmd /k "cd C:\android\MyApp\frontend_mob\backend && node index.js"

echo.
echo 3. Esperando 3 segundos para que el backend inicie...
timeout /t 3 /nobreak >nul

echo.
echo 4. Iniciando frontend...
cd C:\android\MyApp\frontend_mob
npx expo start --clear --port 8085

pause
