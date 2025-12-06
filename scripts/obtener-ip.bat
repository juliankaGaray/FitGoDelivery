@echo off
chcp 65001 > nul

echo ===============================
echo OBTENER IP ACTUAL
echo ===============================
echo.

echo 🔍 Buscando tu IP actual...
echo.

for /f "tokens=2 delims=:" %%i in ('ipconfig ^| findstr /c:"Dirección IPv4"') do (
    set "IP=%%i"
    set "IP=!IP: =!"
    echo ✅ Tu IP actual es: !IP!
    echo.
    echo 📱 Para usar esta IP en FitGoDelivery:
    echo    1. Ejecuta: .\scripts\cambiar-ip.bat
    echo    2. Ingresa: !IP!
    echo    3. Reinicia la aplicación
    echo.
    goto :found
)

echo ❌ No se pudo detectar la IP automáticamente
echo.
echo 🔧 Para obtener tu IP manualmente:
echo    1. Ejecuta: ipconfig
echo    2. Busca "Adaptador de LAN inalámbrica Wi-Fi"
echo    3. Anota la "Dirección IPv4"
echo.

:found
echo.
pause
