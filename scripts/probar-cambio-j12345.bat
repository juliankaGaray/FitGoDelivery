@echo off
echo ===============================
echo PROBANDO CAMBIO CON J12345
echo ===============================

echo.
echo Probando cambio de contraseña con J12345...
curl -X PUT "http://192.168.1.84:3000/api/users/change-password" -H "Content-Type: application/json" -d "{\"currentPassword\":\"J12345\",\"newPassword\":\"nueva123\"}"

echo.
echo.
echo Probando login con nueva contraseña...
curl -X POST "http://192.168.1.84:3000/api/users/login" -H "Content-Type: application/json" -d "{\"email\":\"admin@FitGoDelivery.com\",\"password\":\"nueva123\"}"

echo.
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
