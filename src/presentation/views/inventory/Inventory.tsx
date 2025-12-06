import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, Alert, ToastAndroid, ActivityIndicator } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../../../App';
import { Category } from '../../../domain/entities/Category';
import { ModalForm } from '../../components/ModalForm';
import useViewModel from './ViewModel';
import styles from './Styles';

export const InventoryScreen = () => {
  const { 
    categories, 
    loading, 
    errorMessage, 
    successMessage, 
    newCategory, 
    addCategory, 
    updateCategory,
    deleteCategory, 
    updateNewCategory,
    clearMessages 
  } = useViewModel();
  
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | undefined>(undefined);
  const [editFormData, setEditFormData] = useState({ name: '', description: '' });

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

  const handleDeleteCategory = (categoryId: string, categoryName: string) => {
    Alert.alert(
      'Eliminar Categoría',
      `¿Estás seguro de que quieres eliminar la categoría "${categoryName}"?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await deleteCategory(categoryId);
          },
        },
      ]
    );
  };

  const handleSaveCategory = async () => {
    if (newCategory.name.trim() === '') {
      ToastAndroid.show('El nombre de la categoría es requerido', ToastAndroid.LONG);
      return;
    }
    await addCategory();
  };

  const handleCancelCategory = () => {
    updateNewCategory('name', '');
    updateNewCategory('description', '');
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setEditFormData({
      name: category.name,
      description: category.description || '',
    });
    setShowEditModal(true);
  };

  const handleSaveEditCategory = async () => {
    if (!editingCategory || editFormData.name.trim() === '') {
      ToastAndroid.show('El nombre de la categoría es requerido', ToastAndroid.LONG);
      return;
    }

    const updatedCategory: Category = {
      ...editingCategory,
      name: editFormData.name.trim(),
      description: editFormData.description.trim() || undefined,
    };

    const success = await updateCategory(editingCategory.id!, updatedCategory);
    if (success) {
      setShowEditModal(false);
      setEditingCategory(undefined);
    }
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingCategory(undefined);
    setEditFormData({ name: '', description: '' });
  };

  const renderCategory = ({ item }: { item: Category }) => (
    <View style={styles.categoryCard}>
      <Text style={styles.categoryName}>{item.name}</Text>
      {item.description && <Text style={styles.categoryDescription}>{item.description}</Text>}
      <Text style={styles.categoryDate}>Creada: {item.created_at}</Text>
      
      <View style={styles.categoryActions}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.editButton]}
          onPress={() => handleEditCategory(item)}
        >
          <Text style={styles.actionButtonText}>✏️</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => handleDeleteCategory(item.id!, item.name)}
        >
          <Text style={styles.actionButtonText}>🗑️</Text>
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
        <Text style={styles.headerTitle}>Gestión de Categorías</Text>
        <View style={{ width: 80 }} />
      </View>
      
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Categorías Existentes</Text>
        <Text style={styles.sectionSubtitle}>Gestiona las categorías de tus productos</Text>

        <View style={styles.newCategoryCard}>
          <Text style={styles.newCategoryTitle}>Nueva Categoría</Text>
          
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Nombre de la categoría"
              value={newCategory.name}
              onChangeText={(text) => updateNewCategory('name', text)}
            />
          </View>
          
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Descripción (opcional)"
              value={newCategory.description}
              onChangeText={(text) => updateNewCategory('description', text)}
              multiline
            />
          </View>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={handleCancelCategory}
              disabled={loading}
            >
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.saveButton}
              onPress={handleSaveCategory}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? 'Guardando...' : 'Guardar Categoría'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {loading && categories.length === 0 ? (
          <View style={styles.emptyState}>
            <ActivityIndicator size="large" color={styles.saveButton.backgroundColor} />
            <Text style={styles.emptyStateText}>Cargando categorías...</Text>
          </View>
        ) : categories.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              No hay categorías registradas.{'\n'}
              Agrega una nueva categoría para comenzar.
            </Text>
          </View>
        ) : (
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id!}
            showsVerticalScrollIndicator={false}
            refreshing={loading}
            onRefresh={() => {
              // Recargar categorías
            }}
          />
        )}
      </View>

      <ModalForm
        visible={showEditModal}
        title="Editar Categoría"
        onClose={handleCloseEditModal}
        onSave={handleSaveEditCategory}
        saveButtonText={loading ? 'Guardando...' : 'Guardar'}
      >
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nombre *</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre de la categoría"
            value={editFormData.name}
            onChangeText={(text) => setEditFormData({ ...editFormData, name: text })}
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Descripción (opcional)"
            value={editFormData.description}
            onChangeText={(text) => setEditFormData({ ...editFormData, description: text })}
            multiline
            numberOfLines={3}
          />
        </View>
      </ModalForm>
    </View>
  );
};
