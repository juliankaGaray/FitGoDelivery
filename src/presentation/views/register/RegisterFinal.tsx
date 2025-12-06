import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../../App';
import { RegisterAuthUseCase } from '../../../domain/useCases/auth/RegisterAuth';

export const RegisterScreenFinal = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [formData, setFormData] = useState({
    name: '',
    lastname: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const updateField = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      Alert.alert('❌ Error', 'El nombre es requerido');
      return false;
    }
    if (!formData.lastname.trim()) {
      Alert.alert('❌ Error', 'El apellido es requerido');
      return false;
    }
    if (!formData.email.trim()) {
      Alert.alert('❌ Error', 'El correo electrónico es requerido');
      return false;
    }
    if (!formData.email.includes('@')) {
      Alert.alert('❌ Error', 'El correo electrónico no es válido');
      return false;
    }
    if (!formData.phone.trim()) {
      Alert.alert('❌ Error', 'El teléfono es requerido');
      return false;
    }
    if (formData.phone.length < 10) {
      Alert.alert('❌ Error', 'El teléfono debe tener al menos 10 dígitos');
      return false;
    }
    if (!formData.password.trim()) {
      Alert.alert('❌ Error', 'La contraseña es requerida');
      return false;
    }
    if (formData.password.length < 5) {
      Alert.alert('❌ Error', 'La contraseña debe tener al menos 5 caracteres');
      return false;
    }
    if (!formData.confirmPassword.trim()) {
      Alert.alert('❌ Error', 'La confirmación de contraseña es requerida');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('❌ Error', 'Las contraseñas no coinciden');
      return false;
    }
    return true;
  };

  const handleRegister = async () => {
    console.log('🔴 BOTÓN PRESIONADO - INICIANDO REGISTRO');
    console.log('📝 Datos del formulario:', formData);
    
    // Validar formulario
    if (!formData.name.trim()) {
      Alert.alert('❌ Error', 'El nombre es requerido');
      return;
    }
    if (!formData.lastname.trim()) {
      Alert.alert('❌ Error', 'El apellido es requerido');
      return;
    }
    if (!formData.email.trim()) {
      Alert.alert('❌ Error', 'El correo electrónico es requerido');
      return;
    }
    if (!formData.email.includes('@')) {
      Alert.alert('❌ Error', 'El correo electrónico no es válido');
      return;
    }
    if (!formData.phone.trim()) {
      Alert.alert('❌ Error', 'El teléfono es requerido');
      return;
    }
    if (!formData.password.trim()) {
      Alert.alert('❌ Error', 'La contraseña es requerida');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('❌ Error', 'Las contraseñas no coinciden');
      return;
    }

    console.log('✅ Validación exitosa');
    setLoading(true);

    try {
      console.log('🚀 Enviando datos al backend...');
      
      // Llamar directamente al repositorio
      const { AuthRepositoryImpl } = await import('../../../data/repositories/AuthRepository');
      const authRepo = new AuthRepositoryImpl();
      
      console.log('📡 Llamando a authRepo.register...');
      const response = await authRepo.register(formData);
      
      console.log('📨 Respuesta del backend:', response);
      
      if (response && response.success === true) {
        console.log('🎉 REGISTRO EXITOSO!');
        Alert.alert(
          '🎉 ¡Éxito!',
          'Usuario creado correctamente. Serás redirigido al login.',
          [
            {
              text: 'Continuar',
              onPress: () => {
                console.log('🏠 Navegando al HomeScreen...');
                setFormData({
                  name: '',
                  lastname: '',
                  phone: '',
                  email: '',
                  password: '',
                  confirmPassword: '',
                });
                navigation.navigate('HomeScreen' as never);
              }
            }
          ]
        );
      } else {
        console.log('❌ Error en registro:', response);
        Alert.alert('❌ Error', response?.message || 'Error al crear usuario');
      }
    } catch (error) {
      console.error('💥 Error en handleRegister:', error);
      Alert.alert('❌ Error', 'Error de conexión. Inténtalo de nuevo.');
    }
    
    setLoading(false);
    console.log('🔴 FIN DEL REGISTRO');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Registro</Text>
      </View>

      <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
        <View style={styles.form}>
          <Text style={styles.formTitle}>Crear Cuenta</Text>
          <Text style={styles.requiredText}>Los campos marcados con * son obligatorios</Text>
          
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Nombre *</Text>
          <TextInput
            style={styles.input}
            value={formData.name}
            onChangeText={(text) => updateField('name', text)}
            placeholder="Ingrese su nombre"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Apellido *</Text>
          <TextInput
            style={styles.input}
            value={formData.lastname}
            onChangeText={(text) => updateField('lastname', text)}
            placeholder="Ingrese su apellido"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email *</Text>
          <TextInput
            style={styles.input}
            value={formData.email}
            onChangeText={(text) => updateField('email', text)}
            placeholder="Ingrese su email"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Teléfono *</Text>
          <TextInput
            style={styles.input}
            value={formData.phone}
            onChangeText={(text) => updateField('phone', text)}
            placeholder="Ingrese su teléfono"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Contraseña *</Text>
          <TextInput
            style={styles.input}
            value={formData.password}
            onChangeText={(text) => updateField('password', text)}
            placeholder="Ingrese su contraseña"
            secureTextEntry
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Confirmar Contraseña *</Text>
          <TextInput
            style={styles.input}
            value={formData.confirmPassword}
            onChangeText={(text) => updateField('confirmPassword', text)}
            placeholder="Confirme su contraseña"
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          style={[styles.registerButton, loading && styles.disabledButton]}
          onPress={() => {
            console.log('🔴 BOTÓN PRESIONADO - FUNCIÓN EJECUTADA');
            handleRegister();
          }}
          disabled={loading}
        >
          <Text style={styles.registerButtonText}>
            {loading ? 'Creando...' : 'Crear Cuenta'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => navigation.navigate('HomeScreen' as never)}
        >
          <Text style={styles.loginButtonText}>
            ¿Ya tienes cuenta? Iniciar Sesión
          </Text>
        </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#FF6B35',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  form: {
    padding: 20,
    minHeight: '100%',
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  requiredText: {
    fontSize: 14,
    color: '#ff4444',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#ff4444',
    borderWidth: 2,
  },
  registerButton: {
    backgroundColor: '#FF6B35',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  registerButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginButton: {
    marginTop: 15,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#FF6B35',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
