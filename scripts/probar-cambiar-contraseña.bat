@echo off
echo ===============================
echo PROBANDO ENDPOINT CAMBIAR CONTRASEÑA
echo ===============================

echo.
echo Probando PUT /api/users/change-password...
curl -X PUT "http://192.168.1.84:3000/api/users/change-password" -H "Content-Type: application/json" -d "{\"currentPassword\":\"12345\",\"newPassword\":\"nueva123\"}"

echo.
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
