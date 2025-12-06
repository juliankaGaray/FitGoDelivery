@echo off
echo ===============================
echo REINICIANDO CON AGREGAR PRODUCTO
echo ===============================
echo.

echo ✅ Formulario de Agregar Producto implementado
echo ✅ Campos: Nombre, Descripción, Precio, Stock, Categoría, SKU
echo ✅ Validaciones completas
echo ✅ Selector de categorías dinámico
echo ✅ Conexión con base de datos
echo ✅ Actualización de estadísticas
echo.

echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
taskkill /f /im expo.exe 2>nul

echo.
echo Limpiando cache de Metro...
cd C:\android\MyApp\frontend_mob
npx expo start --clear --port 8085

pause
