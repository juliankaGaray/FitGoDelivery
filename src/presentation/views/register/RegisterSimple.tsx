import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../../App';

export const RegisterScreenSimple = () => {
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

  const handleRegister = async () => {
    console.log('🔴 BOTÓN PRESIONADO');
    
    // Validaciones básicas
    if (!formData.name.trim()) {
      Alert.alert('Error', 'El nombre es requerido');
      return;
    }
    if (!formData.lastname.trim()) {
      Alert.alert('Error', 'El apellido es requerido');
      return;
    }
    if (!formData.email.trim()) {
      Alert.alert('Error', 'El correo es requerido');
      return;
    }
    if (!formData.phone.trim()) {
      Alert.alert('Error', 'El teléfono es requerido');
      return;
    }
    if (!formData.password.trim()) {
      Alert.alert('Error', 'La contraseña es requerida');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return;
    }

    setLoading(true);
    console.log('✅ Validación exitosa, enviando datos...');

    try {
      // Llamada directa al backend
      const response = await fetch('http://localhost:3000/api/users/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log('📨 Respuesta del backend:', result);

      if (result.success) {
        Alert.alert(
          '¡Éxito!',
          'Usuario creado correctamente',
          [
            {
              text: 'OK',
              onPress: () => {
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
        Alert.alert('Error', result.message || 'Error al crear usuario');
      }
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'Error de conexión');
    }

    setLoading(false);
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

      <ScrollView style={styles.scrollContainer}>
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
            onPress={handleRegister}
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
  header: {
    backgroundColor: '#FF6B35',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold' as const,
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold' as const,
  },
  scrollContainer: {
    flex: 1,
  },
  form: {
    padding: 20,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    color: '#333',
    marginBottom: 10,
    textAlign: 'center' as const,
  },
  requiredText: {
    fontSize: 14,
    color: '#ff4444',
    textAlign: 'center' as const,
    marginBottom: 20,
    fontWeight: 'bold' as const,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold' as const,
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
  registerButton: {
    backgroundColor: '#FF6B35',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center' as const,
    marginTop: 20,
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  registerButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold' as const,
  },
  loginButton: {
    marginTop: 15,
    alignItems: 'center' as const,
  },
  loginButtonText: {
    color: '#FF6B35',
    fontSize: 16,
    fontWeight: 'bold' as const,
  },
});
