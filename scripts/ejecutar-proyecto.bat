@echo off
echo ========================================
echo    FitGoDelivery - SISTEMA DE GESTION
echo ========================================
echo.
echo Iniciando el sistema completo...
echo.

echo [1/3] Verificando dependencias...
cd /d "%~dp0"
if not exist "node_modules" (
    echo Instalando dependencias del frontend...
    npm install
    if errorlevel 1 (
        echo ERROR: No se pudieron instalar las dependencias del frontend
        pause
        exit /b 1
    )
)

if not exist "backend\node_modules" (
    echo Instalando dependencias del backend...
    cd backend
    npm install
    if errorlevel 1 (
        echo ERROR: No se pudieron instalar las dependencias del backend
        pause
        exit /b 1
    )
    cd ..
)

echo [2/3] Iniciando backend...
start "Backend FitGoDelivery" cmd /k "cd /d backend && npm start"

echo Esperando 3 segundos para que el backend se inicie...
timeout /t 3 /nobreak > nul

echo [3/3] Iniciando frontend...
echo.
echo ========================================
echo    INSTRUCCIONES DE USO:
echo ========================================
echo 1. El backend se ejecuta en: http://localhost:3000
echo 2. El frontend se ejecuta en: http://localhost:8081
echo 3. Para Android: Presiona 'a' cuando aparezca el menu
echo 4. Para Web: Presiona 'w' cuando aparezca el menu
echo 5. Credenciales de prueba:
echo    - Email: admin@FitGoDelivery.com
echo    - Password: 12345
echo.
echo ========================================

npx expo start --clear

pause
