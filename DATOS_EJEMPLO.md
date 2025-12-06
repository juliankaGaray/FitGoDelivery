# 📊 Datos de Ejemplo - FitGoDelivery

## 🎯 **Resumen de Datos Incluidos**

La base de datos `db_node.sql` incluye datos completos de ejemplo para probar todas las funcionalidades de FitGoDelivery.

---

## 👤 **USUARIOS (3 registros)**

| ID | Nombre | Apellido | Email | Teléfono | Rol |
|----|--------|----------|-------|----------|-----|
| 1 | Admin | Sistema | admin@FitGoDelivery.com | 3103103101 | admin |
| 2 | María | González | maria.gonzalez@FitGoDelivery.com | 3001234567 | user |
| 3 | Carlos | Rodríguez | carlos.rodriguez@FitGoDelivery.com | 3007654321 | user |

**🔑 Contraseña para todos**: `12345`

---

## 👥 **CLIENTES (5 registros)**

| ID | Nombre | Apellido | Email | Teléfono | Dirección |
|----|--------|----------|-------|----------|-----------|
| 1 | Juan | Pérez | juan.perez@email.com | 3001234567 | Calle 123 #45-67, Bogotá |
| 2 | María | González | maria.gonzalez@email.com | 3007654321 | Carrera 45 #78-90, Medellín |
| 3 | Carlos | Rodríguez | carlos.rodriguez@email.com | 3009876543 | Avenida 80 #12-34, Cali |
| 4 | Ana | Martínez | ana.martinez@email.com | 3005555555 | Calle 50 #25-30, Barranquilla |
| 5 | Luis | Fernández | luis.fernandez@email.com | 3004444444 | Carrera 7 #32-15, Bucaramanga |

---

## 📦 **CATEGORÍAS (5 registros)**

| ID | Nombre | Descripción |
|----|--------|-------------|
| 1 | Deportes | Artículos deportivos y fitness |
| 2 | Electrónicos | Productos electrónicos y tecnológicos |
| 3 | Hogar | Artículos para el hogar |
| 4 | Ropa | Vestimenta y accesorios |
| 5 | Libros | Libros y material educativo |

---

## 🛍️ **PRODUCTOS (13 registros)**

### 🏃 **Deportes (Categoría 1)**
| ID | Nombre | Descripción | Precio | Stock |
|----|--------|-------------|--------|-------|
| 1 | Balón de Fútbol | Balón oficial de fútbol, material sintético | $45,000 | 25 |
| 2 | Raqueta de Tenis | Raqueta profesional de tenis, peso ligero | $180,000 | 12 |
| 3 | Zapatos Deportivos | Zapatos para correr, talla 40-44 | $120,000 | 30 |

### 📱 **Electrónicos (Categoría 2)**
| ID | Nombre | Descripción | Precio | Stock |
|----|--------|-------------|--------|-------|
| 4 | Smartphone Samsung | Teléfono inteligente, 128GB, 6.1 pulgadas | $800,000 | 8 |
| 5 | Laptop HP | Laptop 15 pulgadas, 8GB RAM, 256GB SSD | $1,200,000 | 5 |
| 6 | Auriculares Bluetooth | Auriculares inalámbricos, cancelación de ruido | $150,000 | 20 |

### 🏠 **Hogar (Categoría 3)**
| ID | Nombre | Descripción | Precio | Stock |
|----|--------|-------------|--------|-------|
| 7 | Sofá 3 Puestos | Sofá cómodo, tela gris, 3 puestos | $650,000 | 3 |
| 8 | Mesa de Centro | Mesa de centro de madera, estilo moderno | $180,000 | 7 |
| 9 | Lámpara de Mesa | Lámpara LED, luz cálida, altura ajustable | $85,000 | 15 |

### 👕 **Ropa (Categoría 4)**
| ID | Nombre | Descripción | Precio | Stock |
|----|--------|-------------|--------|-------|
| 10 | Camiseta Básica | Camiseta 100% algodón, varios colores | $25,000 | 50 |
| 11 | Jeans Clásicos | Pantalón jean, corte clásico, tallas 28-38 | $95,000 | 35 |

### 📚 **Libros (Categoría 5)**
| ID | Nombre | Descripción | Precio | Stock |
|----|--------|-------------|--------|-------|
| 12 | Programación en JavaScript | Libro de programación, nivel intermedio | $45,000 | 20 |
| 13 | Historia de Colombia | Libro de historia nacional, edición actualizada | $35,000 | 15 |

---

## 📈 **MOVIMIENTOS DE INVENTARIO (26 registros)**

### 📥 **Entradas (13 registros)**
- Compra inicial de todos los productos
- Stock inicial de cada categoría
- Registros de recepción de mercancía

### 📤 **Salidas (13 registros)**
- Ventas realizadas a clientes
- Salidas por diferentes motivos
- Historial de movimientos de productos

---

## 🎯 **Casos de Prueba Sugeridos**

### ✅ **Login y Autenticación:**
1. Login con `admin@FitGoDelivery.com` / `12345`
2. Login con `maria.gonzalez@FitGoDelivery.com` / `12345`
3. Crear nuevo usuario desde registro

### ✅ **Gestión de Clientes:**
1. Ver lista de 5 clientes existentes
2. Crear nuevo cliente
3. Editar cliente existente (ej: Juan Pérez)
4. Eliminar cliente (ej: Luis Fernández)

### ✅ **Gestión de Inventario:**
1. Ver 5 categorías existentes
2. Crear nueva categoría
3. Editar categoría existente
4. Ver 13 productos por categoría
5. Crear nuevo producto
6. Editar producto existente
7. Ver movimientos de inventario

### ✅ **Funcionalidades Avanzadas:**
1. Buscar clientes por nombre
2. Filtrar productos por categoría
3. Ver historial de movimientos
4. Actualizar stock de productos

---

## 🚀 **Beneficios de estos Datos**

- **✅ Pruebas Inmediatas**: No necesitas crear datos manualmente
- **✅ Casos Reales**: Datos representativos de un negocio real
- **✅ Relaciones Completas**: Productos vinculados a categorías
- **✅ Historial Completo**: Movimientos de inventario realistas
- **✅ Múltiples Usuarios**: Diferentes roles y permisos
- **✅ Variedad de Productos**: Diferentes categorías y precios

---

**🎉 ¡Con estos datos puedes probar inmediatamente todas las funcionalidades de FitGoDelivery!**
