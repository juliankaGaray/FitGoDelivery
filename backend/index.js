const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_node',
  port: 3306
});

// Conectar a la base de datos
db.connect((err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err);
    return;
  }
  console.log('✅ Conectado a la base de datos MySQL');
});

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, message: 'Token de acceso requerido' });
  }

  jwt.verify(token, 'gestorgo_secret_key', (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, message: 'Token inválido' });
    }
    req.user = user;
    next();
  });
};

// ==================== RUTAS DE AUTENTICACIÓN ====================

// Registro de usuario
app.post('/api/users/create', async (req, res) => {
  try {
    console.log('📥 Datos recibidos en registro:', req.body);
    const { name, lastname, email, phone, password, confirmPassword } = req.body;

    console.log('🔍 Campos extraídos:');
    console.log('  name:', name, 'type:', typeof name);
    console.log('  lastname:', lastname, 'type:', typeof lastname);
    console.log('  email:', email, 'type:', typeof email);
    console.log('  phone:', phone, 'type:', typeof phone);
    console.log('  password:', password, 'type:', typeof password);
    console.log('  confirmPassword:', confirmPassword, 'type:', typeof confirmPassword);

    // Validaciones
    if (!name || !lastname || !email || !phone || !password || !confirmPassword) {
      console.log('❌ Validación fallida - campos faltantes');
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son requeridos'
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Las contraseñas no coinciden'
      });
    }

    // Verificar si el email ya existe
    const [existingUser] = await db.promise().query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'El email ya está registrado'
      });
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insertar usuario
    const [result] = await db.promise().query(
      'INSERT INTO users (name, lastname, email, phone, password, role) VALUES (?, ?, ?, ?, ?, ?)',
      [name, lastname, email, phone, hashedPassword, 'user']
    );

    res.status(201).json({
      success: true,
      message: 'Usuario creado correctamente',
      data: {
        id: result.insertId,
        name,
        lastname,
        email,
        phone,
        role: 'user'
      }
    });

  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Login de usuario
