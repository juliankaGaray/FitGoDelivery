@echo off
echo ===============================
echo VERIFICANDO ESTADO DE MYSQL
echo ===============================
echo.

echo Verificando si MySQL está ejecutándose...
net start | findstr -i mysql

echo.
echo Verificando si XAMPP está ejecutándose...
tasklist | findstr -i mysql
tasklist | findstr -i xampp

echo.
echo Si no ves MySQL en la lista, necesitas iniciar XAMPP
echo 1. Abre XAMPP Control Panel
echo 2. Inicia MySQL
echo 3. Verifica que esté en puerto 3306

pause
