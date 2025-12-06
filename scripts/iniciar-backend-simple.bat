@echo off
echo ========================================
echo    INICIANDO BACKEND FitGoDelivery
echo ========================================

echo.
echo 1. Verificando MySQL...
echo    Asegurate de que XAMPP esté corriendo

echo.
echo 2. Iniciando Backend...
cd /d C:\android\MyApp\frontend_mob\backend
echo Directorio actual: %CD%
echo.
echo Ejecutando: node index.js
node index.js

echo.
echo Presiona cualquier tecla para cerrar...
pause > nul
