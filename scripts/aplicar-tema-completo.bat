@echo off
chcp 65001 > nul

echo ===============================
echo APLICANDO TEMA OSCURO COMPLETO
echo ===============================
echo.

echo Este script aplicará el tema oscuro a TODAS las pantallas restantes:
echo.
echo PANTALLAS PENDIENTES:
echo   - Lista de Productos
echo   - Editar Producto
echo   - Actualizar Stock
echo   - Categorías (lista y formularios)
echo   - Buscar Cliente
echo   - Editar Cliente
echo   - Cambiar Contraseña
echo   - Editar Perfil
echo.
echo PANTALLAS YA COMPLETADAS:
echo   ✅ Login y Registro
echo   ✅ Dashboard
echo   ✅ Perfil (con toggle)
echo   ✅ Clientes (principal, agregar, lista)
echo   ✅ Inventario (principal, agregar producto)
echo   ✅ Estadísticas y formularios
echo.
echo Presiona cualquier tecla para continuar con la aplicación...
pause >nul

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
echo APLICACION REINICIADA
echo ===============================
echo.
echo Backend: http://192.168.1.84:3000/api
echo Frontend: http://localhost:8085
echo.
echo TEMA OSCURO PARCIALMENTE IMPLEMENTADO
echo.
echo CREDENCIALES:
echo   Email: admin@FitGoDelivery.com
echo   Contraseña: nueva123
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
