@echo off
echo ===============================
echo PROBANDO ENDPOINTS DE CATEGORIAS
echo ===============================

echo.
echo Probando GET /api/categories...
curl -X GET "http://192.168.1.84:3000/api/categories"

echo.
echo.
echo Probando POST /api/categories...
curl -X POST "http://192.168.1.84:3000/api/categories" -H "Content-Type: application/json" -d "{\"name\":\"Prueba Categoría\",\"description\":\"Categoría de prueba desde curl\"}"

echo.
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
