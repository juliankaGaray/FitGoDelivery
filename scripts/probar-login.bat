@echo off
echo ===============================
echo PROBANDO LOGIN
echo ===============================

echo.
echo Probando login con admin123...
curl -X POST "http://192.168.1.84:3000/api/users/login" -H "Content-Type: application/json" -d "{\"email\":\"admin@FitGoDelivery.com\",\"password\":\"admin123\"}"

echo.
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
