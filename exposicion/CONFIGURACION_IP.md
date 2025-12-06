# 🌐 CONFIGURACIÓN DE IP PARA FitGoDelivery
## Guía para Cambiar la IP de Red

---

## 🎯 PROBLEMA IDENTIFICADO

Cuando cambies de red WiFi, tu computadora obtendrá una nueva dirección IP, y la aplicación **FitGoDelivery** tiene la IP `192.168.1.84` hardcodeada en múltiples lugares del código.

### **¿Por qué pasa esto?**
- La aplicación móvil necesita conectarse al backend que está en tu computadora
- El backend está configurado para escuchar en `192.168.1.84:3000`
- Si cambias de red, tu IP cambiará y la app no podrá conectarse

---

## 🔍 UBICACIONES A CAMBIAR

### **📱 Frontend (App.tsx)**
**Total: 20 ubicaciones** que necesitan cambio

```javascript
// Líneas que contienen: http://192.168.1.84:3000/api/
122:   const response = await fetch('http://192.168.1.84:3000/api/users/login', {
182:   const response = await fetch('http://192.168.1.84:3000/api/users/create', {
262:   const response = await fetch(`http://192.168.1.84:3000/api/clients/search?${searchParams.toString()}`);
288:   const response = await fetch('http://192.168.1.84:3000/api/clients/stats');
300:   const response = await fetch('http://192.168.1.84:3000/api/inventory/stats');
313:   const response = await fetch('http://192.168.1.84:3000/api/products');
333:   const response = await fetch('http://192.168.1.84:3000/api/categories');
385:   const response = await fetch('http://192.168.1.84:3000/api/products', {
460:   const response = await fetch(`http://192.168.1.84:3000/api/products/${productId}`, {
514:   const response = await fetch(`http://192.168.1.84:3000/api/products/${editingProduct.id}`, {
592:   const response = await fetch('http://192.168.1.84:3000/api/inventory/movements', {
703:   const response = await fetch('http://192.168.1.84:3000/api/users/change-password', {
766:   const response = await fetch('http://192.168.1.84:3000/api/users/update-profile', {
819:   const response = await fetch('http://192.168.1.84:3000/api/categories', {
886:   const response = await fetch(`http://192.168.1.84:3000/api/categories/${categoryId}`, {
919:   const response = await fetch(`http://192.168.1.84:3000/api/categories/${editingCategory.id}`, {
965:   const response = await fetch('http://192.168.1.84:3000/api/clients');
998:   const response = await fetch(`http://192.168.1.84:3000/api/clients/${client.id}`, {
1029: const response = await fetch(`http://192.168.1.84:3000/api/clients/${editingClient.id}`, {
1093: const response = await fetch('http://192.168.1.84:3000/api/clients/create', {
```

### **🖥️ Backend (index.js)**
**Total: 1 ubicación** que necesita cambio

```javascript
// Línea 1060
console.log(`📱 API disponible en: http://192.168.1.84:${PORT}/api`);
```

---

## 🚀 SOLUCIÓN PASO A PASO

### **Paso 1: Obtener tu Nueva IP**

#### **En Windows:**
```cmd
ipconfig
```
Busca la línea que dice:
```
Adaptador de LAN inalámbrica Wi-Fi:
   Dirección IPv4. . . . . . . . . . . : 192.168.X.XXX
```

#### **Ejemplo de Nueva IP:**
Si tu nueva IP es `192.168.0.100`, esa será la que uses.

### **Paso 2: Cambiar IP en App.tsx**

#### **Método Rápido (Reemplazar Todo):**
1. Abre `frontend_mob/App.tsx`
2. Presiona `Ctrl + H` (Buscar y Reemplazar)
3. En "Buscar": `192.168.1.84`
4. En "Reemplazar": `TU_NUEVA_IP` (ejemplo: `192.168.0.100`)
5. Presiona "Reemplazar Todo"
6. **Resultado**: Se cambiarán las 20 ubicaciones automáticamente

#### **Método Manual (Línea por Línea):**
Si prefieres hacerlo manualmente, cambia cada línea que contenga:
```javascript
// Cambiar de:
'http://192.168.1.84:3000/api/...'

// A:
'http://TU_NUEVA_IP:3000/api/...'
```

### **Paso 3: Cambiar IP en Backend**

1. Abre `frontend_mob/backend/index.js`
2. Ve a la línea 1060
3. Cambia:
```javascript
// Cambiar de:
console.log(`📱 API disponible en: http://192.168.1.84:${PORT}/api`);

// A:
console.log(`📱 API disponible en: http://TU_NUEVA_IP:${PORT}/api`);
```

### **Paso 4: Reiniciar la Aplicación**

```bash
# Usar el script de reinicio
.\scripts\iniciar-FitGoDelivery.bat
```

---

## 🔧 SCRIPT AUTOMATIZADO

### **Crear Script de Cambio de IP**

Crea un archivo `cambiar-ip.bat` en la carpeta `scripts/`:

```batch
@echo off
chcp 65001 > nul

echo ===============================
echo CAMBIAR IP DE FitGoDelivery
echo ===============================
echo.

set /p "NUEVA_IP=Ingresa tu nueva IP (ejemplo: 192.168.0.100): "

echo.
echo Cambiando IP en App.tsx...
powershell -Command "(Get-Content 'App.tsx') -replace '192.168.1.84', '%NUEVA_IP%' | Set-Content 'App.tsx'"

echo Cambiando IP en backend/index.js...
powershell -Command "(Get-Content 'backend/index.js') -replace '192.168.1.84', '%NUEVA_IP%' | Set-Content 'backend/index.js'"

echo.
echo ✅ IP cambiada exitosamente a: %NUEVA_IP%
echo.
echo Ahora puedes reiniciar la aplicación con:
echo .\scripts\iniciar-FitGoDelivery.bat
echo.
pause
```

### **Usar el Script:**
1. Ejecuta `.\scripts\cambiar-ip.bat`
2. Ingresa tu nueva IP cuando te la pida
3. El script cambiará automáticamente todas las ubicaciones
4. Reinicia la aplicación

---

## 🎯 EJEMPLO PRÁCTICO

### **Escenario:**
- **IP Actual**: `192.168.1.84`
- **Nueva IP**: `192.168.0.100`

### **Cambios Necesarios:**

#### **En App.tsx (20 cambios):**
```javascript
// ANTES:
const response = await fetch('http://192.168.1.84:3000/api/users/login', {

// DESPUÉS:
const response = await fetch('http://192.168.0.100:3000/api/users/login', {
```

#### **En backend/index.js (1 cambio):**
```javascript
// ANTES:
console.log(`📱 API disponible en: http://192.168.1.84:${PORT}/api`);

// DESPUÉS:
console.log(`📱 API disponible en: http://192.168.0.100:${PORT}/api`);
```

---

## ⚡ SOLUCIÓN RÁPIDA PARA MAÑANA

### **Método Express (5 minutos):**

1. **Obtener IP:**
   ```cmd
   ipconfig
   ```

2. **Cambiar en App.tsx:**
   - Abrir `App.tsx`
   - `Ctrl + H`
   - Buscar: `192.168.1.84`
   - Reemplazar: `TU_NUEVA_IP`
   - "Reemplazar Todo"

3. **Cambiar en Backend:**
   - Abrir `backend/index.js`
   - Línea 1060: cambiar `192.168.1.84` por `TU_NUEVA_IP`

4. **Reiniciar:**
   ```bash
   .\scripts\iniciar-FitGoDelivery.bat
   ```

---

## 🔍 VERIFICACIÓN

### **Verificar que Funciona:**
1. **Backend**: Debe mostrar en consola:
   ```
   📱 API disponible en: http://TU_NUEVA_IP:3000/api
   ```

2. **Frontend**: Debe conectarse sin errores

3. **Login**: Debe funcionar normalmente

### **Si No Funciona:**
- Verificar que la nueva IP sea correcta
- Verificar que el backend esté ejecutándose
- Verificar que no haya firewall bloqueando el puerto 3000

---

## 📱 CONFIGURACIÓN EN EL DISPOSITIVO MÓVIL

### **Para Dispositivos Físicos:**
- Asegúrate de que el dispositivo esté en la **misma red WiFi**
- La IP debe ser accesible desde el dispositivo móvil

### **Para Emuladores:**
- Los emuladores Android pueden usar `10.0.2.2` en lugar de la IP local
- Para emuladores, también puedes usar `localhost` o `127.0.0.1`

---

## 🚨 NOTAS IMPORTANTES

### **Seguridad:**
- Solo usa IPs de red local (192.168.x.x, 10.x.x.x, 172.16-31.x.x)
- No expongas el puerto 3000 a internet

### **Desarrollo:**
- Este cambio es solo para desarrollo
- En producción, usarías un dominio real

### **Backup:**
- Guarda una copia del código antes de hacer cambios
- Puedes usar Git para versionar los cambios

---

## 🎯 RESUMEN

### **Para Mañana:**
1. **Obtener nueva IP**: `ipconfig`
2. **Cambiar en App.tsx**: 20 ubicaciones (Ctrl+H)
3. **Cambiar en backend**: 1 ubicación (línea 1060)
4. **Reiniciar aplicación**: `.\scripts\iniciar-FitGoDelivery.bat`

### **Tiempo Estimado:**
- **Método manual**: 10 minutos
- **Método con script**: 5 minutos
- **Método express**: 3 minutos

---

**¡Con esta guía podrás cambiar la IP rápidamente y tener FitGoDelivery funcionando en cualquier red!** 🌐✨
