# 📁 Scripts de FitGoDelivery

Esta carpeta contiene todos los scripts `.bat` para facilitar el desarrollo y mantenimiento de la aplicación FitGoDelivery.

## 🚀 Scripts Principales

### **Inicio de la Aplicación**
- `iniciar-todo.bat` - Inicia backend y frontend
- `iniciar-completo.bat` - Inicia backend y frontend con delay
- `iniciar-backend.bat` - Solo inicia el backend
- `iniciar-frontend.bat` - Solo inicia el frontend
- `iniciar-simple.bat` - Inicia frontend con puerto específico

### **Reinicio de la Aplicación**
- `reiniciar-app.bat` - Reinicia la aplicación completa
- `reiniciar-completo.bat` - Reinicia con limpieza de cache
- `reiniciar-todo-simple.bat` - Reinicio simple del sistema

### **Registro y Login**
- `reiniciar-registro-corregido.bat` - Reinicia con registro funcional
- `reiniciar-debug-registro.bat` - Reinicia con logs de debug para registro
- `reiniciar-login-dinamico.bat` - Reinicia con login dinámico
- `reiniciar-login-amarillo.bat` - Reinicia con login amarillo

### **Tema Oscuro**
- `reiniciar-tema-oscuro.bat` - Reinicia con tema oscuro implementado
- `reiniciar-tema-clientes.bat` - Reinicia con tema oscuro en clientes
- `reiniciar-tema-inventario.bat` - Reinicia con tema oscuro en inventario
- `reiniciar-tema-inventario-final.bat` - Reinicia con tema oscuro completo
- `reiniciar-color-amarillo.bat` - Reinicia con color amarillo aplicado
- `reiniciar-colores-completos.bat` - Reinicia con todos los colores actualizados

### **Módulos Específicos**
- `reiniciar-inventario.bat` - Reinicia después de implementar inventario
- `reiniciar-agregar-producto.bat` - Reinicia después de agregar productos
- `reiniciar-categorias.bat` - Reinicia después de implementar categorías
- `reiniciar-perfil.bat` - Reinicia después de implementar perfil
- `reiniciar-cambiar-contraseña.bat` - Reinicia después de cambiar contraseña

### **Pruebas y Debug**
- `probar-login.bat` - Prueba el endpoint de login
- `probar-productos.bat` - Prueba el endpoint de productos
- `probar-categorias.bat` - Prueba el endpoint de categorías
- `probar-conexion.bat` - Prueba la conexión con el backend
- `verificar-mysql.bat` - Verifica si MySQL está ejecutándose
- `verificar-proyecto.bat` - Verifica la estructura del proyecto

### **Configuración de Red**
- `obtener-ip.bat` - Obtiene la IP actual de la computadora
- `cambiar-ip.bat` - Cambia automáticamente la IP en todo el código

## 🎯 Cómo Usar

### **Desde la raíz del proyecto:**
```bash
.\scripts\iniciar-todo.bat
.\scripts\reiniciar-app.bat
.\scripts\probar-login.bat
```

### **Desde la carpeta scripts:**
```bash
cd scripts
iniciar-todo.bat
reiniciar-app.bat
probar-login.bat
```

## 📋 Información Importante

- **Backend**: http://192.168.1.84:3000/api (cambiar IP si cambias de red)
- **Frontend**: http://localhost:8085
- **Credenciales**: admin@FitGoDelivery.com / nueva123
- **Base de datos**: MySQL en puerto 3306

## 🌐 Configuración de Red

### **Cambiar IP de Red**
Si cambias de red WiFi, tu IP cambiará y necesitarás actualizar el código:

1. **Obtener nueva IP**: `.\scripts\obtener-ip.bat`
2. **Cambiar IP en código**: `.\scripts\cambiar-ip.bat`
3. **Reiniciar aplicación**: `.\scripts\iniciar-FitGoDelivery.bat`

### **Ubicaciones que se cambian automáticamente:**
- **App.tsx**: 20 ubicaciones
- **backend/index.js**: 1 ubicación

## 🔧 Funcionalidades

### **Color Principal**
- **Amarillo**: #f5991c (aplicado en toda la aplicación)

### **Tema Oscuro**
- Toggle funcional en la pantalla de Perfil
- Colores adaptativos en todas las pantallas
- Funciona en tema claro y oscuro

### **Módulos Implementados**
- ✅ Login y Registro
- ✅ Dashboard
- ✅ Clientes (CRUD completo)
- ✅ Inventario (CRUD completo)
- ✅ Productos (CRUD completo)
- ✅ Categorías (CRUD completo)
- ✅ Perfil (editar y cambiar contraseña)
- ✅ Tema oscuro

## 🚨 Notas

- Los scripts **NO afectan** el funcionamiento de la aplicación
- Son solo para **facilitar el desarrollo**
- Se pueden **eliminar** sin problemas
- Se pueden **mover** a cualquier carpeta
- La aplicación funciona **independientemente** de estos scripts
