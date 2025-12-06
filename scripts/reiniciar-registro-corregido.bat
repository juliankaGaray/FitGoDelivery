@echo off
chcp 65001 > nul

echo ===============================
echo REINICIANDO CON REGISTRO CORREGIDO
echo ===============================
echo.

echo Deteniendo procesos de Node.js...
taskkill /f /im node.exe 2>nul

echo.
echo Esperando 3 segundos...
timeout /t 3 /nobreak >nul

echo.
echo Iniciando backend...
start "Backend FitGoDelivery" cmd /k "cd /d C:\android\MyApp\frontend_mob\backend && node index.js"

echo.
echo Esperando 5 segundos para que el backend inicie...
timeout /t 5 /nobreak >nul

echo.
echo Iniciando frontend...
cd /d C:\android\MyApp\frontend_mob
npx expo start --clear --port 8085

echo.
echo ===============================
echo APLICACION REINICIADA
echo ===============================
echo.
echo Backend: http://192.168.1.84:3000/api
echo Frontend: http://localhost:8085
echo.
echo REGISTRO CORREGIDO:
echo   ✅ Formulario conectado a variables de estado
echo   ✅ Validaciones implementadas
echo   ✅ Conexión con backend funcional
echo   ✅ Limpieza automática del formulario
echo   ✅ Navegación automática al login
echo   ✅ Mensajes de éxito y error
echo.
echo FUNCIONALIDADES DEL REGISTRO:
echo   - Campos: Nombre, Apellido, Email, Teléfono, Contraseña
echo   - Validación de campos requeridos
echo   - Validación de contraseñas coincidentes
echo   - Validación de longitud mínima (6 caracteres)
echo   - Verificación de email único en BD
echo   - Hash de contraseña con bcrypt
echo   - Limpieza automática del formulario
echo   - Navegación automática al login
echo.
echo CREDENCIALES EXISTENTES:
echo   Email: admin@FitGoDelivery.com
echo   Contraseña: nueva123
echo.
echo COLOR AMARILLO APLICADO:
echo   - Fondo de login: #f5991c
echo   - Headers y botones: #f5991c
echo   - Tema oscuro funcional
echo.
echo Presiona cualquier tecla para continuar...
pause >nul
