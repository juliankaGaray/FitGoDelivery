# 📱 Cómo Abrir FitGoDelivery en Android Studio

## 🎯 **Problema Identificado:**
El error `npm error path C:\android\MyApp\package.json` indica que estás ejecutando comandos desde el directorio incorrecto.

## ✅ **Solución Paso a Paso:**

### **1. Verificar Directorio Correcto**
```bash
# Debes estar en:
C:\android\MyApp\frontend_mob

# NO en:
C:\android\MyApp
```

### **2. Abrir Android Studio Correctamente**

#### **Opción A: Desde Android Studio**
1. **Abrir Android Studio**
2. **File → Open**
3. **Navegar a**: `C:\android\MyApp\frontend_mob`
4. **Seleccionar la carpeta** `frontend_mob`
5. **Hacer clic en "OK"**

#### **Opción B: Desde Terminal**
```bash
# Navegar al directorio correcto
cd C:\android\MyApp\frontend_mob

# Verificar que estés en el lugar correcto
ls
# Debe mostrar: assets, backend, database, src, package.json, etc.

# Ejecutar la aplicación
npm start
```

### **3. Verificar que el Proyecto se Abra Correctamente**

#### **En Android Studio deberías ver:**
- ✅ **Estructura del proyecto** en el panel izquierdo
- ✅ **Archivos**: `App.tsx`, `package.json`, `app.json`
- ✅ **Carpetas**: `src`, `assets`, `backend`, `database`
- ✅ **Configuración de Expo** detectada

#### **Si NO ves la estructura:**
1. **Cerrar Android Studio**
2. **Eliminar caché**: File → Invalidate Caches and Restart
3. **Reabrir** el proyecto desde `C:\android\MyApp\frontend_mob`

---

## 🚀 **Ejecutar la Aplicación**

### **Método 1: Desde Terminal (Recomendado)**
```bash
# Terminal 1 - Backend
cd C:\android\MyApp\frontend_mob\backend
npm start

# Terminal 2 - Frontend
cd C:\android\MyApp\frontend_mob
npm start
```

### **Método 2: Desde Android Studio**
1. **Abrir Terminal** en Android Studio (View → Tool Windows → Terminal)
2. **Ejecutar**: `npm start`
3. **Esperar** a que se abra Expo DevTools
4. **Hacer clic** en "Run on Android device/emulator"

### **Método 3: Usar los Scripts .bat**
```bash
# Doble clic en:
start-backend.bat    # Para iniciar backend
start-frontend.bat   # Para iniciar frontend
```

---

## 🔍 **Verificar que Todo Funciona**

### **1. Backend Funcionando:**
- Terminal muestra: `🚀 Servidor FitGoDelivery ejecutándose en puerto 3000`
- Navegador: `http://localhost:3000/api/test` → Respuesta JSON

### **2. Frontend Funcionando:**
- Expo DevTools se abre en el navegador
- Emulador Android se inicia
- Aplicación FitGoDelivery se carga

### **3. Base de Datos Funcionando:**
- XAMPP ejecutándose
- MySQL iniciado
- phpMyAdmin accesible en `http://localhost/phpmyadmin/`

---

## 🐛 **Solución de Problemas**

### **Error: "No se encuentra package.json"**
```bash
# Verificar directorio actual
pwd
# Debe mostrar: C:\android\MyApp\frontend_mob

# Si no, navegar correctamente
cd C:\android\MyApp\frontend_mob
```

### **Error: "Expo no encontrado"**
```bash
# Instalar Expo CLI globalmente
npm install -g @expo/cli

# O usar npx
npx expo start
```

### **Error: "Android Studio no detecta el proyecto"**
1. **Cerrar Android Studio**
2. **Eliminar carpeta** `.idea` (si existe)
3. **Reabrir** desde `C:\android\MyApp\frontend_mob`

### **Error: "Emulador no se abre"**
1. **Verificar** que Android Studio esté instalado
2. **Configurar** AVD Manager
3. **Crear** un emulador virtual
4. **Iniciar** el emulador antes de ejecutar la app

---

## 📱 **Estructura del Proyecto en Android Studio**

```
frontend_mob/
├── 📁 src/
│   ├── 📁 data/
│   ├── 📁 domain/
│   └── 📁 presentation/
├── 📁 assets/
├── 📁 backend/
├── 📁 database/
├── 📄 App.tsx
├── 📄 package.json
├── 📄 app.json
└── 📄 tsconfig.json
```

---

## 🎯 **Datos de Prueba**

### **Login:**
- **Email**: `admin@FitGoDelivery.com`
- **Contraseña**: `12345`

### **Datos Disponibles:**
- **5 Clientes** de ejemplo
- **5 Categorías** de productos
- **13 Productos** con precios y stock
- **26 Movimientos** de inventario

---

## ✅ **Checklist Final**

- [ ] Estar en directorio `C:\android\MyApp\frontend_mob`
- [ ] Android Studio abierto con el proyecto correcto
- [ ] XAMPP ejecutándose (MySQL iniciado)
- [ ] Backend ejecutándose en puerto 3000
- [ ] Frontend ejecutándose con Expo
- [ ] Emulador Android abierto
- [ ] Aplicación FitGoDelivery cargada
- [ ] Login exitoso con admin@FitGoDelivery.com

**¡Con estos pasos deberías poder ver y ejecutar FitGoDelivery correctamente en Android Studio!** 🚀
