@echo off
echo ===============================
echo REINICIANDO APP CON SCROLL FIX
echo ===============================
echo.
echo ✅ Formularios con teclado arreglados
echo ✅ Lista de clientes con scroll
echo.

echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
taskkill /f /im expo.exe 2>nul

echo.
echo Limpiando cache de Metro...
cd C:\android\MyApp\frontend_mob
npx expo start --clear --port 8085

pause
