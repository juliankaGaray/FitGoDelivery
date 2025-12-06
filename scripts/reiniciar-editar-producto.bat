@echo off
echo ===============================
echo REINICIANDO PARA EDITAR PRODUCTO
echo ===============================

echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Navegando al directorio del backend...
cd backend

echo Iniciando servidor backend...
node index.js
