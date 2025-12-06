@echo off
echo ===============================
echo REINICIANDO PARA LISTA DE PRODUCTOS
echo ===============================

echo Deteniendo procesos anteriores...
taskkill /f /im node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Navegando al directorio del backend...
cd backend

echo Iniciando servidor backend...
start "Backend FitGoDelivery" cmd /k "node index.js"

echo Esperando 3 segundos...
timeout /t 3 /nobreak >nul

echo Navegando al directorio del frontend...
cd ..

echo Iniciando frontend...
npx expo start --clear --port 8085
