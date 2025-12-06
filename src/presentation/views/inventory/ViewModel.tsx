import { useState, useEffect } from 'react';
import { Category } from '../../../domain/entities/Category';
import { GetAllCategoriesUseCase } from '../../../domain/useCases/inventory/GetAllCategories';
import { CreateCategoryUseCase } from '../../../domain/useCases/inventory/CreateCategory';
import { UpdateCategoryUseCase } from '../../../domain/useCases/inventory/UpdateCategory';
import { DeleteCategoryUseCase } from '../../../domain/useCases/inventory/DeleteCategory';

const InventoryViewModel = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    setErrorMessage('');
    try {
      const response = await GetAllCategoriesUseCase();
      if (response.success) {
        setCategories(response.data || []);
      } else {
        setErrorMessage(response.message);
      }
    } catch (error) {
      setErrorMessage('Error al cargar las categorías');
    } finally {
      setLoading(false);
    }
  };

  const addCategory = async () => {
    if (newCategory.name.trim() === '') {
      setErrorMessage('El nombre de la categoría es requerido');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    try {
      const category: Category = {
        name: newCategory.name.trim(),
        description: newCategory.description.trim() || undefined,
      };

      const response = await CreateCategoryUseCase(category);
      if (response.success) {
        setSuccessMessage('Categoría creada correctamente');
        setNewCategory({ name: '', description: '' });
        await loadCategories(); // Recargar la lista
      } else {
        setErrorMessage(response.message);
      }
    } catch (error) {
      setErrorMessage('Error al crear la categoría');
    } finally {
      setLoading(false);
    }
  };

  const updateCategory = async (id: string, category: Category) => {
    setLoading(true);
    setErrorMessage('');
    try {
      const response = await UpdateCategoryUseCase(id, category);
      if (response.success) {
        setSuccessMessage('Categoría actualizada correctamente');
        await loadCategories(); // Recargar la lista
        return true;
      } else {
        setErrorMessage(response.message);
        return false;
      }
    } catch (error) {
      setErrorMessage('Error al actualizar la categoría');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (categoryId: string) => {
    setLoading(true);
    setErrorMessage('');
    try {
      const response = await DeleteCategoryUseCase(categoryId);
      if (response.success) {
        setSuccessMessage('Categoría eliminada correctamente');
        await loadCategories(); // Recargar la lista
        return true;
      } else {
        setErrorMessage(response.message);
        return false;
      }
    } catch (error) {
      setErrorMessage('Error al eliminar la categoría');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateNewCategory = (field: string, value: string) => {
    setNewCategory({ ...newCategory, [field]: value });
    // Limpiar error cuando el usuario empiece a escribir
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const clearMessages = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  return {
    categories,
    loading,
    errorMessage,
    successMessage,
    newCategory,
    addCategory,
    updateCategory,
    deleteCategory,
    updateNewCategory,
    loadCategories,
    clearMessages,
  };
};

export default InventoryViewModel;
