@echo off
echo ===============================
echo REINICIANDO CON BÚSQUEDA DE CLIENTES
echo ===============================
echo.
echo ✅ Búsqueda de clientes implementada
echo ✅ Filtros flexibles (nombre, apellido, email, teléfono)
echo ✅ Coincidencias parciales
echo ✅ Editar/Eliminar desde resultados
echo.

echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
taskkill /f /im expo.exe 2>nul

echo.
echo Limpiando cache de Metro...
cd C:\android\MyApp\frontend_mob
npx expo start --clear --port 8085

pause
