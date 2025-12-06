const mysql = require('mysql2');

// Configuración de la base de datos
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_node'
});

console.log('🔍 Verificando estado del usuario admin...');
console.log('=====================================');

db.connect((err) => {
  if (err) {
    console.error('❌ Error conectando a la base de datos:', err);
    return;
  }
  console.log('✅ Conectado a la base de datos MySQL');
  
  // Consultar el usuario admin
  db.query('SELECT id, name, email, password, updated_at FROM users WHERE id = 1', (err, results) => {
    if (err) {
      console.error('❌ Error consultando usuario:', err);
      return;
    }
    
    if (results.length > 0) {
      const user = results[0];
      console.log('👤 Usuario encontrado:');
      console.log('   ID:', user.id);
      console.log('   Nombre:', user.name);
      console.log('   Email:', user.email);
      console.log('   Contraseña (hash):', user.password);
      console.log('   Última actualización:', user.updated_at);
      console.log('   Longitud del hash:', user.password.length);
    } else {
      console.log('❌ No se encontró el usuario con ID 1');
    }
    
    db.end();
  });
});
