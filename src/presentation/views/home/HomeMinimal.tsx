import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';

export const HomeScreenMinimal = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    Alert.alert('Éxito', 'Login funcionando en Android!');
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#FF6B35',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    }}>
      <Text style={{
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 50,
      }}>
        FitGoDelivery
      </Text>
      
      <View style={{
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
      }}>
        <Text style={{
          fontSize: 18,
          fontWeight: 'bold',
          color: '#333',
          marginBottom: 20,
          textAlign: 'center',
        }}>
          INGRESAR
        </Text>
        
        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#ddd',
            borderRadius: 5,
            padding: 10,
            marginBottom: 15,
            fontSize: 16,
          }}
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          keyboardType="email-address"
        />

        <TextInput
          style={{
            borderWidth: 1,
            borderColor: '#ddd',
            borderRadius: 5,
            padding: 10,
            marginBottom: 15,
            fontSize: 16,
          }}
          value={password}
          onChangeText={setPassword}
          placeholder="Contraseña"
          secureTextEntry
        />

        <TouchableOpacity 
          style={{
            backgroundColor: '#FF6B35',
            padding: 15,
            borderRadius: 5,
            alignItems: 'center',
            marginTop: 10,
          }} 
          onPress={handleLogin}
        >
          <Text style={{
            color: 'white',
            fontSize: 16,
            fontWeight: 'bold',
          }}>
            ENVIAR
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={{
            marginTop: 15,
            alignItems: 'center',
          }} 
          onPress={() => Alert.alert('Registro', 'Navegando al registro...')}
        >
          <Text style={{
            color: '#FF6B35',
            fontSize: 14,
            fontWeight: 'bold',
          }}>
            ¿No tienes cuenta? Regístrate
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
