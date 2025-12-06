@echo off
echo ===============================
echo PROBANDO ENDPOINT DE PRODUCTOS
echo ===============================

echo Probando endpoint de categorias...
curl -X GET "http://192.168.1.84:3000/api/categories"

echo.
echo.
echo Probando endpoint de productos...
curl -X GET "http://192.168.1.84:3000/api/products"

echo.
echo.
echo Presione una tecla para continuar...
pause
