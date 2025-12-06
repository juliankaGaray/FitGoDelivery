# 🚀 Instrucciones de Ejecución - FitGoDelivery

## 📋 Prerrequisitos

### Software Requerido:
- ✅ **Node.js** (versión 16 o superior)
- ✅ **XAMPP** (Apache + MySQL)
- ✅ **Android Studio** (para emulador)
- ✅ **Visual Studio Code**

## 🔧 Configuración Inicial

### 1. Configurar Base de Datos
```bash
# 1. Abrir XAMPP Control Panel
# 2. Iniciar Apache y MySQL
# 3. Abrir http://localhost/phpmyadmin/
# 4. Importar el archivo: database/db_node.sql
```

### 2. Instalar Dependencias del Backend
```bash
cd backend
npm install
```

### 3. Instalar Dependencias del Frontend
```bash
cd frontend_mob
npm install
```

## 🎯 Ejecutar la Aplicación

### Paso 1: Iniciar el Backend
```bash
# En una terminal
cd backend
npm start
```
**✅ Debería mostrar:**
```
🚀 Servidor FitGoDelivery ejecutándose en puerto 3000
📱 API disponible en: http://localhost:3000/api
🔗 Ruta de prueba: http://localhost:3000/api/test
```

### Paso 2: Iniciar el Frontend
```bash
# En otra terminal
cd frontend_mob
npm run android
```

## 🔍 Verificar Funcionamiento

### 1. Probar API Backend
- Abrir navegador: http://localhost:3000/api/test
- Debería mostrar: `{"success":true,"message":"API FitGoDelivery funcionando correctamente"}`

### 2. Probar Aplicación Móvil
- **Pantalla de Login**: Debe mostrar "FitGoDelivery" y formulario de login
- **Registro**: Formulario completo con validaciones
- **Dashboard**: 4 botones principales (Clientes, Inventario, Perfil, Salir)
- **Clientes**: CRUD completo con formularios modales
- **Inventario**: Gestión de categorías con formularios

## 🎨 Funcionalidades Implementadas

### ✅ **Sistema de Autenticación**
- Login con email y contraseña
- Registro de nuevos usuarios
- Validaciones de campos
- Mensajes de error/éxito

### ✅ **Gestión de Clientes**
- **Crear**: Formulario modal con validaciones
- **Leer**: Lista de clientes desde BD
- **Actualizar**: Edición en modal
- **Eliminar**: Confirmación antes de eliminar
- **Validaciones**: Nombre, apellido, email, teléfono

### ✅ **Gestión de Categorías**
- **Crear**: Formulario inline con validaciones
- **Leer**: Lista de categorías desde BD
- **Actualizar**: Modal de edición
- **Eliminar**: Confirmación y validación de productos asociados
- **Validaciones**: Nombre requerido, descripción opcional

### ✅ **Características Técnicas**
- **API REST**: Node.js + Express + MySQL
- **Autenticación**: JWT tokens
- **Validaciones**: Frontend y backend
- **Mensajes**: ToastAndroid para feedback
- **Loading States**: Indicadores de carga
- **Error Handling**: Manejo de errores completo

## 🐛 Solución de Problemas

### Error: "Cannot connect to database"
```bash
# Verificar que XAMPP esté ejecutándose
# Verificar que MySQL esté en puerto 3306
# Verificar que la BD 'db_node' exista
```

### Error: "Network Error" en la app
```bash
# Verificar que el backend esté ejecutándose en puerto 3000
# Verificar la IP en ApiDelivery.tsx (debe ser localhost)
# Verificar que no haya firewall bloqueando
```

### Error: "Module not found"
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port already in use"
```bash
# Encontrar proceso usando el puerto
netstat -ano | findstr :3000
# Terminar proceso
taskkill /PID [PID_NUMBER] /F
```

## 📱 Datos de Prueba

### Usuario Administrador
- **Email**: admin@FitGoDelivery.com
- **Contraseña**: 12345

### Categorías de Ejemplo
- Deportes
- Electrónicos  
- Hogar

## 🔄 Flujo de Uso

1. **Iniciar Backend** → `npm start` en carpeta backend
2. **Iniciar Frontend** → `npm run android` en carpeta frontend_mob
3. **Login** → Usar credenciales de admin o registrar nuevo usuario
4. **Dashboard** → Navegar a Clientes o Inventario
5. **CRUD** → Crear, editar, eliminar registros
6. **Validaciones** → Probar campos requeridos y formatos

## 📊 Estructura de la Base de Datos

```sql
-- Tablas principales
users (id, name, lastname, email, password, phone, role)
clients (id, name, lastname, email, phone, address)
categories (id, name, description)
products (id, name, description, category_id, price, stock)
inventory_movements (id, product_id, movement_type, quantity, reason)
```

## 🎯 Próximas Funcionalidades

- [ ] Gestión completa de productos
- [ ] Movimientos de inventario
- [ ] Reportes y estadísticas
- [ ] Búsqueda y filtros avanzados
- [ ] Exportación de datos

---

**¡La aplicación FitGoDelivery está lista para usar!** 🎉

Para soporte técnico, revisar los logs en las consolas de VS Code o contactar al instructor.
