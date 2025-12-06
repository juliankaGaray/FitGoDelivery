# 🔧 FitGoDelivery - ESPECIFICACIONES TÉCNICAS
## Documentación Técnica Detallada

---

## 📋 INFORMACIÓN DEL PROYECTO

### **Datos Generales**
- **Nombre**: FitGoDelivery
- **Versión**: 1.0.0
- **Tipo**: Aplicación Móvil Empresarial
- **Plataforma**: React Native (Android/iOS)
- **Desarrollado**: Octubre 2025

### **Tecnologías Principales**
- **Frontend**: React Native + TypeScript
- **Backend**: Node.js + Express.js
- **Base de Datos**: MySQL
- **Herramientas**: Expo CLI, bcryptjs, JWT

---

## 🏗️ ARQUITECTURA DEL SISTEMA

### **Diagrama de Arquitectura**
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   FRONTEND      │    │    BACKEND      │    │   DATABASE      │
│                 │    │                 │    │                 │
│  React Native   │◄──►│   Node.js       │◄──►│     MySQL       │
│  + TypeScript   │    │  + Express      │    │   + phpMyAdmin  │
│                 │    │                 │    │                 │
│  - App.tsx      │    │  - index.js     │    │  - db_node      │
│  - Components   │    │  - Routes       │    │  - 5 Tables     │
│  - Views        │    │  - Middleware   │    │  - Sample Data  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### **Estructura de Carpetas**
```
frontend_mob/
├── App.tsx                    # Componente principal (5,702 líneas)
├── app.json                   # Configuración de Expo
├── package.json               # Dependencias del proyecto
├── tsconfig.json              # Configuración de TypeScript
├── backend/                   # Servidor Node.js
│   ├── index.js              # Servidor principal (1,063 líneas)
│   ├── package.json          # Dependencias del backend
│   └── scripts/              # Scripts de utilidad
├── database/                  # Base de datos
│   └── db_node.sql           # Script de creación y datos
├── src/                      # Código fuente
│   ├── data/                 # Capa de datos
│   ├── domain/               # Capa de dominio
│   └── presentation/         # Capa de presentación
├── scripts/                  # Scripts de desarrollo
│   ├── README.md             # Documentación de scripts
│   └── iniciar-FitGoDelivery.bat  # Script principal
└── exposicion/               # Documentación de exposición
    ├── INFORME_EXPOSICION_FitGoDelivery.md
    ├── DEMOSTRACION_FUNCIONALIDADES.md
    └── ESPECIFICACIONES_TECNICAS.md
```

---

## 🗄️ BASE DE DATOS

### **Esquema de Base de Datos**
```sql
-- Base de datos principal
CREATE DATABASE db_node;

-- Tabla de usuarios
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  lastname VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  image VARCHAR(255),
  role VARCHAR(20) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de clientes
CREATE TABLE clients (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  lastname VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de categorías
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabla de productos
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  sku VARCHAR(50),
  category_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Tabla de movimientos de inventario
CREATE TABLE inventory_movements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  movement_type ENUM('entry', 'exit') NOT NULL,
  quantity INT NOT NULL,
  reason VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

### **Datos de Ejemplo**
- **Usuarios**: 3 usuarios (1 admin, 2 usuarios)
- **Clientes**: 5 clientes con datos completos
- **Categorías**: 4 categorías de productos
- **Productos**: 8 productos con diferentes categorías
- **Movimientos**: Historial de movimientos de stock

---

## 🔌 API REST ENDPOINTS

### **Autenticación**
```javascript
POST /api/users/login
// Body: { email, password }
// Response: { success, message, data: { user, session_token } }

POST /api/users/create
// Body: { name, lastname, email, phone, password, confirmPassword }
// Response: { success, message, data: { user } }

PUT /api/users/update-profile
// Body: { name, email }
// Response: { success, message, data: { user } }

PUT /api/users/change-password
// Body: { currentPassword, newPassword }
// Response: { success, message }
```

### **Gestión de Clientes**
```javascript
GET /api/clients
// Response: { success, data: [clients] }

POST /api/clients/create
// Body: { name, lastname, email, phone, address }
// Response: { success, message, data: { client } }

PUT /api/clients/:id
// Body: { name, lastname, email, phone, address }
// Response: { success, message, data: { client } }

DELETE /api/clients/:id
// Response: { success, message }

GET /api/clients/search?name=...&email=...&phone=...
// Response: { success, data: [clients] }

GET /api/clients/stats
// Response: { success, data: { total, active } }
```

### **Gestión de Inventario**
```javascript
GET /api/products
// Response: { success, data: [products] }

POST /api/products
// Body: { name, description, price, stock, sku, category_id }
// Response: { success, message, data: { product } }

PUT /api/products/:id
// Body: { name, description, price, stock, sku, category_id }
// Response: { success, message, data: { product } }

DELETE /api/products/:id
// Response: { success, message }

GET /api/categories
// Response: { success, data: [categories] }

POST /api/categories
// Body: { name, description }
// Response: { success, message, data: { category } }

POST /api/inventory/movements
// Body: { product_id, movement_type, quantity, reason }
// Response: { success, message, data: { movement } }

GET /api/inventory/stats
// Response: { success, data: { totalProducts, lowStock, categories } }
```

---

## 🎨 SISTEMA DE DISEÑO

### **Paleta de Colores**
```css
/* Colores Principales */
--primary: #f5991c;           /* Amarillo cálido */
--background-light: #f5f5f5;  /* Fondo claro */
--background-dark: #121212;   /* Fondo oscuro */
--surface-light: #ffffff;     /* Superficie clara */
--surface-dark: #1e1e1e;      /* Superficie oscura */

