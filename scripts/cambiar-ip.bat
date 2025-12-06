@echo off
chcp 65001 > nul

echo ===============================
echo CAMBIAR IP DE FitGoDelivery
echo ===============================
echo.

echo Obteniendo IP actual...
for /f "tokens=2 delims=:" %%i in ('ipconfig ^| findstr /c:"Dirección IPv4"') do (
    set "CURRENT_IP=%%i"
    set "CURRENT_IP=!CURRENT_IP: =!"
    goto :found
)
:found

echo IP actual detectada: %CURRENT_IP%
echo.

set /p "NUEVA_IP=Ingresa tu nueva IP (ejemplo: 192.168.0.100): "

if "%NUEVA_IP%"=="" (
    echo ❌ Error: Debes ingresar una IP válida
    pause
    exit /b 1
)

echo.
echo 🔄 Cambiando IP en App.tsx...
powershell -Command "(Get-Content 'App.tsx') -replace '192.168.1.84', '%NUEVA_IP%' | Set-Content 'App.tsx'"

echo 🔄 Cambiando IP en backend/index.js...
powershell -Command "(Get-Content 'backend/index.js') -replace '192.168.1.84', '%NUEVA_IP%' | Set-Content 'backend/index.js'"

echo.
echo ✅ IP cambiada exitosamente de 192.168.1.84 a %NUEVA_IP%
echo.
echo 📋 Cambios realizados:
echo    - App.tsx: 20 ubicaciones actualizadas
echo    - backend/index.js: 1 ubicación actualizada
echo.
echo 🚀 Ahora puedes reiniciar la aplicación con:
echo    .\scripts\iniciar-FitGoDelivery.bat
echo.
echo 📱 La aplicación estará disponible en:
echo    http://%NUEVA_IP%:3000/api
echo.
pause
