@echo off
echo ========================================
echo    VERIFICACION DEL PROYECTO FitGoDelivery
echo ========================================
echo.

echo 📍 Verificando directorio actual...
echo Directorio: %CD%
echo.

echo 📁 Verificando estructura del proyecto...
if exist "package.json" (
    echo ✅ package.json encontrado
) else (
    echo ❌ package.json NO encontrado
    echo    Debes estar en: C:\android\MyApp\frontend_mob
    pause
    exit /b 1
)

if exist "App.tsx" (
    echo ✅ App.tsx encontrado
) else (
    echo ❌ App.tsx NO encontrado
)

if exist "app.json" (
    echo ✅ app.json encontrado
) else (
    echo ❌ app.json NO encontrado
)

if exist "src" (
    echo ✅ Carpeta src encontrada
) else (
    echo ❌ Carpeta src NO encontrada
)

if exist "backend" (
    echo ✅ Carpeta backend encontrada
) else (
    echo ❌ Carpeta backend NO encontrada
)

if exist "database" (
    echo ✅ Carpeta database encontrada
) else (
    echo ❌ Carpeta database NO encontrada
)

echo.
echo 📦 Verificando dependencias...
if exist "node_modules" (
    echo ✅ node_modules encontrado
) else (
    echo ❌ node_modules NO encontrado
    echo    Ejecuta: npm install
)

echo.
echo 🗄️ Verificando base de datos...
if exist "database\db_node.sql" (
    echo ✅ Script de base de datos encontrado
) else (
    echo ❌ Script de base de datos NO encontrado
)

echo.
echo 🚀 Verificando scripts disponibles...
echo Scripts en package.json:
type package.json | findstr "scripts" -A 10

echo.
echo ========================================
echo    INSTRUCCIONES PARA EJECUTAR
echo ========================================
echo.
echo 1. Para iniciar BACKEND:
echo    cd backend
echo    npm start
echo.
echo 2. Para iniciar FRONTEND (en otra terminal):
echo    npm start
echo.
echo 3. O usar los scripts:
echo    start-backend.bat
echo    start-frontend.bat
echo.
echo 4. Datos de login:
echo    Email: admin@FitGoDelivery.com
echo    Contraseña: 12345
echo.
echo ========================================
pause
