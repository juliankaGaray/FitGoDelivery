# 🗄️ Configuración de Base de Datos - FitGoDelivery

## 📋 Pasos para Configurar la Base de Datos

### 1. **Abrir XAMPP**
- Buscar "XAMPP Control Panel" en el menú de Windows
- Hacer clic para abrir

### 2. **Iniciar Servicios**
- ✅ Hacer clic en "Start" junto a **Apache**
- ✅ Hacer clic en "Start" junto a **MySQL**
- Ambos deben quedar en color verde

### 3. **Abrir phpMyAdmin**
- Abrir navegador web
- Ir a: `http://localhost/phpmyadmin/`
- Debería abrirse la interfaz de phpMyAdmin

### 4. **Importar Base de Datos**
- En phpMyAdmin, hacer clic en **"Importar"** (pestaña superior)
- Hacer clic en **"Seleccionar archivo"**
- Navegar a la carpeta del proyecto: `frontend_mob/database/`
- Seleccionar el archivo: `db_node.sql`
- Hacer clic en **"Importar"** (botón azul al final)

### 5. **Verificar Importación**
- En el panel izquierdo debería aparecer la base de datos `db_node`
- Hacer clic en `db_node` para ver las tablas:
  - ✅ `users`
  - ✅ `clients`
  - ✅ `categories`
  - ✅ `products`
  - ✅ `inventory_movements`

## 🔍 **Verificar que Funciona**

### Probar la Conexión:
1. En phpMyAdmin, hacer clic en la tabla `users`
2. Debería mostrar un usuario admin:
   - Email: `admin@fitgo.com`
   - Contraseña: `12345` (encriptada)

## ⚠️ **Si hay Problemas:**

### Error: "No se puede conectar a MySQL"
- Verificar que MySQL esté iniciado en XAMPP
- Verificar que el puerto 3306 esté libre

### Error: "Archivo no encontrado"
- Verificar que el archivo `db_node.sql` esté en `frontend_mob/database/`
- Verificar que el archivo no esté vacío

### Error: "Acceso denegado"
- Verificar que XAMPP esté ejecutándose como administrador
- Reiniciar XAMPP si es necesario

---

**Una vez configurada la BD, continuar con el siguiente paso: Ejecutar Backend**
