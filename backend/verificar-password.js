const bcrypt = require('bcryptjs');

// Hash que está en la base de datos
const hashFromDB = '$2b$10$NR8eRuuAB12JoHe81ZYnG.i2/5k/D5TKrxc7Pk74W4rgzADdABM9G';

// Contraseñas comunes para probar
const passwordsToTest = [
  '12345',
  'admin',
  'password',
  '123456',
  'admin123',
  'gestorgo',
  'GestorGo',
  '1234',
  'admin@gestorgo.com'
];

console.log('🔍 Verificando contraseña para el hash:', hashFromDB);
console.log('=====================================');

async function testPasswords() {
  for (const password of passwordsToTest) {
    try {
      const isMatch = await bcrypt.compare(password, hashFromDB);
      if (isMatch) {
        console.log(`✅ CONTRASEÑA ENCONTRADA: "${password}"`);
        return password;
      } else {
        console.log(`❌ "${password}" - No coincide`);
      }
    } catch (error) {
      console.log(`❌ Error probando "${password}":`, error.message);
    }
  }
  console.log('❌ Ninguna contraseña coincide');
  return null;
}

testPasswords().then(result => {
  if (result) {
    console.log(`\n🎯 La contraseña correcta es: "${result}"`);
  } else {
    console.log('\n❌ No se encontró la contraseña correcta');
  }
});
