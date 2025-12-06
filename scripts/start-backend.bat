@echo off
echo ========================================
echo    INICIANDO BACKEND FitGoDelivery
echo ========================================
echo.
echo Verificando dependencias...
cd backend
if not exist node_modules (
    echo Instalando dependencias del backend...
    npm install
)
echo.
echo Iniciando servidor backend...
echo Puerto: 3000
echo API: http://localhost:3000/api
echo.
npm start
pause