app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email y contraseña son requeridos'
      });
    }

    // Buscar usuario
    const [users] = await db.promise().query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    const user = users[0];

    // Verificar contraseña
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }

    // Generar token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      'gestorgo_secret_key',
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      message: 'Login exitoso',
      data: {
        id: user.id,
        name: user.name,
        lastname: user.lastname,
        email: user.email,
        phone: user.phone,
        role: user.role,
        session_token: token
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// ==================== RUTAS DE CLIENTES ====================

// Obtener todos los clientes
app.get('/api/clients', async (req, res) => {
  try {
    const [clients] = await db.promise().query(
      'SELECT * FROM clients ORDER BY created_at DESC'
    );

    res.json({
      success: true,
      message: 'Clientes obtenidos correctamente',
      data: clients
    });

  } catch (error) {
    console.error('Error obteniendo clientes:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Crear cliente
app.post('/api/clients/create', async (req, res) => {
  try {
    const { name, lastname, email, phone, address } = req.body;

    if (!name || !lastname) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y apellido son requeridos'
      });
    }

    const [result] = await db.promise().query(
      'INSERT INTO clients (name, lastname, email, phone, address) VALUES (?, ?, ?, ?, ?)',
      [name, lastname, email || null, phone || null, address || null]
    );

    res.status(201).json({
      success: true,
      message: 'Cliente creado correctamente',
      data: {
        id: result.insertId,
        name,
        lastname,
        email,
        phone,
        address
      }
    });

  } catch (error) {
    console.error('Error creando cliente:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Actualizar cliente
app.put('/api/clients/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, lastname, email, phone, address } = req.body;

    if (!name || !lastname) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y apellido son requeridos'
      });
    }

    const [result] = await db.promise().query(
      'UPDATE clients SET name = ?, lastname = ?, email = ?, phone = ?, address = ? WHERE id = ?',
      [name, lastname, email || null, phone || null, address || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cliente no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Cliente actualizado correctamente',
      data: { id, name, lastname, email, phone, address }
    });

  } catch (error) {
    console.error('Error actualizando cliente:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Eliminar cliente
app.delete('/api/clients/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.promise().query(
      'DELETE FROM clients WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cliente no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Cliente eliminado correctamente'
    });

  } catch (error) {
    console.error('Error eliminando cliente:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Buscar clientes con filtros
app.get('/api/clients/search', async (req, res) => {
  try {
    const { name, lastname, email, phone } = req.query;

    // Construir la consulta SQL dinámicamente
    let query = 'SELECT * FROM clients WHERE 1=1';
    const params = [];

    if (name && name.trim()) {
      query += ' AND (name LIKE ? OR name LIKE ?)';
      params.push(`%${name.trim()}%`, `${name.trim()}%`);
    }

    if (lastname && lastname.trim()) {
      query += ' AND (lastname LIKE ? OR lastname LIKE ?)';
      params.push(`%${lastname.trim()}%`, `${lastname.trim()}%`);
    }

    if (email && email.trim()) {
      query += ' AND (email LIKE ? OR email LIKE ?)';
      params.push(`%${email.trim()}%`, `${email.trim()}%`);
    }

    if (phone && phone.trim()) {
      query += ' AND (phone LIKE ? OR phone LIKE ?)';
      params.push(`%${phone.trim()}%`, `${phone.trim()}%`);
    }

    query += ' ORDER BY name ASC, lastname ASC';

    console.log('Query de búsqueda:', query);
    console.log('Parámetros:', params);

    const [clients] = await db.promise().query(query, params);

    res.json({
      success: true,
      message: 'Búsqueda completada',
      data: clients,
      filters: { name, lastname, email, phone }
    });

  } catch (error) {
    console.error('Error en búsqueda de clientes:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Obtener estadísticas de clientes
app.get('/api/clients/stats', async (req, res) => {
  try {
    // Contar total de clientes
    const [totalResult] = await db.promise().query(
      'SELECT COUNT(*) as total FROM clients'
    );

    // Contar clientes activos (con email o teléfono)
    const [activeResult] = await db.promise().query(
      'SELECT COUNT(*) as active FROM clients WHERE email IS NOT NULL AND email != "" OR phone IS NOT NULL AND phone != ""'
    );

    const stats = {
      total: totalResult[0].total,
      active: activeResult[0].active
    };

    res.json({
      success: true,
      message: 'Estadísticas obtenidas correctamente',
      data: stats
    });

  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Obtener estadísticas de inventario
app.get('/api/inventory/stats', async (req, res) => {
  try {
    // Contar total de productos
    const [totalProductsResult] = await db.promise().query(
      'SELECT COUNT(*) as total FROM products'
    );

    // Contar productos con stock bajo (menos de 10 unidades)
    const [lowStockResult] = await db.promise().query(
      'SELECT COUNT(*) as lowStock FROM products WHERE stock < 10'
    );

    // Contar total de categorías
    const [categoriesResult] = await db.promise().query(
      'SELECT COUNT(*) as total FROM categories'
    );

    const stats = {
      totalProducts: totalProductsResult[0].total,
      lowStock: lowStockResult[0].lowStock,
      categories: categoriesResult[0].total
    };

    res.json({
      success: true,
      message: 'Estadísticas de inventario obtenidas correctamente',
      data: stats
    });

  } catch (error) {
    console.error('Error obteniendo estadísticas de inventario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// ==================== RUTAS DE CATEGORÍAS ====================

// Obtener todas las categorías
app.get('/api/categories', async (req, res) => {
  try {
    const [categories] = await db.promise().query(
      'SELECT * FROM categories ORDER BY created_at DESC'
    );

    res.json({
      success: true,
      message: 'Categorías obtenidas correctamente',
      data: categories
    });

  } catch (error) {
    console.error('Error obteniendo categorías:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Crear categoría
app.post('/api/categories', async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'El nombre de la categoría es requerido'
      });
    }

    const [result] = await db.promise().query(
      'INSERT INTO categories (name, description) VALUES (?, ?)',
      [name, description || null]
    );

    res.status(201).json({
      success: true,
      message: 'Categoría creada correctamente',
      data: {
        id: result.insertId,
        name,
        description
      }
    });

  } catch (error) {
    console.error('Error creando categoría:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Actualizar categoría
app.put('/api/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'El nombre de la categoría es requerido'
      });
    }

    const [result] = await db.promise().query(
      'UPDATE categories SET name = ?, description = ? WHERE id = ?',
      [name, description || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Categoría no encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Categoría actualizada correctamente',
      data: { id, name, description }
    });

  } catch (error) {
    console.error('Error actualizando categoría:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Eliminar categoría
app.delete('/api/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Verificar si hay productos asociados
    const [products] = await db.promise().query(
      'SELECT COUNT(*) as count FROM products WHERE category_id = ?',
      [id]
    );

    if (products[0].count > 0) {
      return res.status(400).json({
        success: false,
        message: 'No se puede eliminar la categoría porque tiene productos asociados'
      });
    }

    const [result] = await db.promise().query(
      'DELETE FROM categories WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Categoría no encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Categoría eliminada correctamente'
    });

  } catch (error) {
    console.error('Error eliminando categoría:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// ==================== RUTAS DE PRODUCTOS ====================

// Obtener todos los productos
app.get('/api/products', async (req, res) => {
  try {
    const [products] = await db.promise().query(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      ORDER BY p.created_at DESC
    `);

    res.json({
      success: true,
      message: 'Productos obtenidos correctamente',
      data: products
    });

  } catch (error) {
    console.error('Error obteniendo productos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Crear producto
app.post('/api/products', async (req, res) => {
  try {
    console.log('📦 Petición POST /api/products recibida');
    console.log('📦 Datos recibidos:', req.body);
    const { name, description, category_id, price, stock, sku } = req.body;

    if (!name || !price || stock === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, precio y stock son requeridos'
      });
    }

    // Convertir precio y stock a números
    const priceNum = parseFloat(price);
    const stockNum = parseInt(stock);

    if (isNaN(priceNum) || priceNum <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El precio debe ser un número mayor a 0'
      });
    }

    if (isNaN(stockNum) || stockNum < 0) {
      return res.status(400).json({
        success: false,
        message: 'El stock debe ser un número mayor o igual a 0'
      });
    }

    const [result] = await db.promise().query(
      'INSERT INTO products (name, description, category_id, price, stock, sku) VALUES (?, ?, ?, ?, ?, ?)',
      [name, description || null, category_id || null, priceNum, stockNum, sku || null]
    );

    res.status(201).json({
      success: true,
      message: 'Producto creado correctamente',
      data: {
        id: result.insertId,
        name,
        description,
        category_id,
        price: priceNum,
        stock: stockNum,
        sku
      }
    });

  } catch (error) {
    console.error('❌ Error creando producto:', error);
    console.error('❌ Stack trace:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Actualizar producto
app.put('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, category_id, price, stock, sku } = req.body;

    if (!name || !price || stock === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Nombre, precio y stock son requeridos'
      });
    }

    // Convertir precio y stock a números
    const priceNum = parseFloat(price);
    const stockNum = parseInt(stock);

    if (isNaN(priceNum) || priceNum <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El precio debe ser un número mayor a 0'
      });
    }

    if (isNaN(stockNum) || stockNum < 0) {
      return res.status(400).json({
        success: false,
        message: 'El stock debe ser un número mayor o igual a 0'
      });
    }

    const [result] = await db.promise().query(
      'UPDATE products SET name = ?, description = ?, category_id = ?, price = ?, stock = ?, sku = ? WHERE id = ?',
      [name, description || null, category_id || null, priceNum, stockNum, sku || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Producto actualizado correctamente',
      data: { id, name, description, category_id, price: priceNum, stock: stockNum, sku }
    });

  } catch (error) {
    console.error('Error actualizando producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Eliminar producto
app.delete('/api/products/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.promise().query(
      'DELETE FROM products WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Producto eliminado correctamente'
    });

  } catch (error) {
    console.error('Error eliminando producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Ruta de prueba
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'API GestorGo funcionando correctamente',
    timestamp: new Date().toISOString()
  });
});

// Cambiar contraseña de usuario
app.put('/api/users/change-password', async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Contraseña actual y nueva contraseña son requeridas'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'La nueva contraseña debe tener al menos 6 caracteres'
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: 'La nueva contraseña debe ser diferente a la actual'
      });
    }

    // Verificar la contraseña actual (asumiendo que el usuario actual es el ID 1)
    const [user] = await db.promise().query(
      'SELECT password FROM users WHERE id = 1'
    );

    if (user.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    // Verificar contraseña actual usando bcrypt
    const bcrypt = require('bcryptjs');
    console.log('🔍 Verificando contraseña...');
    console.log('📝 Contraseña recibida:', currentPassword);
    console.log('🔐 Hash en BD:', user[0].password);
    
    const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user[0].password);
    console.log('✅ Resultado de comparación:', isCurrentPasswordValid);
    
    if (!isCurrentPasswordValid) {
      return res.status(400).json({
        success: false,
        message: 'La contraseña actual es incorrecta'
      });
    }

    // Hashear la nueva contraseña
    const saltRounds = 10;
    const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);

    // Actualizar la contraseña
    console.log('🔄 Actualizando contraseña en BD...');
    console.log('🔐 Nueva contraseña hasheada:', hashedNewPassword);
    
    const [result] = await db.promise().query(
      'UPDATE users SET password = ?, updated_at = NOW() WHERE id = 1',
      [hashedNewPassword]
    );

    console.log('📊 Resultado de actualización:', result);
    console.log('📈 Filas afectadas:', result.affectedRows);

    if (result.affectedRows > 0) {
      // Verificar que realmente se guardó
      const [verifyUser] = await db.promise().query(
        'SELECT id, name, email, updated_at FROM users WHERE id = 1'
      );
      console.log('✅ Usuario actualizado:', verifyUser[0]);
      
      res.json({
        success: true,
        message: 'Contraseña cambiada correctamente',
        data: {
          id: 1,
          updated_at: new Date().toISOString(),
          user: verifyUser[0]
        }
      });
    } else {
      console.log('❌ No se actualizó ninguna fila');
      res.status(500).json({
        success: false,
        message: 'Error al actualizar la contraseña'
      });
    }
  } catch (error) {
    console.error('Error cambiando contraseña:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Actualizar perfil de usuario
app.put('/api/users/update-profile', async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y email son requeridos'
      });
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Formato de email inválido'
      });
    }

    // Verificar si el email ya existe en otro usuario
    const [existingUser] = await db.promise().query(
      'SELECT id FROM users WHERE email = ? AND id != 1',
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Este email ya está en uso por otro usuario'
      });
    }

    // Actualizar el usuario (asumiendo que el usuario actual es el ID 1)
    const [result] = await db.promise().query(
      'UPDATE users SET name = ?, email = ?, updated_at = NOW() WHERE id = 1',
      [name, email]
    );

    if (result.affectedRows > 0) {
      res.json({
        success: true,
        message: 'Perfil actualizado correctamente',
        data: {
          id: 1,
          name,
          email,
          updated_at: new Date().toISOString()
        }
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }
  } catch (error) {
    console.error('Error actualizando perfil:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Crear movimiento de stock
app.post('/api/inventory/movements', async (req, res) => {
  try {
    console.log('📦 Petición POST /api/inventory/movements recibida');
    console.log('📦 Datos recibidos:', req.body);
    const { product_id, movement_type, quantity, reason } = req.body;

    if (!product_id || !movement_type || !quantity || !reason) {
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son requeridos'
      });
    }

    const quantityNum = parseInt(quantity);
    if (isNaN(quantityNum) || quantityNum <= 0) {
      return res.status(400).json({
        success: false,
        message: 'La cantidad debe ser un número mayor a 0'
      });
    }

    if (!['entry', 'exit'].includes(movement_type)) {
      return res.status(400).json({
        success: false,
        message: 'El tipo de movimiento debe ser "entry" o "exit"'
      });
    }

    // Verificar que el producto existe
    const [productCheck] = await db.promise().query(
      'SELECT id, stock FROM products WHERE id = ?',
      [product_id]
    );

    if (productCheck.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado'
      });
    }

    const currentStock = productCheck[0].stock;
    let newStock;

    // Calcular nuevo stock
    if (movement_type === 'entry') {
      newStock = currentStock + quantityNum;
    } else { // exit
      if (currentStock < quantityNum) {
        return res.status(400).json({
          success: false,
          message: 'Stock insuficiente. Stock actual: ' + currentStock
        });
      }
      newStock = currentStock - quantityNum;
    }

    // Iniciar transacción
    await db.promise().query('START TRANSACTION');

    try {
      // Actualizar stock del producto
      await db.promise().query(
        'UPDATE products SET stock = ? WHERE id = ?',
        [newStock, product_id]
      );

      // Registrar el movimiento
      const [movementResult] = await db.promise().query(
        'INSERT INTO inventory_movements (product_id, movement_type, quantity, reason) VALUES (?, ?, ?, ?)',
        [product_id, movement_type, quantityNum, reason]
      );

      // Confirmar transacción
      await db.promise().query('COMMIT');

      res.status(201).json({
        success: true,
        message: 'Movimiento de stock registrado correctamente',
        data: {
          id: movementResult.insertId,
          product_id,
          movement_type,
          quantity: quantityNum,
          reason,
          previous_stock: currentStock,
          new_stock: newStock
        }
      });

    } catch (error) {
      // Revertir transacción en caso de error
      await db.promise().query('ROLLBACK');
      throw error;
    }

  } catch (error) {
    console.error('❌ Error registrando movimiento de stock:', error);
    console.error('❌ Stack trace:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor GestorGo ejecutándose en puerto ${PORT}`);
  console.log(`📱 API disponible en: http://localhost:${PORT}/api`);
  console.log(`📱 API disponible en: http://192.168.1.84:${PORT}/api`);
  console.log(`🔗 Ruta de prueba: http://localhost:${PORT}/api/test`);
});
