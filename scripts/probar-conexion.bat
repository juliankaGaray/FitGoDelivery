@echo off
echo ===============================
echo PROBANDO CONEXIÓN CON BACKEND
echo ===============================
echo.

echo Probando endpoint de estadísticas...
curl -X GET "http://192.168.1.84:3000/api/clients/stats" -H "Content-Type: application/json"

echo.
echo.
echo Probando endpoint de clientes...
curl -X GET "http://192.168.1.84:3000/api/clients" -H "Content-Type: application/json"

echo.
echo.
echo Si ves respuestas JSON arriba, el backend está funcionando.
echo Si no ves nada o hay errores, reinicia el backend.

pause
