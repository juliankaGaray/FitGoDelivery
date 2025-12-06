# Instrucciones de Instalación - FitGoDelivery

## 🚀 Guía Completa de Instalación

### 1. Prerrequisitos del Sistema

#### Software Requerido:
- **Node.js** (versión 16 o superior): https://nodejs.org/es/
- **Visual Studio Code**: https://code.visualstudio.com/download
- **XAMPP**: https://www.apachefriends.org/es/download.html
- **Android Studio**: https://developer.android.com/studio
- **Git**: https://git-scm.com/downloads

#### Extensiones de VS Code Recomendadas:
- Material Icon Theme
- ES7 React/Redux/React-Native snippets
- Simple React Snippets
- Auto Close Tag
- TypeScript importer

### 2. Configuración del Entorno

#### 2.1 Configurar PowerShell
```powershell
# Verificar política de ejecución
Get-ExecutionPolicy

# Si aparece 'Restricted', cambiarla a 'Unrestricted'
Set-ExecutionPolicy -Scope CurrentUser
# Escribir: Unrestricted

# Verificar versiones
node --version
npm --version
```

#### 2.2 Instalar Expo CLI
```bash
npm install -g expo-cli
expo --version
```

#### 2.3 Configurar Variables de Entorno
1. Buscar "Editar las variables de entorno del sistema" en Windows
2. Agregar variables de usuario:
   - **JAVA_HOME**: `C:\Program Files\Android\Android Studio\jbr\bin`
   - **ANDROID_HOME**: `C:\Users\{usuario}\AppData\Local\Android\Sdk`

### 3. Configuración de XAMPP

#### 3.1 Iniciar Servicios
1. Abrir XAMPP Control Panel
2. Iniciar **Apache** (puerto 80)
3. Iniciar **MySQL** (puerto 3306)

#### 3.2 Configurar Base de Datos
1. Abrir http://localhost/phpmyadmin/
2. Importar el archivo `database/db_node.sql`
3. Verificar que se creó la base de datos `db_node`

### 4. Configuración de Android Studio

#### 4.1 Crear Emulador
1. Abrir Android Studio
2. Ir a "More Actions" > "Virtual Device Manager"
3. Crear dispositivo virtual (ej: Pixel 4 con Google Play)
4. Iniciar el emulador

### 5. Instalación del Proyecto

#### 5.1 Clonar/Descargar Proyecto
```bash
# Si tienes Git
git clone [URL_DEL_REPOSITORIO]
cd frontend_mob

# O descargar y extraer el ZIP
```

#### 5.2 Instalar Dependencias
```bash
cd frontend_mob
npm install
```

#### 5.3 Configurar API
Editar el archivo `src/data/sources/remote/api/ApiDelivery.tsx`:
```typescript
const ApiDelivery = axios.create({
  baseURL: 'http://TU_IP_LOCAL:3000/api', // Cambiar por tu IP
  headers: {
    'Content-Type': 'application/json'
  }
});
```

**Para encontrar tu IP local:**
```bash
ipconfig
# Buscar "Dirección IPv4" de tu adaptador de red
```

### 6. Ejecutar la Aplicación

#### 6.1 Método 1: Emulador Android
```bash
npm run android
```

#### 6.2 Método 2: Dispositivo Físico
1. Instalar "Expo Go" desde Play Store
2. Ejecutar: `npm start`
3. Escanear código QR con Expo Go

### 7. Verificación de Funcionamiento

#### 7.1 Pantalla de Inicio
- Debe mostrar pantalla de login con logo "FitGoDelivery"
- Campos de email y contraseña
- Botón "ENVIAR"
- Enlace "Regístrate"

#### 7.2 Registro de Usuario
- Formulario completo con todos los campos
- Validaciones de campos requeridos
- Botón "CONFIRMAR"

#### 7.3 Panel de Control
- Header naranja con "FitGoDelivery"
- 4 botones principales:
  - Clientes (naranja)
  - Inventario (rojo-naranja)
  - Perfil (verde)
  - Salir (rojo)

#### 7.4 Gestión de Clientes
- Lista de clientes de ejemplo
- Botón "Agregar Cliente"
- Botones de editar/eliminar

#### 7.5 Gestión de Inventario
- Sección "Nueva Categoría"
- Lista de categorías existentes
- Botones de editar/eliminar

### 8. Solución de Problemas Comunes

#### 8.1 Error de Conexión API
```
Error: Network Error
```
**Solución:**
- Verificar que XAMPP esté ejecutándose
- Comprobar la IP en ApiDelivery.tsx
- Asegurar que el backend esté corriendo

#### 8.2 Error de Emulador
```
Error: No emulator found
```
**Solución:**
- Verificar que Android Studio esté instalado
- Crear un emulador en AVD Manager
- Iniciar el emulador antes de ejecutar la app

#### 8.3 Error de Dependencias
```
Error: Module not found
```
**Solución:**
```bash
rm -rf node_modules
npm install
```

#### 8.4 Error de Puerto
```
Error: Port already in use
```
**Solución:**
```bash
# Encontrar proceso usando el puerto
netstat -ano | findstr :8081

# Terminar proceso
taskkill /PID [PID_NUMBER] /F
```

### 9. Comandos Útiles

```bash
# Limpiar caché
npm start -- --clear

# Ver logs detallados
npm run android -- --verbose

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Verificar configuración
expo doctor
```

### 10. Estructura de Archivos Importantes

```
frontend_mob/
├── App.tsx                          # Punto de entrada principal
├── app.json                         # Configuración de Expo
├── package.json                     # Dependencias del proyecto
├── src/
│   ├── presentation/
│   │   ├── theme/AppTheme.tsx       # Colores y estilos globales
│   │   ├── components/              # Componentes reutilizables
│   │   └── views/                   # Pantallas de la app
│   ├── domain/                      # Lógica de negocio
│   └── data/                        # Acceso a datos
└── database/db_node.sql             # Script de base de datos
```

### 11. Contacto y Soporte

Si encuentras problemas durante la instalación:

1. **Verificar logs**: Revisar la consola de VS Code
2. **Revisar documentación**: Consultar README.md
3. **Contactar instructor**: Albeiro Ramos - SENA 2025

---

**¡La aplicación FitGoDelivery está lista para usar!** 🎉

Recuerda que este es un proyecto educativo y las funcionalidades están implementadas con datos de ejemplo para demostración.
