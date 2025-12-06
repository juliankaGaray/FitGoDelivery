import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../../App';
import { CustomTextInputNew } from '../../components/CustomTextInputNew';
import { RoundedButtonNew } from '../../components/RoundedButtonNew';
import useViewModel from './ViewModel';

export const HomeScreenFinal = () => {
  const { email, password, onChange, login, errorMessage } = useViewModel();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>FitGoDelivery</Text>
      </View>
      <View style={styles.form}>
        <Text style={styles.formText}>INGRESAR</Text>
        <CustomTextInputNew
          image={require('../../../../assets/user.png')}
          placeholder='Correo Electrónico'
          keyboardType='email-address'
          property='email'
          onChangeText={onChange}
          value={email}
        />
        <CustomTextInputNew
          image={require('../../../../assets/password.png')}
          placeholder='Contraseña'
          keyboardType='default'
          property='password'
          onChangeText={onChange}
          value={password}
          secureTextEntry={true}
        />
        <RoundedButtonNew text='ENVIAR' onPress={() => login()} />
        <View style={styles.formRegister}>
          <Text style={styles.formRegisterLabel}>¿No tienes cuenta?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('RegisterScreen')}>
            <Text style={styles.formRegisterText}>Regístrate</Text>
          </TouchableOpacity>
        </View>
        {errorMessage && (
          <Text style={styles.errorText}>{errorMessage}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FF6B35',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  logoContainer: {
    position: 'absolute' as const,
    top: 100,
    alignItems: 'center' as const,
  },
  logoText: {
    color: 'white',
    textAlign: 'center' as const,
    fontSize: 24,
    fontWeight: 'bold' as const,
  },
  form: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    marginTop: 100,
  },
  formText: {
    fontWeight: 'bold' as const,
    fontSize: 20,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center' as const,
  },
  formRegister: {
    flexDirection: 'row' as const,
    justifyContent: 'center' as const,
    marginTop: 20,
    alignItems: 'center' as const,
  },
  formRegisterLabel: {
    fontSize: 16,
    color: '#666',
  },
  formRegisterText: {
    fontStyle: 'italic' as const,
    color: '#FF6B35',
    borderBottomWidth: 1,
    borderBottomColor: '#FF6B35',
    fontWeight: 'bold' as const,
    marginLeft: 10,
    fontSize: 16,
  },
  errorText: {
    color: 'red',
    textAlign: 'center' as const,
    marginTop: 10,
    fontSize: 14,
  },
});
