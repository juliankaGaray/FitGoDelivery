@echo off
chcp 65001 > nul

echo ===============================
echo REINICIANDO CON DEBUG DE REGISTRO
echo ===============================
echo.

echo Deteniendo procesos de Node.js...
taskkill /f /im node.exe 2>nul

echo.
echo Esperando 3 segundos...
timeout /t 3 /nobreak >nul

echo.
echo Iniciando backend con logs de debug...
start "Backend FitGoDelivery" cmd /k "cd /d C:\android\MyApp\frontend_mob\backend && node index.js"

echo.
echo Esperando 5 segundos para que el backend inicie...
timeout /t 5 /nobreak >nul

echo.
echo Iniciando frontend...
cd /d C:\android\MyApp\frontend_mob
npx expo start --clear --port 8085

echo.
echo ===============================
echo APLICACION REINICIADA CON DEBUG
echo ===============================
echo.
echo Backend: http://192.168.1.84:3000/api
echo Frontend: http://localhost:8085
echo.
echo LOGS DE DEBUG AGREGADOS:
echo   ✅ Frontend: Muestra datos enviados
echo   ✅ Backend: Muestra datos recibidos
echo   ✅ Backend: Muestra tipos de datos
echo   ✅ Backend: Muestra validaciones paso a paso
echo.
echo PARA PROBAR EL REGISTRO:
echo   1. Ve a la pantalla de registro
echo   2. Llena todos los campos
echo   3. Presiona "Crear Cuenta"
echo   4. Revisa los logs en la consola del backend
echo   5. Revisa los logs en la consola del frontend
echo.
echo DATOS DE PRUEBA:
echo   Nombre: Jennifer
echo   Apellido: Zamora
echo   Email: jennifer@test.com
echo   Teléfono: 3205485723
echo   Contraseña: Jen123
echo   Confirmar: Jen123
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
