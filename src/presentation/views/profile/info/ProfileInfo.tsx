import { StackScreenProps } from '@react-navigation/stack';
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { RootStackParamList } from '../../../../../App';
import useViewModel from './ViewModel';
import { useUserLocal } from '../../../hooks/useUserLocal';

interface Props extends StackScreenProps<RootStackParamList, 'ProfileInfoScreen'> { };

export const ProfileInfoScreen = ({ navigation, route }: Props) => {

  const { removeSession } = useViewModel();
  const { user } = useUserLocal();

  return (
    <View style={styles.container}>
      <View style={styles.profileContainer}>
        <Text style={styles.title}>Información del Perfil</Text>
        
        {user && (
          <View style={styles.userInfo}>
            <Text style={styles.label}>Nombre:</Text>
            <Text style={styles.value}>{user.name} {user.lastname}</Text>
            
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{user.email}</Text>
            
            <Text style={styles.label}>Teléfono:</Text>
            <Text style={styles.value}>{user.phone}</Text>
            
            <Text style={styles.label}>Rol:</Text>
            <Text style={styles.value}>{user.role || 'Usuario'}</Text>
          </View>
        )}
        
        <View style={styles.buttonContainer}>
          <Button
            onPress={() => {
              removeSession();
              navigation.navigate('HomeScreen');
            }}
            title="Cerrar Sesión"
            color="#E14D2A"
          />
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEEEEE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileContainer: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 15,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#F4991A',
  },
  userInfo: {
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 15,
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  buttonContainer: {
    marginTop: 20,
  },
});
