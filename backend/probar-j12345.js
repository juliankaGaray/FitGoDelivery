const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_node'
});

console.log('🔍 Probando contraseña J12345...');
console.log('=====================================');

async function probarJ12345() {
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
      
      // Probar la contraseña J12345
      const passwordToTest = 'J12345';
      const isValid = await bcrypt.compare(passwordToTest, user.password);
      
      console.log(`\n🔍 Probando contraseña "${passwordToTest}": ${isValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);
      
      if (isValid) {
        console.log(`\n🎯 ¡La contraseña "${passwordToTest}" es correcta!`);
        console.log('📱 Ahora puedes usar:');
        console.log('   Email: admin@gestorgo.com');
        console.log('   Contraseña: J12345');
      } else {
        console.log(`\n❌ La contraseña "${passwordToTest}" no es correcta`);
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

probarJ12345();
