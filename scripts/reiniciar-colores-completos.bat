@echo off
chcp 65001 > nul

echo ===============================
echo REINICIANDO CON COLORES COMPLETOS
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
echo APLICACION REINICIADA
echo ===============================
echo.
echo Backend: http://192.168.1.84:3000/api
echo Frontend: http://localhost:8085
echo.
echo COLOR AMARILLO APLICADO COMPLETAMENTE:
echo   ✅ Color principal: #f5991c (amarillo cálido)
echo   ✅ Se aplica automáticamente a toda la app
echo   ✅ Headers, botones, títulos, elementos primarios
echo   ✅ Funciona en tema claro y oscuro
echo   ✅ Tema oscuro implementado en inventario
echo.
echo PANTALLAS ACTUALIZADAS:
echo   ✅ Login y Registro
echo   ✅ Dashboard
echo   ✅ Perfil (con toggle)
echo   ✅ Clientes (todas las pantallas)
echo   ✅ Buscar Cliente (header y títulos)
echo   ✅ Inventario (todas las pantallas)
echo   ✅ Productos (header y títulos)
echo   ✅ Categorías
echo   ✅ Estadísticas y formularios
echo.
echo CREDENCIALES:
echo   Email: admin@FitGoDelivery.com
echo   Contraseña: nueva123
echo.
echo ELEMENTOS QUE CAMBIARON A AMARILLO:
echo   - Headers de todas las pantallas
echo   - Botones principales
echo   - Títulos y textos destacados
echo   - Elementos de navegación
echo   - Indicadores de estado
echo   - Botones de acción primarios
echo   - Pantalla de Productos
echo   - Pantalla de Buscar Cliente
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
