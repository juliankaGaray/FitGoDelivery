import { useState, useEffect } from 'react';
import { Product } from '../../../domain/entities/Product';
import { Category } from '../../../domain/entities/Category';
import { GetAllProductsUseCase } from '../../../domain/useCases/products/GetAllProducts';
import { CreateProductUseCase } from '../../../domain/useCases/products/CreateProduct';
import { UpdateProductUseCase } from '../../../domain/useCases/products/UpdateProduct';
import { DeleteProductUseCase } from '../../../domain/useCases/products/DeleteProduct';
import { GetAllCategoriesUseCase } from '../../../domain/useCases/inventory/GetAllCategories';

export const ProductViewModel = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const response = await GetAllProductsUseCase();
      if (response.success) {
        setProducts(response.data || []);
      } else {
        setErrorMessage(response.message || 'Error cargando productos');
      }
    } catch (error) {
      setErrorMessage('Error de conexión');
    }
    setLoading(false);
  };

  const loadCategories = async () => {
    try {
      const response = await GetAllCategoriesUseCase();
      if (response.success) {
        setCategories(response.data || []);
      }
    } catch (error) {
      console.error('Error cargando categorías:', error);
    }
  };

  const addProduct = async (product: Product): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await CreateProductUseCase(product);
      if (response.success) {
        setSuccessMessage('Producto creado correctamente');
        await loadProducts();
        return true;
      } else {
        setErrorMessage(response.message || 'Error creando producto');
        return false;
      }
    } catch (error) {
      setErrorMessage('Error de conexión');
      return false;
    }
    setLoading(false);
  };

  const updateProduct = async (id: string, product: Product): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await UpdateProductUseCase(id, product);
      if (response.success) {
        setSuccessMessage('Producto actualizado correctamente');
        await loadProducts();
        return true;
      } else {
        setErrorMessage(response.message || 'Error actualizando producto');
        return false;
      }
    } catch (error) {
      setErrorMessage('Error de conexión');
      return false;
    }
    setLoading(false);
  };

  const deleteProduct = async (id: string): Promise<boolean> => {
    setLoading(true);
    try {
      const response = await DeleteProductUseCase(id);
      if (response.success) {
        setSuccessMessage('Producto eliminado correctamente');
        await loadProducts();
        return true;
      } else {
        setErrorMessage(response.message || 'Error eliminando producto');
        return false;
      }
    } catch (error) {
      setErrorMessage('Error de conexión');
      return false;
    }
    setLoading(false);
  };

  const clearMessages = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  return {
    products,
    categories,
    loading,
    errorMessage,
    successMessage,
    addProduct,
    updateProduct,
    deleteProduct,
    clearMessages
  };
};
