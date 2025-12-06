@echo off
echo ========================================
echo    INICIANDO FRONTEND FitGoDelivery
echo ========================================
echo.
echo Verificando dependencias...
if not exist node_modules (
    echo Instalando dependencias del frontend...
    npm install
)
echo.
echo Iniciando aplicación móvil...
echo Asegúrate de que el backend esté ejecutándose en puerto 3000
echo.
npm run android
pause
