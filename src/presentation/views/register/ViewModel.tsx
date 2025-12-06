import React, { useState } from 'react';
import { RegisterAuthUseCase } from '../../../domain/useCases/auth/RegisterAuth';
import { useNavigation } from '@react-navigation/native';
import { ToastAndroid } from 'react-native';

const RegisterViewModel = () => {
  const navigation = useNavigation();
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [values, setValues] = useState({
    name: '',
    lastname: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const onChange = (property: string, value: any) => {
    setValues({ ...values, [property]: value });
  };

  const resetForm = () => {
    setValues({
      name: '',
      lastname: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
  };

  const isValidForm = (): boolean => {
    setErrorMessage('');
    if (values.name === '') {
      setErrorMessage('El nombre es requerido');
      return false;
    }
    if (values.lastname === '') {
      setErrorMessage('El apellido es requerido');
      return false;
    }
    if (values.email === '') {
      setErrorMessage('El correo es requerido');
      return false;
    }
    if (values.phone === '') {
      setErrorMessage('El teléfono es requerido');
      return false;
    }
    if (values.password === '') {
      setErrorMessage('La contraseña es requerida');
      return false;
    }
    if (values.confirmPassword === '') {
      setErrorMessage('La confirmación de contraseña es requerida');
      return false;
    }
    if (values.password !== values.confirmPassword) {
      setErrorMessage('Las contraseñas no coinciden');
      return false;
    }
    return true;
  };

  const register = async () => {
    if (isValidForm()) {
      try {
        const response = await RegisterAuthUseCase(values);
        console.log('Result: ' + JSON.stringify(response));
        
        if (response.success) {
          setSuccessMessage('Usuario creado correctamente');
          ToastAndroid.show('Usuario creado correctamente', ToastAndroid.LONG);
          resetForm();
          
          // Navegar al login después de 2 segundos
          setTimeout(() => {
            navigation.navigate('HomeScreen' as never);
          }, 2000);
        } else {
          setErrorMessage(response.message || 'Error al crear usuario');
        }
      } catch (error) {
        setErrorMessage('Error al registrar. Por favor, inténtalo de nuevo.');
      }
    }
  };

  return {
    ...values,
    onChange,
    register,
    errorMessage,
    successMessage,
  };
};

export default RegisterViewModel;
