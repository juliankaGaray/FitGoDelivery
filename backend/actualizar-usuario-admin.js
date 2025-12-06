const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_node'
});

console.log('🔄 Actualizando usuario admin...');
console.log('=====================================');

async function updateAdminUser() {
  try {
    // Conectar a la base de datos
    await new Promise((resolve, reject) => {
      db.connect((err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    
    console.log('✅ Conectado a la base de datos MySQL');
    
    // Hashear la contraseña "12345"
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash('12345', saltRounds);
    console.log('🔐 Contraseña "12345" hasheada:', hashedPassword);
    
    // Actualizar el usuario admin
    const updateQuery = `
      UPDATE users 
      SET 
        name = 'Administrador',
        lastname = 'Sistema',
        email = 'admin@gestorgo.com',
        password = ?,
        updated_at = NOW()
      WHERE id = 1
    `;
    
    const [result] = await db.promise().query(updateQuery, [hashedPassword]);
    
    console.log('📊 Resultado de actualización:', result);
    console.log('📈 Filas afectadas:', result.affectedRows);
    
    if (result.affectedRows > 0) {
      // Verificar que se actualizó correctamente
      const [verifyUser] = await db.promise().query(
        'SELECT id, name, lastname, email, password, updated_at FROM users WHERE id = 1'
      );
      
      console.log('✅ Usuario actualizado correctamente:');
      console.log('   ID:', verifyUser[0].id);
      console.log('   Nombre:', verifyUser[0].name);
      console.log('   Apellido:', verifyUser[0].lastname);
      console.log('   Email:', verifyUser[0].email);
      console.log('   Contraseña (hash):', verifyUser[0].password);
      console.log('   Última actualización:', verifyUser[0].updated_at);
      
      // Verificar que la contraseña funciona
      const isPasswordValid = await bcrypt.compare('12345', verifyUser[0].password);
      console.log('🔍 Verificación de contraseña "12345":', isPasswordValid ? '✅ VÁLIDA' : '❌ INVÁLIDA');
      
    } else {
      console.log('❌ No se actualizó ninguna fila');
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    db.end();
  }
}

updateAdminUser();
