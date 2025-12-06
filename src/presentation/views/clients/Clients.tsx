import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Alert, ToastAndroid, ActivityIndicator } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../../App';
import { Client } from '../../../domain/entities/Client';
import { ModalForm } from '../../components/ModalForm';
import { ClientForm } from '../../components/ClientForm';
import useViewModel from './ViewModel';
import styles from './Styles';

export const ClientsScreen = () => {
  const { 
    clients, 
    loading, 
    errorMessage, 
    successMessage, 
    addClient, 
    updateClient, 
    deleteClient,
    clearMessages 
  } = useViewModel();
  
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [showModal, setShowModal] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | undefined>(undefined);

  useEffect(() => {
    if (errorMessage) {
      ToastAndroid.show(errorMessage, ToastAndroid.LONG);
      clearMessages();
    }
  }, [errorMessage]);

  useEffect(() => {
    if (successMessage) {
      ToastAndroid.show(successMessage, ToastAndroid.LONG);
      clearMessages();
    }
  }, [successMessage]);

  const handleDeleteClient = (clientId: string, clientName: string) => {
    Alert.alert(
      'Eliminar Cliente',
      `¿Estás seguro de que quieres eliminar a ${clientName}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await deleteClient(clientId);
          },
        },
      ]
    );
  };

  const handleAddClient = () => {
    setEditingClient(undefined);
    setShowModal(true);
  };

  const handleEditClient = (client: Client) => {
    setEditingClient(client);
    setShowModal(true);
  };

  const handleSaveClient = async (client: Client) => {
    if (editingClient) {
      return await updateClient(editingClient.id!, client);
    } else {
      return await addClient(client);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingClient(undefined);
  };

  const renderClient = ({ item }: { item: Client }) => (
    <View style={styles.clientCard}>
      <Text style={styles.clientName}>{item.name} {item.lastname}</Text>
      {item.email && <Text style={styles.clientInfo}>📧 {item.email}</Text>}
      {item.phone && <Text style={styles.clientInfo}>📱 {item.phone}</Text>}
      {item.address && <Text style={styles.clientInfo}>📍 {item.address}</Text>}
      
      <View style={styles.clientActions}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.editButton]}
          onPress={() => handleEditClient(item)}
        >
          <Text style={styles.actionButtonText}>Editar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => handleDeleteClient(item.id!, `${item.name} ${item.lastname}`)}
        >
          <Text style={styles.actionButtonText}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Gestión de Clientes</Text>
        <View style={{ width: 80 }} />
      </View>
      
      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={handleAddClient}
          disabled={loading}
        >
          <Text style={styles.addButtonText}>+ Agregar Cliente</Text>
        </TouchableOpacity>

        {loading && clients.length === 0 ? (
          <View style={styles.emptyState}>
            <ActivityIndicator size="large" color={styles.addButton.backgroundColor} />
            <Text style={styles.emptyStateText}>Cargando clientes...</Text>
          </View>
        ) : clients.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              No hay clientes registrados.{'\n'}
              Toca el botón "Agregar Cliente" para comenzar.
            </Text>
          </View>
        ) : (
          <FlatList
            data={clients}
            renderItem={renderClient}
            keyExtractor={(item) => item.id!}
            showsVerticalScrollIndicator={false}
            refreshing={loading}
            onRefresh={() => {
              // Recargar clientes
            }}
          />
        )}
      </View>

      <ModalForm
        visible={showModal}
        title={editingClient ? 'Editar Cliente' : 'Nuevo Cliente'}
        onClose={handleCloseModal}
        onSave={() => {}} // El formulario maneja el guardado
        showSaveButton={false}
      >
        <ClientForm
          client={editingClient}
          onSave={handleSaveClient}
          onCancel={handleCloseModal}
        />
      </ModalForm>
    </View>
  );
};
