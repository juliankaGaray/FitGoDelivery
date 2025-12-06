const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_node'
});

console.log('🔍 Verificando cambio de contraseña...');
console.log('=====================================');

async function verificarCambioPassword() {
  try {
    // Conectar a la base de datos
    await new Promise((resolve, reject) => {
      db.connect((err) => {
        if (err) reject(err);
        else resolve();
      });
    });
    
    console.log('✅ Conectado a la base de datos MySQL');
    
    // Consultar el usuario admin
    const [users] = await db.promise().query(
      'SELECT id, name, email, password, updated_at FROM users WHERE id = 1'
    );
    
    if (users.length > 0) {
      const user = users[0];
      console.log('👤 Usuario encontrado:');
      console.log('   ID:', user.id);
      console.log('   Nombre:', user.name);
      console.log('   Email:', user.email);
      console.log('   Contraseña (hash):', user.password);
      console.log('   Última actualización:', user.updated_at);
      
      // Probar contraseñas
      const passwordsToTest = ['12345', 'nueva123', 'admin', 'password'];
      
      console.log('\n🔍 Probando contraseñas:');
      for (const password of passwordsToTest) {
        const isValid = await bcrypt.compare(password, user.password);
        console.log(`   "${password}": ${isValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);
      }
      
      // Simular cambio de contraseña
      console.log('\n🔄 Simulando cambio de contraseña...');
      const newPassword = 'nueva123';
      const saltRounds = 10;
      const hashedNewPassword = await bcrypt.hash(newPassword, saltRounds);
      
      console.log('🔐 Nueva contraseña hasheada:', hashedNewPassword);
      
      // Actualizar en la base de datos
      const [result] = await db.promise().query(
        'UPDATE users SET password = ?, updated_at = NOW() WHERE id = 1',
        [hashedNewPassword]
      );
      
      console.log('📊 Resultado de actualización:', result);
      console.log('📈 Filas afectadas:', result.affectedRows);
      
      if (result.affectedRows > 0) {
        // Verificar que se guardó
        const [verifyUsers] = await db.promise().query(
          'SELECT id, name, email, password, updated_at FROM users WHERE id = 1'
        );
        
        const verifyUser = verifyUsers[0];
        console.log('\n✅ Usuario después del cambio:');
        console.log('   ID:', verifyUser.id);
        console.log('   Nombre:', verifyUser.name);
        console.log('   Email:', verifyUser.email);
        console.log('   Contraseña (hash):', verifyUser.password);
        console.log('   Última actualización:', verifyUser.updated_at);
        
        // Verificar que la nueva contraseña funciona
        const isNewPasswordValid = await bcrypt.compare(newPassword, verifyUser.password);
        console.log(`\n🔍 Verificación de nueva contraseña "${newPassword}": ${isNewPasswordValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);
        
        // Verificar que la contraseña antigua ya no funciona
        const isOldPasswordValid = await bcrypt.compare('12345', verifyUser.password);
        console.log(`🔍 Verificación de contraseña antigua "12345": ${isOldPasswordValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);
      }
      
    } else {
      console.log('❌ No se encontró el usuario con ID 1');
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    db.end();
  }
}

verificarCambioPassword();
