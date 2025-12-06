@echo off
echo ===============================
echo REINICIANDO CON ESTADÍSTICAS
echo ===============================
echo.
echo ✅ Estadísticas de clientes implementadas
echo ✅ Total Clientes: Contador real de BD
echo ✅ Clientes Activos: Con email o teléfono
echo ✅ Actualización automática al crear/eliminar
echo.

echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
taskkill /f /im expo.exe 2>nul

echo.
echo Limpiando cache de Metro...
cd C:\android\MyApp\frontend_mob
npx expo start --clear --port 8085

pause
