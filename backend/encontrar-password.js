const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_node'
});

console.log('🔍 Encontrando contraseña actual...');
console.log('=====================================');

async function encontrarPassword() {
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
      
      // Probar más contraseñas
      const passwordsToTest = [
        '12345',
        'admin123',
        'nueva123',
        'admin',
        'password',
        '123456',
        'gestorgo',
        'GestorGo',
        '1234',
        'admin@gestorgo.com',
        'administrador',
        'Administrador',
        'sistema',
        'Sistema',
        'test',
        'Test',
        'demo',
        'Demo'
      ];
      
      console.log('\n🔍 Probando contraseñas:');
      let validPassword = null;
      
      for (const password of passwordsToTest) {
        const isValid = await bcrypt.compare(password, user.password);
        console.log(`   "${password}": ${isValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);
        if (isValid && !validPassword) {
          validPassword = password;
        }
      }
      
      if (validPassword) {
        console.log(`\n🎯 La contraseña que funciona es: "${validPassword}"`);
      } else {
        console.log('\n❌ Ninguna contraseña común funciona');
        console.log('💡 La contraseña debe haber sido cambiada por el frontend');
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

encontrarPassword();
