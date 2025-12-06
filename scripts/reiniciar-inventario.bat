@echo off
echo ===============================
echo REINICIANDO CON MÓDULO INVENTARIO
echo ===============================
echo.

echo ✅ Módulo de Inventario implementado
echo ✅ Pantalla con opciones (Agregar, Ver, Actualizar, Categorías)
echo ✅ Estadísticas dinámicas (Total, Stock Bajo, Categorías)
echo ✅ Alerta de stock inteligente
echo.

echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
taskkill /f /im expo.exe 2>nul

echo.
echo Limpiando cache de Metro...
cd C:\android\MyApp\frontend_mob
npx expo start --clear --port 8085

pause
