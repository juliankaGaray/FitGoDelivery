const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_node'
});

console.log('🔄 Reseteando contraseña a admin123...');
console.log('=====================================');

async function resetearPassword() {
  try {
    // Conectar a la base de datos
    await new Promise((resolve, reject) => {
      db.connect((err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    
    console.log('✅ Conectado a la base de datos MySQL');
    
    // Hashear la contraseña "admin123"
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash('admin123', saltRounds);
    console.log('🔐 Contraseña "admin123" hasheada:', hashedPassword);
    
    // Actualizar la contraseña
    const [result] = await db.promise().query(
      'UPDATE users SET password = ?, updated_at = NOW() WHERE id = 1',
      [hashedPassword]
    );
    
    console.log('📊 Resultado de actualización:', result);
    console.log('📈 Filas afectadas:', result.affectedRows);
    
    if (result.affectedRows > 0) {
      // Verificar que se actualizó
      const [verifyUsers] = await db.promise().query(
        'SELECT id, name, email, password, updated_at FROM users WHERE id = 1'
      );
      
      const verifyUser = verifyUsers[0];
      console.log('\n✅ Usuario después del reset:');
      console.log('   ID:', verifyUser.id);
      console.log('   Nombre:', verifyUser.name);
      console.log('   Email:', verifyUser.email);
      console.log('   Contraseña (hash):', verifyUser.password);
      console.log('   Última actualización:', verifyUser.updated_at);
      
      // Verificar que la contraseña funciona
      const isPasswordValid = await bcrypt.compare('admin123', verifyUser.password);
      console.log(`\n🔍 Verificación de contraseña "admin123": ${isPasswordValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);
      
      if (isPasswordValid) {
        console.log('\n🎯 ¡Contraseña reseteada correctamente!');
        console.log('📱 Ahora puedes usar:');
        console.log('   Email: admin@gestorgo.com');
        console.log('   Contraseña: admin123');
      }
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    db.end();
  }
}

resetearPassword();
