import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../../App';
import { CustomTextInputNew } from '../../components/CustomTextInputNew';
import { RoundedButtonNew } from '../../components/RoundedButtonNew';
import useViewModel from './ViewModel';
import HomeStyles from './StylesNew';

export const HomeScreenNew = () => {
  const { email, password, onChange, login, errorMessage } = useViewModel();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  return (
    <View style={HomeStyles.container}>
      <View style={HomeStyles.imageBackground} />
      <View style={HomeStyles.logoContainer}>
        <Text style={HomeStyles.logoText}>FitGoDelivery</Text>
      </View>
      <View style={HomeStyles.form}>
        <Text style={HomeStyles.formText}>INGRESAR</Text>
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
        <View style={HomeStyles.formRegister}>
          <Text style={HomeStyles.formRegisterLabel}>¿No tienes cuenta?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('RegisterScreen')}>
            <Text style={HomeStyles.formRegisterText}>Regístrate</Text>
          </TouchableOpacity>
        </View>
        {errorMessage && (
          <Text style={{ color: 'red', textAlign: 'center', marginTop: 10 }}>
            {errorMessage}
          </Text>
        )}
      </View>
    </View>
  );
}
