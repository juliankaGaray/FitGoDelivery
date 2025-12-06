@echo off
echo ===============================
echo INICIANDO FitGoDelivery SIMPLE
echo ===============================
echo.
cd /d "%~dp0"
echo Limpiando cache...
npx expo start --clear --port 8085
pause
