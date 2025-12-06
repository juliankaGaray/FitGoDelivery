# 📱 Guía Visual: Cómo Abrir FitGoDelivery en Android Studio

## 🎯 **Problema Identificado:**
Tienes abierto el proyecto **INCORRECTO** en Android Studio.

### ❌ **Lo que tienes abierto ahora:**
- **Proyecto**: MyApp (nativo Android - Kotlin)
- **Ubicación**: `C:\android\MyApp`
- **Tipo**: Proyecto nativo de Android

### ✅ **Lo que necesitas abrir:**
- **Proyecto**: frontend_mob (React Native - FitGoDelivery)
- **Ubicación**: `C:\android\MyApp\frontend_mob`
- **Tipo**: Proyecto React Native con Expo

---

## 🔄 **Pasos para Corregir:**

### **Paso 1: Cerrar Proyecto Actual**
1. En Android Studio: **File → Close Project**
2. O cerrar Android Studio completamente

### **Paso 2: Abrir Proyecto Correcto**
1. **Abrir Android Studio**
2. **File → Open** (o "Open an existing project")
3. **Navegar a**: `C:\android\MyApp\frontend_mob`
4. **Seleccionar la carpeta** `frontend_mob`
5. **Hacer clic en "OK"**

### **Paso 3: Verificar que se Abra Correctamente**

#### **✅ Lo que DEBES ver en Android Studio:**
```
frontend_mob (nombre del proyecto)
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

#### **❌ Lo que NO debes ver:**
```
MyApp (nombre del proyecto)
├── 📁 app/
│   ├── 📁 manifests/
│   ├── 📁 kotlin+java/
│   └── 📁 res/
└── 📁 Gradle Scripts/
```

---

## 🚀 **Alternativa: Usar Expo DevTools (Más Fácil)**

Si Android Studio te da problemas, puedes usar Expo directamente:

### **1. Abrir Terminal en Android Studio:**
- **View → Tool Windows → Terminal**

### **2. Ejecutar Comandos:**
```bash
# Verificar que estés en el directorio correcto
pwd
# Debe mostrar: C:\android\MyApp\frontend_mob

# Ejecutar la aplicación
npm start
```

### **3. Se Abrirá Expo DevTools:**
- Se abrirá automáticamente en tu navegador
- Verás opciones para ejecutar en Android/iOS
- Hacer clic en "Run on Android device/emulator"

---

## 📱 **Ejecutar en Emulador Android:**

### **Opción 1: Desde Expo DevTools**
1. **Ejecutar**: `npm start`
2. **Esperar** a que se abra Expo DevTools
3. **Hacer clic** en "Run on Android device/emulator"
4. **Seleccionar** tu emulador Android

### **Opción 2: Desde Terminal**
```bash
# Ejecutar directamente en Android
npm run android
```

### **Opción 3: Usar Scripts .bat**
- **Doble clic** en `start-frontend.bat`

---

## 🔍 **Verificar que Todo Funciona:**

### **1. Backend (Terminal separado):**
```bash
cd C:\android\MyApp\frontend_mob\backend
npm start
```
**Debe mostrar**: `🚀 Servidor FitGoDelivery ejecutándose en puerto 3000`

### **2. Frontend:**
```bash
cd C:\android\MyApp\frontend_mob
npm start
```
**Debe mostrar**: Expo DevTools abierto en navegador

### **3. Emulador Android:**
- Debe abrirse automáticamente
- Debe mostrar la aplicación FitGoDelivery
- Pantalla de login visible

---

## 🎯 **Datos de Prueba:**
- **Email**: `admin@FitGoDelivery.com`
- **Contraseña**: `12345`

---

## 🐛 **Si Sigue Sin Funcionar:**

### **Problema: "No se encuentra package.json"**
```bash
# Verificar directorio
pwd
# Debe mostrar: C:\android\MyApp\frontend_mob

# Si no, navegar correctamente
cd C:\android\MyApp\frontend_mob
```

### **Problema: "Expo no encontrado"**
```bash
# Instalar Expo CLI
npm install -g @expo/cli

# O usar npx
npx expo start
```

### **Problema: "Emulador no se abre"**
1. **Verificar** que Android Studio esté instalado
2. **Configurar** AVD Manager
3. **Crear** un emulador virtual
4. **Iniciar** el emulador antes de ejecutar la app

---

## ✅ **Checklist Final:**

- [ ] Cerrar proyecto MyApp en Android Studio
- [ ] Abrir proyecto frontend_mob en Android Studio
- [ ] Ver estructura correcta del proyecto
- [ ] XAMPP ejecutándose (MySQL iniciado)
- [ ] Backend ejecutándose en puerto 3000
- [ ] Frontend ejecutándose con Expo
- [ ] Emulador Android abierto
- [ ] Aplicación FitGoDelivery cargada
- [ ] Login exitoso con admin@FitGoDelivery.com

---

**🎉 ¡Con estos pasos deberías poder ver y ejecutar FitGoDelivery correctamente!**

**La clave es abrir la carpeta `frontend_mob`, NO la carpeta `MyApp`.**
