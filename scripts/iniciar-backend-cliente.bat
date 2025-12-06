@echo off
echo ===============================
echo INICIANDO BACKEND PARA CLIENTES
echo ===============================
echo.
cd /d "%~dp0\backend"
echo Iniciando servidor backend...
node index.js
pause
