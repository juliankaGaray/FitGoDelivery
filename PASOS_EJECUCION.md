# 🚀 Pasos para Ejecutar FitGoDelivery - Guía Completa

## ⚠️ **IMPORTANTE: Sigue estos pasos en orden**

### 📋 **Paso 1: Configurar Base de Datos (OBLIGATORIO)**

#### 1.1 Abrir XAMPP
- Buscar "XAMPP Control Panel" en Windows
- Hacer clic para abrir

#### 1.2 Iniciar Servicios
- ✅ Hacer clic en "Start" junto a **Apache**
- ✅ Hacer clic en "Start" junto a **MySQL**
- Ambos deben quedar en color verde

#### 1.3 Abrir phpMyAdmin
- Abrir navegador web
- Ir a: `http://localhost/phpmyadmin/`

#### 1.4 Importar Base de Datos
- En phpMyAdmin, hacer clic en **"Importar"**
- Hacer clic en **"Seleccionar archivo"**
- Navegar a: `frontend_mob/database/db_node.sql`
- Hacer clic en **"Importar"**

#### 1.5 Verificar
- Debe aparecer la base de datos `db_node` en el panel izquierdo
- Debe tener las tablas: users, clients, categories, products, inventory_movements

---

### 🖥️ **Paso 2: Ejecutar Backend (Terminal 1)**

#### 2.1 Abrir Terminal/CMD
- Abrir una nueva terminal o CMD
- Navegar al proyecto: `cd C:\android\MyApp\frontend_mob`

#### 2.2 Instalar Dependencias del Backend
```bash
cd backend
npm install
```

#### 2.3 Iniciar Backend
```bash
npm start
```

#### 2.4 Verificar Backend
- Debe mostrar: `🚀 Servidor FitGoDelivery ejecutándose en puerto 3000`
- Probar en navegador: `http://localhost:3000/api/test`
- Debe mostrar: `{"success":true,"message":"API FitGoDelivery funcionando correctamente"}`

---

### 📱 **Paso 3: Ejecutar Frontend (Terminal 2)**

#### 3.1 Abrir Nueva Terminal
- Abrir otra terminal/CMD
- Navegar al proyecto: `cd C:\android\MyApp\frontend_mob`

#### 3.2 Instalar Dependencias del Frontend
```bash
npm install
```

#### 3.3 Iniciar Aplicación Móvil
```bash
npm run android
```

#### 3.4 Verificar Frontend
- Debe abrir el emulador de Android
- Debe mostrar la pantalla de login de FitGoDelivery

---

## 🎯 **Datos de Prueba**

### 👤 **Usuarios Disponibles:**
- **Admin**: `admin@FitGoDelivery.com` / `12345`
- **María**: `maria.gonzalez@FitGoDelivery.com` / `12345`
- **Carlos**: `carlos.rodriguez@FitGoDelivery.com` / `12345`

### 📊 **Datos de Ejemplo Incluidos:**

#### **👥 Clientes (5 registros):**
- Juan Pérez, María González, Carlos Rodríguez, Ana Martínez, Luis Fernández

#### **📦 Categorías (5 registros):**
- Deportes, Electrónicos, Hogar, Ropa, Libros

#### **🛍️ Productos (13 registros):**
- **Deportes**: Balón de Fútbol, Raqueta de Tenis, Zapatos Deportivos
- **Electrónicos**: Smartphone Samsung, Laptop HP, Auriculares Bluetooth
- **Hogar**: Sofá 3 Puestos, Mesa de Centro, Lámpara de Mesa
- **Ropa**: Camiseta Básica, Jeans Clásicos
- **Libros**: Programación en JavaScript, Historia de Colombia

#### **📈 Movimientos de Inventario:**
- Entradas y salidas de productos con historial completo

### 🔄 **O crear nuevo usuario:**
- Usar el botón "Regístrate" en la pantalla de login

---

## 🔍 **Verificar que Todo Funciona**

### ✅ Backend Funcionando:
- Terminal muestra: `Servidor FitGoDelivery ejecutándose en puerto 3000`
- Navegador en `http://localhost:3000/api/test` muestra respuesta JSON

### ✅ Base de Datos Funcionando:
- phpMyAdmin muestra base de datos `db_node`
- Tablas creadas correctamente

### ✅ Frontend Funcionando:
- Emulador Android abierto
- Pantalla de login de FitGoDelivery visible
- Puedes hacer login con admin@FitGoDelivery.com / 12345

### ✅ Funcionalidades:
- **Login/Registro**: Funciona
- **Dashboard**: 4 botones visibles
- **Clientes**: CRUD completo
- **Inventario**: CRUD de categorías
- **Perfil**: Información del usuario

---

## 🐛 **Solución de Problemas**

### Error: "Cannot connect to database"
- ✅ Verificar que XAMPP esté ejecutándose
- ✅ Verificar que MySQL esté iniciado
- ✅ Verificar que la BD `db_node` exista

### Error: "Network Error" en la app
- ✅ Verificar que el backend esté ejecutándose
- ✅ Verificar que esté en puerto 3000
- ✅ Probar `http://localhost:3000/api/test`

### Error: "Module not found"
- ✅ Ejecutar `npm install` en ambas carpetas
- ✅ Verificar que estés en el directorio correcto

### Error: "Port already in use"
- ✅ Cerrar otros procesos que usen puerto 3000
- ✅ Reiniciar terminal

---

## 🎉 **¡Listo para Usar!**

Una vez que todos los pasos estén completados:

1. **Backend ejecutándose** en puerto 3000
2. **Base de datos configurada** con todas las tablas
3. **Frontend ejecutándose** en emulador Android
4. **Login exitoso** con admin@FitGoDelivery.com / 12345

**¡La aplicación FitGoDelivery estará completamente funcional!**

---

### 📞 **Si necesitas ayuda:**
- Revisar los logs en las terminales
- Verificar que todos los servicios estén ejecutándose
- Consultar los archivos de documentación creados
