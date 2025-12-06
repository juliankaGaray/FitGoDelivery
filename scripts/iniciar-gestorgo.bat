@echo off
chcp 65001 > nul

echo ===============================
echo FitGoDelivery - INICIO RAPIDO
echo ===============================
echo.

echo Deteniendo procesos de Node.js...
taskkill /f /im node.exe 2>nul

echo.
echo Esperando 3 segundos...
timeout /t 3 /nobreak >nul

echo.
echo Iniciando backend...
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
echo FitGoDelivery INICIADO
echo ===============================
echo.
echo Backend: http://192.168.1.84:3000/api
echo Frontend: http://localhost:8085
echo.
echo CREDENCIALES:
echo   Email: admin@FitGoDelivery.com
echo   Contraseña: nueva123
echo.
echo FUNCIONALIDADES:
echo   ✅ Login y Registro funcional
echo   ✅ Dashboard con módulos
echo   ✅ Clientes (CRUD completo)
echo   ✅ Inventario (CRUD completo)
echo   ✅ Productos (CRUD completo)
echo   ✅ Categorías (CRUD completo)
echo   ✅ Perfil (editar y cambiar contraseña)
echo   ✅ Tema oscuro con toggle
echo   ✅ Color amarillo #f5991c
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
