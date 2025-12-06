import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../../App';
import { RemoveUserLocalUseCase } from '../../../domain/useCases/userLocal/RemoveUserLocal';
import useViewModel from './ViewModel';
import styles from './Styles';

export const DashboardScreen = () => {
  const { user, handleLogout } = useViewModel();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const handleLogoutPress = async () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: async () => {
            await RemoveUserLocalUseCase();
            navigation.replace('HomeScreen');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FitGoDelivery</Text>
        <Text style={styles.headerSubtitle}>Panel de Control</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>¡Bienvenido!</Text>
          <Text style={styles.welcomeSubtext}>
            Selecciona una opción para comenzar a gestionar tu negocio
          </Text>
        </View>

        <View style={styles.menuContainer}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => navigation.navigate('ClientsScreen')}
          >
            <Text style={styles.menuButtonText}>Clientes</Text>
            <Text style={styles.menuButtonSubtext}>Gestionar clientes</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuButton, styles.menuButtonSecondary]}
            onPress={() => navigation.navigate('InventoryScreen')}
          >
            <Text style={styles.menuButtonText}>Categorías</Text>
            <Text style={styles.menuButtonSubtext}>Gestionar categorías</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuButton, styles.menuButtonInfo]}
            onPress={() => navigation.navigate('ProductsScreen')}
          >
            <Text style={styles.menuButtonText}>Productos</Text>
            <Text style={styles.menuButtonSubtext}>Gestionar productos</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuButton, styles.menuButtonSuccess]}
            onPress={() => navigation.navigate('ProfileInfoScreen')}
          >
            <Text style={styles.menuButtonText}>Perfil</Text>
            <Text style={styles.menuButtonSubtext}>Información del usuario</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.menuButton, styles.menuButtonError]}
            onPress={handleLogoutPress}
          >
            <Text style={styles.menuButtonText}>Salir</Text>
            <Text style={styles.menuButtonSubtext}>Cerrar sesión</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
