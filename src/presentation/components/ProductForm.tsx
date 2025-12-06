import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Alert } from 'react-native';
import { Product } from '../../domain/entities/Product';
import { Category } from '../../domain/entities/Category';
import { MyColors } from '../theme/AppTheme';

interface Props {
  product?: Product;
  categories: Category[];
  onSave: (product: Product) => Promise<boolean>;
  onCancel: () => void;
}

export const ProductForm = ({ product, categories, onSave, onCancel }: Props) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category_id: '',
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price?.toString() || '',
        stock: product.stock?.toString() || '',
        category_id: product.category_id?.toString() || '',
      });
    }
  }, [product]);

  const validateForm = (): boolean => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.price.trim()) {
      newErrors.price = 'El precio es requerido';
    } else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'El precio debe ser un número válido mayor a 0';
    }

    if (!formData.stock.trim()) {
      newErrors.stock = 'El stock es requerido';
    } else if (isNaN(Number(formData.stock)) || Number(formData.stock) < 0) {
      newErrors.stock = 'El stock debe ser un número válido mayor o igual a 0';
    }

    if (!formData.category_id) {
      newErrors.category_id = 'La categoría es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    const productData: Product = {
      id: product?.id,
      name: formData.name.trim(),
      description: formData.description.trim() || undefined,
      price: Number(formData.price),
      stock: Number(formData.stock),
      category_id: Number(formData.category_id),
    };

    const success = await onSave(productData);
    if (success) {
      onCancel();
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Nombre del Producto *</Text>
        <TextInput
          style={[styles.input, errors.name && styles.inputError]}
          value={formData.name}
          onChangeText={(text) => updateField('name', text)}
          placeholder="Ingrese el nombre del producto"
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Descripción</Text>
        <TextInput
          style={[styles.input, styles.textArea, errors.description && styles.inputError]}
          value={formData.description}
          onChangeText={(text) => updateField('description', text)}
          placeholder="Descripción del producto"
          multiline
          numberOfLines={3}
        />
        {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Precio *</Text>
        <TextInput
          style={[styles.input, errors.price && styles.inputError]}
          value={formData.price}
          onChangeText={(text) => updateField('price', text)}
          placeholder="0.00"
          keyboardType="numeric"
        />
        {errors.price && <Text style={styles.errorText}>{errors.price}</Text>}
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Stock *</Text>
        <TextInput
          style={[styles.input, errors.stock && styles.inputError]}
          value={formData.stock}
          onChangeText={(text) => updateField('stock', text)}
          placeholder="0"
          keyboardType="numeric"
        />
        {errors.stock && <Text style={styles.errorText}>{errors.stock}</Text>}
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Categoría *</Text>
        <View style={styles.categoryContainer}>
          {categories.map((category) => (
            <View key={category.id} style={styles.categoryOption}>
              <Text
                style={[
                  styles.categoryText,
                  formData.category_id === category.id?.toString() && styles.selectedCategory
                ]}
                onPress={() => updateField('category_id', category.id?.toString() || '')}
              >
                {category.name}
              </Text>
            </View>
          ))}
        </View>
        {errors.category_id && <Text style={styles.errorText}>{errors.category_id}</Text>}
      </View>

      <View style={styles.buttonContainer}>
        <Text style={[styles.button, styles.cancelButton]} onPress={onCancel}>
          Cancelar
        </Text>
        <Text style={[styles.button, styles.saveButton]} onPress={handleSave}>
          Guardar Producto
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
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
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#ff4444',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 12,
    marginTop: 2,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryOption: {
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  categoryText: {
    fontSize: 14,
    color: '#666',
  },
  selectedCategory: {
    color: MyColors.primary,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#ff4444',
    color: '#fff',
  },
  saveButton: {
    backgroundColor: MyColors.primary,
    color: '#fff',
  },
});
