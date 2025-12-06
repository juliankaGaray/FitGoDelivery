@echo off
chcp 65001 > nul

echo ===============================
echo REINICIANDO CON TEMA OSCURO FINAL EN INVENTARIO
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
echo TEMA OSCURO COMPLETADO EN INVENTARIO:
echo   ✅ Login y Registro
echo   ✅ Dashboard
echo   ✅ Perfil (con toggle)
echo   ✅ Clientes (todas las pantallas)
echo   ✅ Inventario (pantalla principal)
echo   ✅ Agregar Producto (formulario completo)
echo   ✅ Lista de Productos (tarjetas y botones)
echo   ✅ Actualizar Stock (formulario y selección)
echo   ✅ Categorías (lista y tarjetas)
echo   ✅ Estadísticas de inventario
echo   ✅ Campos de entrada dinámicos
echo   ✅ Botones de selección adaptativos
echo   ✅ Tarjetas de categorías
echo.
echo CREDENCIALES:
echo   Email: admin@FitGoDelivery.com
echo   Contraseña: nueva123
echo.
echo FUNCIONALIDADES DEL TEMA OSCURO:
echo   - Toggle instantáneo en Perfil
echo   - Colores adaptativos en toda la app
echo   - Campos de entrada con tema dinámico
echo   - Botones y tarjetas consistentes
echo   - Textos legibles en ambos temas
echo   - Selección de productos con tema dinámico
echo   - Botones de tipo de movimiento adaptativos
echo   - Tarjetas de categorías con tema dinámico
echo.
echo PANTALLAS RESTANTES PARA TEMA OSCURO:
echo   - Editar Producto
echo   - Agregar Categoría
echo   - Editar Categoría
echo   - Buscar Cliente
echo   - Editar Cliente
echo   - Cambiar Contraseña
echo   - Editar Perfil
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
