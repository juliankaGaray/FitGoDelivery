const bcrypt = require('bcryptjs');

// Hash que está realmente en la base de datos
const hashFromDB = '$2a$10$Dd9rfEgpnKUB7DVAlZxY1uNAklVCCw7v/lFXa5hkvJ41UL5PVLE06';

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
  'jorge',
  'Jorge',
  'leiva',
  'Leiva'
];

console.log('🔍 Verificando contraseña para el hash REAL en BD:', hashFromDB);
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