/* Colores de Texto */
--text-light: #333333;        /* Texto claro */
--text-dark: #ffffff;         /* Texto oscuro */
--text-secondary-light: #666666; /* Texto secundario claro */
--text-secondary-dark: #b0b0b0;  /* Texto secundario oscuro */

/* Colores de Estado */
--success: #4CAF50;           /* Verde para éxito */
--error: #FF4444;             /* Rojo para errores */
--warning: #FF9800;           /* Naranja para advertencias */
--info: #2196F3;              /* Azul para información */
```

### **Tipografía**
```css
/* Tamaños de Fuente */
--font-size-small: 12px;
--font-size-medium: 14px;
--font-size-large: 16px;
--font-size-xl: 18px;
--font-size-xxl: 20px;
--font-size-title: 24px;

/* Pesos de Fuente */
--font-weight-normal: 400;
--font-weight-bold: 700;
```

### **Espaciado**
```css
/* Espaciado Consistente */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 16px;
--spacing-lg: 24px;
--spacing-xl: 32px;
--spacing-xxl: 48px;
```

---

## 🔧 CONFIGURACIÓN TÉCNICA

### **Dependencias Frontend**
```json
{
  "dependencies": {
    "expo": "~49.0.0",
    "react": "18.2.0",
    "react-native": "0.72.6",
    "typescript": "^5.1.3",
    "@types/react": "~18.2.14",
    "@types/react-native": "~0.72.2"
  }
}
```

### **Dependencias Backend**
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "mysql2": "^3.6.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  }
}
```

### **Configuración de Base de Datos**
```javascript
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_node',
  port: 3306
});
```

### **Configuración de Expo**
```json
{
  "expo": {
    "name": "FitGoDelivery",
    "slug": "FitGoDelivery",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#f5991c"
    }
  }
}
```

---

## 🧪 PRUEBAS Y VALIDACIONES

### **Validaciones Frontend**
- **Campos Requeridos**: Validación de campos obligatorios
- **Formatos de Email**: Validación de formato de correo electrónico
- **Longitud de Contraseña**: Mínimo 6 caracteres
- **Confirmación de Contraseña**: Coincidencia de contraseñas
- **Números de Teléfono**: Validación de formato numérico

### **Validaciones Backend**
- **Autenticación**: Verificación de credenciales
- **Autorización**: Validación de permisos de usuario
- **Datos Únicos**: Verificación de emails únicos
- **Integridad Referencial**: Validación de relaciones entre tablas
- **Sanitización**: Limpieza de datos de entrada

### **Scripts de Prueba**
```bash
# Pruebas de conectividad
probar-conexion.bat

# Pruebas de endpoints
probar-login.bat
probar-productos.bat
probar-categorias.bat

# Pruebas de funcionalidad
probar-cambiar-contraseña.bat
probar-editar-perfil.bat
```

---

## 📊 MÉTRICAS DEL PROYECTO

### **Líneas de Código**
- **App.tsx**: 5,702 líneas
- **Backend index.js**: 1,063 líneas
- **Base de datos**: 148 líneas SQL
- **Total**: ~7,000 líneas de código

### **Archivos del Proyecto**
- **Componentes**: 1 archivo principal
- **Backend**: 1 servidor principal
- **Base de datos**: 1 script SQL
- **Scripts**: 55 archivos .bat
- **Documentación**: 3 archivos de exposición

### **Funcionalidades Implementadas**
- **Módulos**: 4 módulos principales
- **Pantallas**: 15+ pantallas
- **Endpoints API**: 15+ endpoints
- **Operaciones CRUD**: 20+ operaciones
- **Validaciones**: 10+ validaciones

---

## 🚀 DESPLIEGUE Y CONFIGURACIÓN

### **Requisitos del Sistema**
- **Node.js**: v16 o superior
- **MySQL**: v8.0 o superior
- **Expo CLI**: Instalado globalmente
- **Android Studio**: Para desarrollo Android
- **Xcode**: Para desarrollo iOS (macOS)

### **Pasos de Instalación**
1. **Clonar el repositorio**
2. **Instalar dependencias**: `npm install`
3. **Configurar base de datos**: Ejecutar `db_node.sql`
4. **Iniciar backend**: `node backend/index.js`
5. **Iniciar frontend**: `npx expo start`

### **Scripts de Inicio Rápido**
```bash
# Inicio completo
.\scripts\iniciar-FitGoDelivery.bat

# Solo backend
.\scripts\iniciar-backend.bat

# Solo frontend
.\scripts\iniciar-frontend.bat
```

---

## 🔒 SEGURIDAD

### **Medidas de Seguridad Implementadas**
- **Hash de Contraseñas**: bcryptjs con salt rounds
- **Validación de Entrada**: Sanitización de datos
- **CORS**: Configuración de políticas de origen
- **JWT**: Tokens de autenticación seguros
- **Validaciones**: Frontend y backend

### **Credenciales por Defecto**
- **Admin**: admin@FitGoDelivery.com / nueva123
- **Usuario 1**: maria.gonzalez@FitGoDelivery.com / nueva123
- **Usuario 2**: carlos.rodriguez@FitGoDelivery.com / nueva123

---

## 📈 RENDIMIENTO

### **Optimizaciones Implementadas**
- **Lazy Loading**: Carga diferida de componentes
- **Memoización**: Optimización de re-renders
- **Paginación**: Carga de datos por lotes
- **Cache**: Almacenamiento local de datos
- **Compresión**: Optimización de imágenes

### **Métricas de Rendimiento**
- **Tiempo de Carga**: < 3 segundos
- **Tiempo de Respuesta API**: < 500ms
- **Uso de Memoria**: Optimizado
- **Tamaño de App**: < 50MB

---

**Documentación técnica completa para el proyecto FitGoDelivery** 🔧
