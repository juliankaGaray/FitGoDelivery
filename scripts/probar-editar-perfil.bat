@echo off
echo ===============================
echo PROBANDO ENDPOINT EDITAR PERFIL
echo ===============================

echo.
echo Probando PUT /api/users/update-profile...
curl -X PUT "http://192.168.1.84:3000/api/users/update-profile" -H "Content-Type: application/json" -d "{\"name\":\"Jorge Leiva Actualizado\",\"email\":\"jorge.actualizado@gmail.com\"}"

echo.
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
