@echo off
echo ===============================
echo PROBANDO CAMBIO DE CONTRASEÑA
echo ===============================

echo.
echo 1. Verificando estado actual del usuario...
cd /d C:\android\MyApp\frontend_mob\backend
node verificar-usuario.js

echo.
echo 2. Probando endpoint de cambio de contraseña...
curl -X PUT "http://192.168.1.84:3000/api/users/change-password" -H "Content-Type: application/json" -d "{\"currentPassword\":\"12345\",\"newPassword\":\"nueva123\"}"

echo.
echo 3. Verificando estado después del cambio...
node verificar-usuario.js

echo.
echo Presiona cualquier tecla para continuar...
pause >nul
