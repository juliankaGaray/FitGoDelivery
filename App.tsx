import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { ImageBackground } from 'react-native';
const App = () => {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [clientData, setClientData] = useState({
    name: '',
    lastname: '',
    email: '',
    phone: '',
    address: '',
  });
  const [clients, setClients] = useState([]);
  const [editingClient, setEditingClient] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [searchFilters, setSearchFilters] = useState({
    name: '',
    lastname: '',
    email: '',
    phone: '',
  });
  const [clientStats, setClientStats] = useState({
    total: 0,
    active: 0,
  });
  const [inventoryStats, setInventoryStats] = useState({
    totalProducts: 0,
    lowStock: 0,
    categories: 0,
  });
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [productData, setProductData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category_id: '',
    sku: '',
  });
  const [editingProduct, setEditingProduct] = useState(null);
  const [stockUpdateData, setStockUpdateData] = useState({
    product_id: '',
    movement_type: 'entry', // 'entry' o 'exit'
    quantity: '',
    reason: '',
  });
  const [categoryData, setCategoryData] = useState({
    name: '',
    description: '',
  });
  const [editingCategory, setEditingCategory] = useState(null);
  const [userProfile, setUserProfile] = useState({
    name: 'Administrador',
    email: 'admin@fitgo.com',
    role: 'admin'
  });
  const [editProfileData, setEditProfileData] = useState({
    name: '',
    email: '',
  });
  const [changePasswordData, setChangePasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [registerData, setRegisterData] = useState({
    name: '',
    lastname: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Colores para tema claro y oscuro
  const colors = {
    light: {
      primary: '#00C74F',
      background: '#f5f5f5',
      surface: '#ffffff',
      text: '#333333',
      textSecondary: '#666666',
      border: '#e0e0e0',
      inputBackground: '#ffffff',
      cardBackground: '#ffffff',
      headerBackground: '#e9f6e8ff',
      headerText: '#e6f0e2ff',
      buttonSecondary: '#cccccc',
      buttonSecondaryText: '#e2e8e1ff',
    },
    dark: {
      primary: '#19962cff',
      background: '#121212',
      surface: '#1e1e1e',
      text: '#ffffff',
      textSecondary: '#eadadaff',
      border: '#333333',
      inputBackground: '#2d2d2d',
      cardBackground: '#1f3322ff',
      headerBackground: '#1af706ff',
      headerText: '#ffffff',
      buttonSecondary: '#c2f2c2ff',
      buttonSecondaryText: '#ffffff',
    }
  };
  

  const currentColors = isDarkMode ? colors.dark : colors.light;




  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Email y contraseña son requeridos');
      return;
    }

    try {
      console.log('🔄 Iniciando sesión...');
      
      const response = await fetch('http://10.9.222.35:3000/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password.trim(),
        }),
      });
      
      console.log('📡 Respuesta de login:', response.status);
      const result = await response.json();
      console.log('📦 Resultado de login:', result);

      if (result.success) {
        Alert.alert('¡Éxito!', 'Login exitoso');
        setCurrentScreen('dashboard');
      } else {
        Alert.alert('Error', result.message || 'Credenciales incorrectas');
      }
    } catch (error) {
      console.log('❌ Error en login:', error);
      Alert.alert('Error', 'Error de conexión al iniciar sesión');
    }
  };

  const handleRegister = () => {
    setCurrentScreen('register');
  };

  const handleCreateAccount = async () => {
    // Validaciones
    if (!registerData.name.trim() || !registerData.lastname.trim() || 
        !registerData.email.trim() || !registerData.password.trim()) {
      Alert.alert('Error', 'Todos los campos son requeridos');
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return;
    }

    if (registerData.password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      console.log('🔄 Creando usuario...');
      console.log('📤 Datos a enviar:', {
        name: registerData.name.trim(),
        lastname: registerData.lastname.trim(),
        email: registerData.email.trim(),
        phone: registerData.phone.trim(),
        password: registerData.password.trim(),
        confirmPassword: registerData.confirmPassword.trim(),
      });
      
      const response = await fetch('http://10.9.222.35:3000/api/users/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: registerData.name.trim(),
          lastname: registerData.lastname.trim(),
          email: registerData.email.trim(),
          phone: registerData.phone.trim(),
          password: registerData.password.trim(),
          confirmPassword: registerData.confirmPassword.trim(),
        }),
      });
      
      console.log('📡 Respuesta de registro:', response.status);
      const result = await response.json();
      console.log('📦 Resultado de registro:', result);

      if (result.success) {
        Alert.alert('¡Éxito!', 'Usuario creado correctamente', [
          {
            text: 'OK',
            onPress: () => {
              // Limpiar formulario
              setRegisterData({
                name: '',
                lastname: '',
                email: '',
                phone: '',
                password: '',
                confirmPassword: '',
              });
              // Volver al login
              setCurrentScreen('login');
            }
          }
        ]);
      } else {
        Alert.alert('Error', result.message || 'Error al crear el usuario');
      }
    } catch (error) {
      console.log('❌ Error en registro:', error);
      Alert.alert('Error', 'Error de conexión al crear el usuario');
    }
  };

  const handleBackToLogin = () => {
    setCurrentScreen('login');
  };

  const handleLogout = () => {
    setCurrentScreen('login');
    setEmail('');
    setPassword('');
  };

  const handleBackToDashboard = () => {
    setCurrentScreen('dashboard');
  };

  const handleBackToClients = () => {
    setCurrentScreen('clients');
    loadClientStats(); // Cargar estadísticas al regresar
  };

  const handleGoToClients = () => {
    setCurrentScreen('clients');
    loadClientStats(); // Cargar estadísticas al entrar
  };

  const handleSearchClients = async () => {
    try {
      // Construir parámetros de búsqueda
      const searchParams = new URLSearchParams();
      if (searchFilters.name.trim()) searchParams.append('name', searchFilters.name.trim());
      if (searchFilters.lastname.trim()) searchParams.append('lastname', searchFilters.lastname.trim());
      if (searchFilters.email.trim()) searchParams.append('email', searchFilters.email.trim());
      if (searchFilters.phone.trim()) searchParams.append('phone', searchFilters.phone.trim());

      const response = await fetch(`http://10.9.222.35:3000/api/clients/search?${searchParams.toString()}`);
      const result = await response.json();
      
      if (result.success) {
        setSearchResults(result.data);
        setCurrentScreen('searchResults');
      } else {
        Alert.alert('Error', result.message || 'Error al buscar clientes');
      }
    } catch (error) {
      Alert.alert('Error', 'Error de conexión');
    }
  };

  const handleClearSearch = () => {
    setSearchFilters({
      name: '',
      lastname: '',
      email: '',
      phone: '',
    });
    setSearchResults([]);
  };

  const loadClientStats = async () => {
    try {
      const response = await fetch('http://10.9.222.35:3000/api/clients/stats');
      const result = await response.json();
      if (result.success) {
        setClientStats(result.data);
      }
    } catch (error) {
      console.log('Error cargando estadísticas:', error);
    }
  };

  const loadInventoryStats = async () => {
    try {
      const response = await fetch('http://10.9.222.35:3000/api/inventory/stats');
      const result = await response.json();
      if (result.success) {
        setInventoryStats(result.data);
      }
    } catch (error) {
      console.log('Error cargando estadísticas de inventario:', error);
    }
  };

  const loadProducts = async () => {
    try {
      console.log('🔄 Cargando productos...');
      const response = await fetch('http://10.9.222.35:3000/api/products');
      console.log('📡 Respuesta recibida:', response.status);
      const result = await response.json();
      console.log('📦 Datos de productos:', result);
      if (result.success) {
        setProducts(result.data);
        console.log('✅ Productos cargados:', result.data);
      } else {
        console.log('❌ Error en respuesta:', result.message);
        Alert.alert('Error', result.message || 'Error al cargar productos');
      }
    } catch (error) {
      console.log('❌ Error de conexión:', error);
      Alert.alert('Error', 'Error de conexión al cargar productos. Verifica que el backend esté ejecutándose.');
    }
  };

  const loadCategories = async () => {
    try {
      console.log('🔄 Cargando categorías...');
      const response = await fetch('http://10.9.222.35:3000/api/categories');
      console.log('📡 Respuesta recibida:', response.status);
      const result = await response.json();
      console.log('📦 Datos de categorías:', result);
      if (result.success) {
        setCategories(result.data);
        console.log('✅ Categorías cargadas:', result.data);
      } else {
        console.log('❌ Error en respuesta:', result.message);
        Alert.alert('Error', result.message || 'Error al cargar categorías');
      }
    } catch (error) {
      console.log('❌ Error de conexión:', error);
      Alert.alert('Error', 'Error de conexión al cargar categorías. Verifica que el backend esté ejecutándose.');
    }
  };

  const handleGoToInventory = () => {
    setCurrentScreen('inventory');
    loadInventoryStats();
  };

  const handleSaveProduct = async () => {
    if (!productData.name.trim()) {
      Alert.alert('Error', 'El nombre del producto es requerido');
      return;
    }
    if (!productData.price.trim()) {
      Alert.alert('Error', 'El precio es requerido');
      return;
    }
    if (!productData.stock.trim()) {
      Alert.alert('Error', 'El stock es requerido');
      return;
    }
    if (!productData.category_id) {
      Alert.alert('Error', 'La categoría es requerida');
      return;
    }

    try {
      console.log('🔄 Enviando producto:', productData);
      const productPayload = {
        name: productData.name.trim(),
        description: productData.description.trim() || null,
        price: parseFloat(productData.price),
        stock: parseInt(productData.stock),
        category_id: parseInt(productData.category_id),
        sku: productData.sku.trim() || null,
      };
      console.log('📦 Payload del producto:', productPayload);
      
      const response = await fetch('http://10.9.222.35:3000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productPayload),
      });
      
      console.log('📡 Respuesta del servidor:', response.status);

      const result = await response.json();

      if (result.success) {
        Alert.alert(
          '¡Éxito!',
          'Producto creado correctamente',
          [
            {
              text: 'OK',
              onPress: () => {
                setProductData({
                  name: '',
                  description: '',
                  price: '',
                  stock: '',
                  category_id: '',
                  sku: '',
                });
                setCurrentScreen('inventory');
                loadInventoryStats(); // Actualizar estadísticas
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Error al crear producto');
      }
    } catch (error) {
      Alert.alert('Error', 'Error de conexión. Verifica que el backend esté ejecutándose.');
    }
  };

  const handleBackToInventory = () => {
    setCurrentScreen('inventory');
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setProductData({
      name: product.name,
      description: product.description || '',
      price: product.price.toString(),
      stock: product.stock.toString(),
      category_id: product.category_id.toString(),
      sku: product.sku || '',
    });
    loadCategories(); // Cargar categorías para el selector
    setCurrentScreen('editProduct');
  };

  const handleDeleteProduct = async (productId) => {
    Alert.alert(
      'Confirmar Eliminación',
      '¿Estás seguro de que quieres eliminar este producto?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('🗑️ Eliminando producto:', productId);
              const response = await fetch(`http://10.9.222.35:3000/api/products/${productId}`, {
                method: 'DELETE',
              });
              console.log('📡 Respuesta de eliminación:', response.status);
              const result = await response.json();
              console.log('📦 Resultado de eliminación:', result);

              if (result.success) {
                Alert.alert('¡Éxito!', 'Producto eliminado correctamente');
                loadProducts(); // Recargar la lista
                loadInventoryStats(); // Actualizar estadísticas
              } else {
                Alert.alert('Error', result.message || 'Error al eliminar producto');
              }
            } catch (error) {
              console.log('❌ Error eliminando producto:', error);
              Alert.alert('Error', 'Error de conexión al eliminar producto');
            }
          },
        },
      ]
    );
  };

  const handleUpdateProduct = async () => {
    if (!productData.name.trim()) {
      Alert.alert('Error', 'El nombre del producto es requerido');
      return;
    }
    if (!productData.price.trim()) {
      Alert.alert('Error', 'El precio es requerido');
      return;
    }
    if (!productData.stock.trim()) {
      Alert.alert('Error', 'El stock es requerido');
      return;
    }
    if (!productData.category_id) {
      Alert.alert('Error', 'La categoría es requerida');
      return;
    }

    try {
      console.log('🔄 Actualizando producto:', editingProduct.id);
      const productPayload = {
        name: productData.name.trim(),
        description: productData.description.trim() || null,
        price: parseFloat(productData.price),
        stock: parseInt(productData.stock),
        category_id: parseInt(productData.category_id),
        sku: productData.sku.trim() || null,
      };
      console.log('📦 Payload de actualización:', productPayload);
      
      const response = await fetch(`http://10.9.222.35:3000/api/products/${editingProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productPayload),
      });
      
      console.log('📡 Respuesta de actualización:', response.status);
      const result = await response.json();
      console.log('📦 Resultado de actualización:', result);

      if (result.success) {
        Alert.alert(
          '¡Éxito!',
          'Producto actualizado correctamente',
          [
            {
              text: 'OK',
              onPress: () => {
                setProductData({
                  name: '',
                  description: '',
                  price: '',
                  stock: '',
                  category_id: '',
                  sku: '',
                });
                setEditingProduct(null);
                setCurrentScreen('productsList');
                loadProducts(); // Recargar la lista
                loadInventoryStats(); // Actualizar estadísticas
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Error al actualizar producto');
      }
    } catch (error) {
      console.log('❌ Error actualizando producto:', error);
      Alert.alert('Error', 'Error de conexión al actualizar producto');
    }
  };

  const handleGoToProductsList = () => {
    setCurrentScreen('productsList');
    loadProducts();
  };

  const handleGoToUpdateStock = () => {
    setCurrentScreen('updateStock');
    loadProducts();
  };

  const handleStockMovement = async () => {
    if (!stockUpdateData.product_id) {
      Alert.alert('Error', 'Debes seleccionar un producto');
      return;
    }
    if (!stockUpdateData.quantity.trim()) {
      Alert.alert('Error', 'La cantidad es requerida');
      return;
    }
    if (!stockUpdateData.reason.trim()) {
      Alert.alert('Error', 'La razón del movimiento es requerida');
      return;
    }

    const quantity = parseInt(stockUpdateData.quantity);
    if (isNaN(quantity) || quantity <= 0) {
      Alert.alert('Error', 'La cantidad debe ser un número mayor a 0');
      return;
    }

    try {
      console.log('🔄 Registrando movimiento de stock:', stockUpdateData);
      
      const response = await fetch('http://10.9.222.35:3000/api/inventory/movements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product_id: parseInt(stockUpdateData.product_id),
          movement_type: stockUpdateData.movement_type,
          quantity: quantity,
          reason: stockUpdateData.reason.trim(),
        }),
      });
      
      console.log('📡 Respuesta del servidor:', response.status);
      const result = await response.json();
      console.log('📦 Resultado:', result);

      if (result.success) {
        Alert.alert(
          '¡Éxito!',
          'Movimiento de stock registrado correctamente',
          [
            {
              text: 'OK',
              onPress: () => {
                setStockUpdateData({
                  product_id: '',
                  movement_type: 'entry',
                  quantity: '',
                  reason: '',
                });
                setCurrentScreen('inventory');
                loadInventoryStats(); // Actualizar estadísticas
                loadProducts(); // Actualizar lista de productos
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Error al registrar movimiento de stock');
      }
    } catch (error) {
      console.log('❌ Error registrando movimiento:', error);
      Alert.alert('Error', 'Error de conexión al registrar movimiento de stock');
    }
  };

  const handleGoToCategories = () => {
    setCurrentScreen('categories');
    loadCategories();
  };

  const handleGoToProducts = () => {
    setCurrentScreen('products');
    loadProducts();
  };

  const handleGoToProfile = () => {
    setCurrentScreen('profile');
  };

  const handleGoToEditProfile = () => {
    setEditProfileData({
      name: userProfile.name,
      email: userProfile.email,
    });
    setCurrentScreen('editProfile');
  };

  const handleGoToChangePassword = () => {
    setChangePasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
    setCurrentScreen('changePassword');
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleChangePassword = async () => {
    if (!changePasswordData.currentPassword.trim()) {
      Alert.alert('Error', 'La contraseña actual es requerida');
      return;
    }

    if (!changePasswordData.newPassword.trim()) {
      Alert.alert('Error', 'La nueva contraseña es requerida');
      return;
    }

    if (changePasswordData.newPassword.length < 6) {
      Alert.alert('Error', 'La nueva contraseña debe tener al menos 6 caracteres');
      return;
    }

    if (changePasswordData.newPassword !== changePasswordData.confirmPassword) {
      Alert.alert('Error', 'Las contraseñas nuevas no coinciden');
      return;
    }

    if (changePasswordData.currentPassword === changePasswordData.newPassword) {
      Alert.alert('Error', 'La nueva contraseña debe ser diferente a la actual');
      return;
    }

    try {
      console.log('🔄 Cambiando contraseña...');
      
      const response = await fetch('http://10.9.222.35:3000/api/users/change-password', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentPassword: changePasswordData.currentPassword,
          newPassword: changePasswordData.newPassword,
        }),
      });
      
      console.log('📡 Respuesta de cambio de contraseña:', response.status);
      const result = await response.json();
      console.log('📦 Resultado de cambio de contraseña:', result);

      if (result.success) {
        Alert.alert(
          '¡Éxito!',
          'Contraseña cambiada correctamente',
          [
            {
              text: 'OK',
              onPress: () => {
                setChangePasswordData({
                  currentPassword: '',
                  newPassword: '',
                  confirmPassword: '',
                });
                setCurrentScreen('profile');
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Error al cambiar contraseña');
      }
    } catch (error) {
      console.log('❌ Error cambiando contraseña:', error);
      Alert.alert('Error', 'Error de conexión al cambiar contraseña');
    }
  };

  const handleUpdateProfile = async () => {
    if (!editProfileData.name.trim()) {
      Alert.alert('Error', 'El nombre es requerido');
      return;
    }

    if (!editProfileData.email.trim()) {
      Alert.alert('Error', 'El email es requerido');
      return;
    }

    // Validación básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editProfileData.email)) {
      Alert.alert('Error', 'Por favor ingresa un email válido');
      return;
    }

    try {
      console.log('🔄 Actualizando perfil:', editProfileData);
      
      const response = await fetch('http://10.9.222.35:3000/api/users/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: editProfileData.name.trim(),
          email: editProfileData.email.trim(),
        }),
      });
      
      console.log('📡 Respuesta de actualización:', response.status);
      const result = await response.json();
      console.log('📦 Resultado de actualización:', result);

      if (result.success) {
        // Actualizar el estado local del perfil
        setUserProfile({
          ...userProfile,
          name: editProfileData.name.trim(),
          email: editProfileData.email.trim(),
        });

        Alert.alert(
          '¡Éxito!',
          'Perfil actualizado correctamente',
          [
            {
              text: 'OK',
              onPress: () => {
                setCurrentScreen('profile');
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Error al actualizar perfil');
      }
    } catch (error) {
      console.log('❌ Error actualizando perfil:', error);
      Alert.alert('Error', 'Error de conexión al actualizar perfil');
    }
  };

  const handleSaveCategory = async () => {
    if (!categoryData.name.trim()) {
      Alert.alert('Error', 'El nombre de la categoría es requerido');
      return;
    }

    try {
      console.log('🔄 Guardando categoría:', categoryData);
      
      const response = await fetch('http://10.9.222.35:3000/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: categoryData.name.trim(),
          description: categoryData.description.trim() || null,
        }),
      });
      
      console.log('📡 Respuesta del servidor:', response.status);
      const result = await response.json();
      console.log('📦 Resultado:', result);

      if (result.success) {
        Alert.alert(
          '¡Éxito!',
          'Categoría creada correctamente',
          [
            {
              text: 'OK',
              onPress: () => {
                setCategoryData({
                  name: '',
                  description: '',
                });
                setCurrentScreen('categories');
                loadCategories(); // Recargar la lista
                loadInventoryStats(); // Actualizar estadísticas
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Error al crear categoría');
      }
    } catch (error) {
      console.log('❌ Error guardando categoría:', error);
      Alert.alert('Error', 'Error de conexión al crear categoría');
    }
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setCategoryData({
      name: category.name,
      description: category.description || '',
    });
    setCurrentScreen('editCategory');
  };

  const handleDeleteCategory = async (categoryId) => {
    Alert.alert(
      'Confirmar Eliminación',
      '¿Estás seguro de que quieres eliminar esta categoría? Los productos asociados no se eliminarán.',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('🗑️ Eliminando categoría:', categoryId);
              const response = await fetch(`http://10.9.222.35:3000/api/categories/${categoryId}`, {
                method: 'DELETE',
              });
              console.log('📡 Respuesta de eliminación:', response.status);
              const result = await response.json();
              console.log('📦 Resultado de eliminación:', result);

              if (result.success) {
                Alert.alert('¡Éxito!', 'Categoría eliminada correctamente');
                loadCategories(); // Recargar la lista
                loadInventoryStats(); // Actualizar estadísticas
              } else {
                Alert.alert('Error', result.message || 'Error al eliminar categoría');
              }
            } catch (error) {
              console.log('❌ Error eliminando categoría:', error);
              Alert.alert('Error', 'Error de conexión al eliminar categoría');
            }
          },
        },
      ]
    );
  };

  const handleUpdateCategory = async () => {
    if (!categoryData.name.trim()) {
      Alert.alert('Error', 'El nombre de la categoría es requerido');
      return;
    }

    try {
      console.log('🔄 Actualizando categoría:', editingCategory.id);
      
      const response = await fetch(`http://10.9.222.35:3000/api/categories/${editingCategory.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: categoryData.name.trim(),
          description: categoryData.description.trim() || null,
        }),
      });
      
      console.log('📡 Respuesta de actualización:', response.status);
      const result = await response.json();
      console.log('📦 Resultado de actualización:', result);

      if (result.success) {
        Alert.alert(
          '¡Éxito!',
          'Categoría actualizada correctamente',
          [
            {
              text: 'OK',
              onPress: () => {
                setCategoryData({
                  name: '',
                  description: '',
                });
                setEditingCategory(null);
                setCurrentScreen('categories');
                loadCategories(); // Recargar la lista
                loadInventoryStats(); // Actualizar estadísticas
              }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Error al actualizar categoría');
      }
    } catch (error) {
      console.log('❌ Error actualizando categoría:', error);
      Alert.alert('Error', 'Error de conexión al actualizar categoría');
    }
  };

  const loadClients = async () => {
    try {
      const response = await fetch('http://10.9.222.35:3000/api/clients');
      const result = await response.json();
      if (result.success) {
        setClients(result.data);
      }
    } catch (error) {
      Alert.alert('Error', 'Error al cargar clientes');
    }
  };

  const handleEditClient = (client) => {
    setEditingClient(client);
    setClientData({
      name: client.name,
      lastname: client.lastname,
      email: client.email || '',
      phone: client.phone || '',
      address: client.address || '',
    });
    setCurrentScreen('editClient');
  };

  const handleDeleteClient = (client) => {
    Alert.alert(
      'Confirmar Eliminación',
      `¿Estás seguro de que quieres eliminar a ${client.name} ${client.lastname}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await fetch(`http://10.9.222.35:3000/api/clients/${client.id}`, {
                method: 'DELETE',
              });
              const result = await response.json();
                      if (result.success) {
                        Alert.alert('Éxito', 'Cliente eliminado correctamente');
                        loadClients(); // Recargar la lista
                        loadClientStats(); // Actualizar estadísticas
                      } else {
                Alert.alert('Error', result.message || 'Error al eliminar cliente');
              }
            } catch (error) {
              Alert.alert('Error', 'Error de conexión');
            }
          }
        }
      ]
    );
  };

  const handleUpdateClient = async () => {
    if (!clientData.name.trim()) {
      Alert.alert('Error', 'El nombre es requerido');
      return;
    }
    if (!clientData.lastname.trim()) {
      Alert.alert('Error', 'El apellido es requerido');
      return;
    }

    try {
      const response = await fetch(`http://10.9.222.35:3000/api/clients/${editingClient.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(clientData),
      });

      const result = await response.json();

      if (result.success) {
        Alert.alert(
          '¡Éxito!',
          'Cliente actualizado correctamente',
          [
            {
              text: 'OK',
              onPress: () => {
                setEditingClient(null);
                setClientData({
                  name: '',
                  lastname: '',
                  email: '',
                  phone: '',
                  address: '',
                });
                        setCurrentScreen('clientsList');
                        loadClients();
                        loadClientStats(); // Actualizar estadísticas
                      }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Error al actualizar cliente');
      }
    } catch (error) {
      Alert.alert('Error', 'Error de conexión');
    }
  };

  const handleSaveClient = async () => {
    if (!clientData.name.trim()) {
      Alert.alert('Error', 'El nombre es requerido');
      return;
    }
    if (!clientData.lastname.trim()) {
      Alert.alert('Error', 'El apellido es requerido');
      return;
    }
    if (!clientData.email.trim()) {
      Alert.alert('Error', 'El email es requerido');
      return;
    }
    if (!clientData.phone.trim()) {
      Alert.alert('Error', 'El teléfono es requerido');
      return;
    }
    if (!clientData.address.trim()) {
      Alert.alert('Error', 'La dirección es requerida');
      return;
    }

    try {
      const response = await fetch('http://10.9.222.35:3000/api/clients/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(clientData),
      });

      const result = await response.json();

      if (result.success) {
        Alert.alert(
          '¡Éxito!',
          'Cliente creado correctamente',
          [
            {
              text: 'OK',
                      onPress: () => {
                        setClientData({
                          name: '',
                          lastname: '',
                          email: '',
                          phone: '',
                          address: '',
                        });
                        setCurrentScreen('clients');
                        loadClientStats(); // Actualizar estadísticas
                      }
            }
          ]
        );
      } else {
        Alert.alert('Error', result.message || 'Error al crear cliente');
      }
    } catch (error) {
      Alert.alert('Error', 'Error de conexión. Verifica que el backend esté ejecutándose.');
    }
  };

  if (currentScreen === 'register') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView 
          style={{ flex: 1, backgroundColor: currentColors.background }}
          contentContainerStyle={{ padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
        <TouchableOpacity 
          style={{
            backgroundColor: currentColors.primary,
            padding: 10,
            borderRadius: 5,
            marginBottom: 20,
            width: 100,
          }}
          onPress={handleBackToLogin}
        >
          <Text style={{
            color: currentColors.headerText,
            fontWeight: 'bold',
            textAlign: 'center',
          }}>
            ← Volver
          </Text>
        </TouchableOpacity>

        <Text style={{
          fontSize: 24,
          fontWeight: 'bold',
          color: currentColors.text,
          marginBottom: 20,
          textAlign: 'center',
        }}>
          Crear Cuenta
        </Text>

        <TextInput
          style={{
            borderWidth: 1,
            borderColor: currentColors.border,
            borderRadius: 5,
            padding: 10,
            marginBottom: 15,
            fontSize: 16,
            backgroundColor: currentColors.inputBackground,
            color: currentColors.text,
          }}
          placeholder="Nombre"
          placeholderTextColor={currentColors.textSecondary}
          value={registerData.name}
          onChangeText={(text) => setRegisterData({...registerData, name: text})}
        />

        <TextInput
          style={{
            borderWidth: 1,
            borderColor: currentColors.border,
            borderRadius: 5,
            padding: 10,
            marginBottom: 15,
            fontSize: 16,
            backgroundColor: currentColors.inputBackground,
            color: currentColors.text,
          }}
          placeholder="Apellido"
          placeholderTextColor={currentColors.textSecondary}
          value={registerData.lastname}
          onChangeText={(text) => setRegisterData({...registerData, lastname: text})}
        />

        <TextInput
          style={{
            borderWidth: 1,
            borderColor: currentColors.border,
            borderRadius: 5,
            padding: 10,
            marginBottom: 15,
            fontSize: 16,
            backgroundColor: currentColors.inputBackground,
            color: currentColors.text,
          }}
          placeholder="Email"
          placeholderTextColor={currentColors.textSecondary}
          keyboardType="email-address"
          value={registerData.email}
          onChangeText={(text) => setRegisterData({...registerData, email: text})}
        />

        <TextInput
          style={{
            borderWidth: 1,
            borderColor: currentColors.border,
            borderRadius: 5,
            padding: 10,
            marginBottom: 15,
            fontSize: 16,
            backgroundColor: currentColors.inputBackground,
            color: currentColors.text,
          }}
          placeholder="Teléfono"
          placeholderTextColor={currentColors.textSecondary}
          keyboardType="numeric"
          value={registerData.phone}
          onChangeText={(text) => setRegisterData({...registerData, phone: text})}
        />

        <TextInput
          style={{
            borderWidth: 1,
            borderColor: currentColors.border,
            borderRadius: 5,
            padding: 10,
            marginBottom: 15,
            fontSize: 16,
            backgroundColor: currentColors.inputBackground,
            color: currentColors.text,
          }}
          placeholder="Contraseña"
          placeholderTextColor={currentColors.textSecondary}
          secureTextEntry
          value={registerData.password}
          onChangeText={(text) => setRegisterData({...registerData, password: text})}
        />

        <TextInput
          style={{
            borderWidth: 1,
            borderColor: currentColors.border,
            borderRadius: 5,
            padding: 10,
            marginBottom: 15,
            fontSize: 16,
            backgroundColor: currentColors.inputBackground,
            color: currentColors.text,
          }}
          placeholder="Confirmar Contraseña"
          placeholderTextColor={currentColors.textSecondary}
          secureTextEntry
          value={registerData.confirmPassword}
          onChangeText={(text) => setRegisterData({...registerData, confirmPassword: text})}
        />

        <TouchableOpacity 
          style={{
            backgroundColor: currentColors.primary,
            padding: 15,
            borderRadius: 5,
            alignItems: 'center',
            marginTop: 20,
          }}
          onPress={handleCreateAccount}
        >
          <Text style={{
            color: currentColors.headerText,
            fontSize: 16,
            fontWeight: 'bold',
          }}>
            Crear Cuenta
          </Text>
        </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  if (currentScreen === 'dashboard') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: currentColors.background,
        padding: 20,
      }}>
        <View style={{
          backgroundColor: currentColors.primary,
          padding: 20,
          borderRadius: 10,
          marginBottom: 20,
          alignItems: 'center',
        }}>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            FitGoDelivery - Dashboard
          </Text>
        </View>

        <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}>
          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              width: '48%',
              marginBottom: 15,
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
            onPress={handleGoToClients}
          >
            <Text style={{
              fontSize: 40,
              marginBottom: 10,
            }}>
              👥
            </Text>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: currentColors.text,
              textAlign: 'center',
            }}>
              Clientes
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              width: '48%',
              marginBottom: 15,
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
            onPress={handleGoToInventory}
          >
            <Text style={{
              fontSize: 40,
              marginBottom: 10,
            }}>
              📦
            </Text>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: currentColors.text,
              textAlign: 'center',
            }}>
              Inventario
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              width: '48%',
              marginBottom: 15,
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
            onPress={handleGoToProducts}
          >
            <Text style={{
              fontSize: 40,
              marginBottom: 10,
            }}>
              🛍️
            </Text>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: currentColors.text,
              textAlign: 'center',
            }}>
              Productos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              width: '48%',
              marginBottom: 15,
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
            onPress={handleGoToProfile}
          >
            <Text style={{
              fontSize: 40,
              marginBottom: 10,
            }}>
              👤
            </Text>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              color: currentColors.text,
              textAlign: 'center',
            }}>
              Perfil
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{
          backgroundColor: currentColors.cardBackground,
          padding: 15,
          borderRadius: 10,
          marginTop: 20,
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: currentColors.text,
            marginBottom: 10,
          }}>
            Bienvenido: {email}
          </Text>
          <Text style={{
            fontSize: 14,
            color: currentColors.textSecondary,
          }}>
            Sistema de Gestión de Clientes e Inventario 
          </Text>
        </View>

        <TouchableOpacity 
          style={{
            backgroundColor: currentColors.primary,
            padding: 15,
            borderRadius: 10,
            alignItems: 'center',
            marginTop: 20,
          }}
          onPress={handleLogout}
        >
          <Text style={{
            color: currentColors.headerText,
            fontSize: 16,
            fontWeight: 'bold',
          }}>
            Cerrar Sesión
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (currentScreen === 'clients') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: currentColors.background,
      }}>
        <View style={{
          backgroundColor: currentColors.primary,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={handleBackToDashboard}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Clientes
          </Text>
        </View>

        <View style={{
          flex: 1,
          padding: 20,
        }}>
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: currentColors.primary,
            marginBottom: 10,
          }}>
            Gestionar Clientes
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: currentColors.text,
            marginBottom: 30,
          }}>
            Aquí podrás agregar, editar y gestionar todos tus clientes.
          </Text>

          <View style={{
            alignItems: 'center',
            marginBottom: 30,
          }}>
            <TouchableOpacity 
              style={{
                backgroundColor: currentColors.primary,
                padding: 15,
                borderRadius: 10,
                flexDirection: 'row',
                alignItems: 'center',
                width: '100%',
                marginBottom: 15,
              }}
              onPress={() => setCurrentScreen('addClient')}
            >
              <Text style={{
                color: currentColors.headerText,
                fontSize: 20,
                marginRight: 10,
              }}>
                +
              </Text>
              <Text style={{
                color: currentColors.headerText,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Agregar Cliente
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: currentColors.primary,
                padding: 15,
                borderRadius: 10,
                flexDirection: 'row',
                alignItems: 'center',
                width: '100%',
                marginBottom: 15,
                opacity: 0.8,
              }}
              onPress={() => {
                loadClients();
                setCurrentScreen('clientsList');
              }}
            >
              <Text style={{
                color: currentColors.headerText,
                fontSize: 20,
                marginRight: 10,
              }}>
                📋
              </Text>
              <Text style={{
                color: currentColors.headerText,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Ver Lista de Clientes
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: currentColors.primary,
                padding: 15,
                borderRadius: 10,
                flexDirection: 'row',
                alignItems: 'center',
                width: '100%',
                opacity: 0.8,
              }}
              onPress={() => setCurrentScreen('searchClient')}
            >
              <Text style={{
                color: currentColors.headerText,
                fontSize: 20,
                marginRight: 10,
              }}>
                🔍
              </Text>
              <Text style={{
                color: currentColors.headerText,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Buscar Cliente
              </Text>
            </TouchableOpacity>
          </View>

          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 'auto',
          }}>
            <View style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              alignItems: 'center',
              flex: 1,
              marginRight: 10,
            }}>
              <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: currentColors.primary,
                marginBottom: 5,
              }}>
                {clientStats.total}
              </Text>
              <Text style={{
                fontSize: 14,
                color: currentColors.text,
                textAlign: 'center',
              }}>
                Total Clientes
              </Text>
            </View>

            <View style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              alignItems: 'center',
              flex: 1,
              marginLeft: 10,
            }}>
              <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: currentColors.primary,
                marginBottom: 5,
              }}>
                {clientStats.active}
              </Text>
              <Text style={{
                fontSize: 14,
                color: currentColors.text,
                textAlign: 'center',
              }}>
                Clientes Activos
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  }

  if (currentScreen === 'addClient') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{
          flex: 1,
          backgroundColor: currentColors.background,
        }}>
        <View style={{
          backgroundColor: currentColors.primary,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={handleBackToClients}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Agregar Cliente
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: currentColors.primary,
            marginBottom: 10,
          }}>
            Nuevo Cliente
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: currentColors.text,
            marginBottom: 20,
          }}>
            Completa todos los campos para agregar un nuevo cliente.
          </Text>

          <View style={{
            marginBottom: 15,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
              color: currentColors.text,
            }}>
              Nombre *
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: currentColors.border,
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: currentColors.inputBackground,
                color: currentColors.text,
              }}
              value={clientData.name}
              onChangeText={(text) => setClientData({...clientData, name: text})}
              placeholder="Ingrese el nombre"
              placeholderTextColor={currentColors.textSecondary}
            />
          </View>

          <View style={{
            marginBottom: 15,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
              color: currentColors.text,
            }}>
              Apellido *
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: currentColors.border,
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: currentColors.inputBackground,
                color: currentColors.text,
              }}
              value={clientData.lastname}
              onChangeText={(text) => setClientData({...clientData, lastname: text})}
              placeholder="Ingrese el apellido"
              placeholderTextColor={currentColors.textSecondary}
            />
          </View>

          <View style={{
            marginBottom: 15,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
              color: currentColors.text,
            }}>
              Email *
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: currentColors.border,
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: currentColors.inputBackground,
                color: currentColors.text,
              }}
              value={clientData.email}
              onChangeText={(text) => setClientData({...clientData, email: text})}
              placeholder="Ingrese el email"
              placeholderTextColor={currentColors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={{
            marginBottom: 15,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
              color: currentColors.text,
            }}>
              Teléfono *
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: currentColors.border,
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: currentColors.inputBackground,
                color: currentColors.text,
              }}
              value={clientData.phone}
              onChangeText={(text) => setClientData({...clientData, phone: text})}
              placeholder="Ingrese el teléfono"
              placeholderTextColor={currentColors.textSecondary}
              keyboardType="phone-pad"
            />
          </View>

          <View style={{
            marginBottom: 20,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
              color: currentColors.text,
            }}>
              Dirección *
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: currentColors.border,
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: currentColors.inputBackground,
                color: currentColors.text,
                height: 80,
                textAlignVertical: 'top',
              }}
              value={clientData.address}
              onChangeText={(text) => setClientData({...clientData, address: text})}
              placeholder="Ingrese la dirección completa"
              placeholderTextColor={currentColors.textSecondary}
              multiline
              numberOfLines={3}
            />
          </View>

          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.primary,
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginTop: 20,
            }}
            onPress={handleSaveClient}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 18,
              fontWeight: 'bold',
            }}>
              Guardar Cliente
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.buttonSecondary,
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={handleBackToClients}
          >
            <Text style={{
              color: currentColors.buttonSecondaryText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              Cancelar
            </Text>
          </TouchableOpacity>
        </ScrollView>
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (currentScreen === 'clientsList') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: currentColors.background,
      }}>
        <View style={{
          backgroundColor: currentColors.primary,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={handleBackToClients}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Lista de Clientes
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
          showsVerticalScrollIndicator={true}
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: currentColors.primary,
            marginBottom: 20,
          }}>
            Clientes Registrados
          </Text>

          {clients.length === 0 ? (
            <View style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: 300,
            }}>
              <Text style={{
                fontSize: 18,
                color: currentColors.textSecondary,
                textAlign: 'center',
              }}>
                No hay clientes registrados
              </Text>
            </View>
          ) : (
            <View>
              {clients.map((client, index) => (
                <View key={client.id} style={{
                  backgroundColor: currentColors.cardBackground,
                  padding: 15,
                  borderRadius: 10,
                  marginBottom: 15,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                }}>
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  }}>
                    <View style={{
                      flex: 1,
                    }}>
                      <Text style={{
                        fontSize: 18,
                        fontWeight: 'bold',
                        color: currentColors.text,
                        marginBottom: 5,
                      }}>
                        {client.name} {client.lastname}
                      </Text>
                      
                      {client.email && (
                        <Text style={{
                          fontSize: 14,
                          color: currentColors.textSecondary,
                          marginBottom: 3,
                        }}>
                          📧 {client.email}
                        </Text>
                      )}
                      
                      {client.phone && (
                        <Text style={{
                          fontSize: 14,
                          color: currentColors.textSecondary,
                          marginBottom: 3,
                        }}>
                          📞 {client.phone}
                        </Text>
                      )}
                      
                      {client.address && (
                        <Text style={{
                          fontSize: 14,
                          color: currentColors.textSecondary,
                        }}>
                          📍 {client.address}
                        </Text>
                      )}
                    </View>

                    <View style={{
                      flexDirection: 'row',
                    }}>
                      <TouchableOpacity 
                        style={{
                          backgroundColor: currentColors.primary,
                          padding: 8,
                          borderRadius: 5,
                          marginRight: 10,
                        }}
                        onPress={() => handleEditClient(client)}
                      >
                        <Text style={{
                          color: currentColors.headerText,
                          fontSize: 12,
                          fontWeight: 'bold',
                        }}>
                          Editar
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity 
                        style={{
                          backgroundColor: '#ff3535ff',
                          padding: 8,
                          borderRadius: 5,
                        }}
                        onPress={() => handleDeleteClient(client)}
                      >
                        <Text style={{
                          color: currentColors.headerText,
                          fontSize: 12,
                          fontWeight: 'bold',
                        }}>
                          Eliminar
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
    );
  }

  if (currentScreen === 'editClient') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{
          flex: 1,
          backgroundColor: '#f5f5f5',
        }}>
        <View style={{
          backgroundColor: '#18ba31ff',
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={() => setCurrentScreen('clientsList')}
          >
            <Text style={{
              color: 'white',
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: 'white',
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Editar Cliente
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#18ba31ff',
            marginBottom: 10,
          }}>
            Editar Cliente
          </Text>
          
          <Text style={{
            fontSize: 16,
                  color: currentColors.text,
            marginBottom: 20,
          }}>
            Modifica los datos del cliente.
          </Text>

          <View style={{
            marginBottom: 15,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
                  color: currentColors.text,
            }}>
              Nombre *
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
              }}
              value={clientData.name}
              onChangeText={(text) => setClientData({...clientData, name: text})}
              placeholder="Ingrese el nombre"
            />
          </View>

          <View style={{
            marginBottom: 15,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
                  color: currentColors.text,
            }}>
              Apellido *
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
              }}
              value={clientData.lastname}
              onChangeText={(text) => setClientData({...clientData, lastname: text})}
              placeholder="Ingrese el apellido"
            />
          </View>

          <View style={{
            marginBottom: 15,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
                  color: currentColors.text,
            }}>
              Email
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
              }}
              value={clientData.email}
              onChangeText={(text) => setClientData({...clientData, email: text})}
              placeholder="Ingrese el email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={{
            marginBottom: 15,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
                  color: currentColors.text,
            }}>
              Teléfono
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
              }}
              value={clientData.phone}
              onChangeText={(text) => setClientData({...clientData, phone: text})}
              placeholder="Ingrese el teléfono"
              keyboardType="phone-pad"
            />
          </View>

          <View style={{
            marginBottom: 20,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
                  color: currentColors.text,
            }}>
              Dirección
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
                height: 80,
                textAlignVertical: 'top',
              }}
              value={clientData.address}
              onChangeText={(text) => setClientData({...clientData, address: text})}
              placeholder="Ingrese la dirección completa"
              multiline
              numberOfLines={3}
            />
          </View>

          <TouchableOpacity 
            style={{
              backgroundColor: '#18ba31ff',
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginTop: 20,
            }}
            onPress={handleUpdateClient}
          >
            <Text style={{
              color: 'white',
              fontSize: 18,
              fontWeight: 'bold',
            }}>
              Actualizar Cliente
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{
              backgroundColor: '#ccc',
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={() => setCurrentScreen('clientsList')}
          >
            <Text style={{
                  color: currentColors.text,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              Cancelar
            </Text>
          </TouchableOpacity>
        </ScrollView>
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (currentScreen === 'searchClient') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{
          flex: 1,
          backgroundColor: currentColors.background,
        }}>
          <View style={{
            backgroundColor: currentColors.primary,
            paddingTop: 50,
            paddingBottom: 20,
            paddingHorizontal: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TouchableOpacity 
              style={{
                marginRight: 15,
              }}
              onPress={handleBackToClients}
            >
              <Text style={{
                color: currentColors.headerText,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                ← Volver
              </Text>
            </TouchableOpacity>
            <Text style={{
              color: currentColors.headerText,
              fontSize: 20,
              fontWeight: 'bold',
            }}>
              Buscar Cliente
            </Text>
          </View>

          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: currentColors.primary,
              marginBottom: 10,
            }}>
              Filtros de Búsqueda
            </Text>
            
            <Text style={{
              fontSize: 16,
                  color: currentColors.text,
              marginBottom: 20,
            }}>
              Completa uno o más campos para buscar clientes. La búsqueda es flexible y encontrará coincidencias parciales.
            </Text>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Nombre
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={searchFilters.name}
                onChangeText={(text) => setSearchFilters({...searchFilters, name: text})}
                placeholder="Buscar por nombre (ej: Juan, María)"
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Apellido
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={searchFilters.lastname}
                onChangeText={(text) => setSearchFilters({...searchFilters, lastname: text})}
                placeholder="Buscar por apellido (ej: García, López)"
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Email
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={searchFilters.email}
                onChangeText={(text) => setSearchFilters({...searchFilters, email: text})}
                placeholder="Buscar por email (ej: juan@email.com)"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Teléfono
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={searchFilters.phone}
                onChangeText={(text) => setSearchFilters({...searchFilters, phone: text})}
                placeholder="Buscar por teléfono (ej: 3001234567)"
                keyboardType="phone-pad"
              />
            </View>

            <TouchableOpacity 
              style={{
                backgroundColor: '#07ba51ff',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginBottom: 10,
              }}
              onPress={handleSearchClients}
            >
              <Text style={{
                color: 'white',
                fontSize: 18,
                fontWeight: 'bold',
              }}>
                🔍 Buscar Clientes
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: '#ccc',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginBottom: 10,
              }}
              onPress={handleClearSearch}
            >
              <Text style={{
                color: currentColors.text,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                🗑️ Limpiar Filtros
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: '#666',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
              }}
              onPress={handleBackToClients}
            >
              <Text style={{
                color: 'white',
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (currentScreen === 'searchResults') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: '#f5f5f5',
      }}>
        <View style={{
          backgroundColor: '#18ba31ff',
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={() => setCurrentScreen('searchClient')}
          >
            <Text style={{
              color: 'white',
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: 'white',
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Resultados de Búsqueda
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
          showsVerticalScrollIndicator={true}
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: '#18ba31ff',
            marginBottom: 10,
          }}>
            Clientes Encontrados
          </Text>

          <Text style={{
            fontSize: 16,
            color: '#666',
            marginBottom: 20,
          }}>
            {searchResults.length} cliente(s) encontrado(s)
          </Text>

          {searchResults.length === 0 ? (
            <View style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: 300,
            }}>
              <Text style={{
                fontSize: 18,
                color: '#666',
                textAlign: 'center',
              }}>
                No se encontraron clientes con los filtros especificados
              </Text>
            </View>
          ) : (
            <View>
              {searchResults.map((client, index) => (
                <View key={client.id} style={{
                  backgroundColor: 'white',
                  padding: 15,
                  borderRadius: 10,
                  marginBottom: 15,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                }}>
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  }}>
                    <View style={{
                      flex: 1,
                    }}>
                      <Text style={{
                        fontSize: 18,
                        fontWeight: 'bold',
                        color: currentColors.text,
                        marginBottom: 5,
                      }}>
                        {client.name} {client.lastname}
                      </Text>
                      
                      {client.email && (
                        <Text style={{
                          fontSize: 14,
                          color: currentColors.textSecondary,
                          marginBottom: 3,
                        }}>
                          📧 {client.email}
                        </Text>
                      )}
                      
                      {client.phone && (
                        <Text style={{
                          fontSize: 14,
                          color: currentColors.textSecondary,
                          marginBottom: 3,
                        }}>
                          📞 {client.phone}
                        </Text>
                      )}
                      
                      {client.address && (
                        <Text style={{
                          fontSize: 14,
                          color: currentColors.textSecondary,
                        }}>
                          📍 {client.address}
                        </Text>
                      )}
                    </View>

                    <View style={{
                      flexDirection: 'row',
                    }}>
                      <TouchableOpacity 
                        style={{
                          backgroundColor: currentColors.primary,
                          padding: 8,
                          borderRadius: 5,
                          marginRight: 10,
                        }}
                        onPress={() => handleEditClient(client)}
                      >
                        <Text style={{
                          color: currentColors.headerText,
                          fontSize: 12,
                          fontWeight: 'bold',
                        }}>
                          Editar
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity 
                        style={{
                          backgroundColor: '#ff3535ff',
                          padding: 8,
                          borderRadius: 5,
                        }}
                        onPress={() => handleDeleteClient(client)}
                      >
                        <Text style={{
                          color: currentColors.headerText,
                          fontSize: 12,
                          fontWeight: 'bold',
                        }}>
                          Eliminar
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
    );
  }

  if (currentScreen === 'inventory') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: currentColors.background,
      }}>
        <View style={{
          backgroundColor: currentColors.primary,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={handleBackToDashboard}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Inventario
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
          showsVerticalScrollIndicator={true}
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: currentColors.text,
            marginBottom: 10,
          }}>
            Gestionar Inventario
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: currentColors.textSecondary,
            marginBottom: 30,
          }}>
            Controla tu inventario, productos y stock de manera eficiente.
          </Text>

          {/* Botones de Acción */}
          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.primary,
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginBottom: 15,
              flexDirection: 'row',
              width: '100%',
            }}
            onPress={() => {
              loadCategories();
              setCurrentScreen('addProduct');
            }}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 20,
              marginRight: 10,
            }}>
              📦
            </Text>
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              Agregar Producto
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.primary,
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginBottom: 15,
              flexDirection: 'row',
              width: '100%',
              opacity: 0.8,
            }}
            onPress={() => {
              loadProducts();
              setCurrentScreen('productsList');
            }}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 20,
              marginRight: 10,
            }}>
              📋
            </Text>
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              Ver Productos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.primary,
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginBottom: 15,
              flexDirection: 'row',
              width: '100%',
              opacity: 0.8,
            }}
            onPress={handleGoToUpdateStock}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 20,
              marginRight: 10,
            }}>
              📊
            </Text>
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              Actualizar Stock
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{
              backgroundColor: currentColors.primary,
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginBottom: 30,
              flexDirection: 'row',
              width: '100%',
              opacity: 0.8,
            }}
            onPress={handleGoToCategories}
          >
            <Text style={{
              color: 'white',
              fontSize: 20,
              marginRight: 10,
            }}>
              🏷️
            </Text>
            <Text style={{
              color: 'white',
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              Categorías
            </Text>
          </TouchableOpacity>

          {/* Estadísticas */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}>
            <View style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              alignItems: 'center',
              flex: 1,
              marginRight: 10,
            }}>
              <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: currentColors.primary,
                marginBottom: 5,
              }}>
                {inventoryStats.totalProducts}
              </Text>
              <Text style={{
                fontSize: 14,
                color: currentColors.text,
                textAlign: 'center',
              }}>
                Total Productos
              </Text>
            </View>

            <View style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              alignItems: 'center',
              flex: 1,
              marginHorizontal: 5,
            }}>
              <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: currentColors.primary,
                marginBottom: 5,
              }}>
                {inventoryStats.lowStock}
              </Text>
              <Text style={{
                fontSize: 14,
                color: currentColors.text,
                textAlign: 'center',
              }}>
                Stock Bajo
              </Text>
            </View>

            <View style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              alignItems: 'center',
              flex: 1,
              marginLeft: 10,
            }}>
              <Text style={{
                fontSize: 32,
                fontWeight: 'bold',
                color: currentColors.primary,
                marginBottom: 5,
              }}>
                {inventoryStats.categories}
              </Text>
              <Text style={{
                fontSize: 14,
                color: currentColors.text,
                textAlign: 'center',
              }}>
                Categorías
              </Text>
            </View>
          </View>

          {/* Alerta de Stock */}
          <View style={{
            backgroundColor: '#FFF3CD',
            padding: 15,
            borderRadius: 10,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <Text style={{
              fontSize: 20,
              marginRight: 10,
            }}>
              ⚠️
            </Text>
            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                color: currentColors.text,
                marginBottom: 2,
              }}>
                Alertas de Stock
              </Text>
              <Text style={{
                fontSize: 14,
                color: '#666',
              }}>
                {inventoryStats.lowStock === 0 
                  ? 'No hay productos con stock bajo en este momento.'
                  : `${inventoryStats.lowStock} producto(s) con stock bajo.`
                }
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  if (currentScreen === 'productsList') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: currentColors.background,
      }}>
        <View style={{
          backgroundColor: currentColors.primary,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={handleBackToInventory}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Lista de Productos
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: currentColors.primary,
            marginBottom: 10,
          }}>
            Productos en Inventario
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: currentColors.text,
            marginBottom: 20,
          }}>
            Total de productos: {products.length}
          </Text>

          {products.length === 0 ? (
            <View style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              alignItems: 'center',
            }}>
              <Text style={{
                fontSize: 16,
                color: currentColors.textSecondary,
                textAlign: 'center',
              }}>
                No hay productos registrados
              </Text>
            </View>
          ) : (
            products.map((product) => (
              <View key={product.id} style={{
                backgroundColor: currentColors.cardBackground,
                padding: 15,
                borderRadius: 10,
                marginBottom: 15,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 10,
                }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{
                      fontSize: 18,
                      fontWeight: 'bold',
                      color: currentColors.text,
                      marginBottom: 5,
                    }}>
                      {product.name}
                    </Text>
                    {product.sku && (
                      <Text style={{
                        fontSize: 14,
                        color: currentColors.textSecondary,
                        marginBottom: 5,
                      }}>
                        SKU: {product.sku}
                      </Text>
                    )}
                    {product.description && (
                      <Text style={{
                        fontSize: 14,
                        color: currentColors.textSecondary,
                        marginBottom: 5,
                      }}>
                        {product.description}
                      </Text>
                    )}
                  </View>
                  <View style={{
                    alignItems: 'flex-end',
                  }}>
                    <Text style={{
                      fontSize: 16,
                      fontWeight: 'bold',
                      color: currentColors.primary,
                    }}>
                      ${product.price}
                    </Text>
                    <Text style={{
                      fontSize: 14,
                      color: product.stock < 10 ? '#18ba31ff' : '#4CAF50',
                      fontWeight: 'bold',
                    }}>
                      Stock: {product.stock}
                    </Text>
                  </View>
                </View>

                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 10,
                }}>
                  <TouchableOpacity 
                    style={{
                      backgroundColor: '#00C74F',
                      padding: 8,
                      borderRadius: 5,
                      flex: 1,
                      marginRight: 5,
                    }}
                    onPress={() => handleEditProduct(product)}
                  >
                    <Text style={{
                      color: 'white',
                      fontSize: 14,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}>
                      Editar
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={{
                      backgroundColor: '#ff3535ff',
                      padding: 8,
                      borderRadius: 5,
                      flex: 1,
                      marginLeft: 5,
                    }}
                    onPress={() => handleDeleteProduct(product.id)}
                  >
                    <Text style={{
                      color: 'white',
                      fontSize: 14,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}>
                      Eliminar
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    );
  }

  if (currentScreen === 'addProduct') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{
          flex: 1,
          backgroundColor: currentColors.background,
        }}>
          <View style={{
            backgroundColor: currentColors.primary,
            paddingTop: 50,
            paddingBottom: 20,
            paddingHorizontal: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TouchableOpacity 
              style={{
                marginRight: 15,
              }}
              onPress={handleBackToInventory}
            >
              <Text style={{
                color: currentColors.headerText,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                ← Volver
              </Text>
            </TouchableOpacity>
            <Text style={{
              color: currentColors.headerText,
              fontSize: 20,
              fontWeight: 'bold',
            }}>
              Agregar Producto
            </Text>
          </View>

          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: currentColors.primary,
              marginBottom: 10,
            }}>
              Nuevo Producto
            </Text>
            
            <Text style={{
              fontSize: 16,
              color: currentColors.text,
              marginBottom: 20,
            }}>
              Completa todos los campos para agregar un nuevo producto al inventario.
            </Text>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Nombre del Producto *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={productData.name}
                onChangeText={(text) => setProductData({...productData, name: text})}
                placeholder="Ingrese el nombre del producto"
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Descripción
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                  height: 80,
                  textAlignVertical: 'top',
                }}
                value={productData.description}
                onChangeText={(text) => setProductData({...productData, description: text})}
                placeholder="Ingrese una descripción del producto"
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Precio *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={productData.price}
                onChangeText={(text) => setProductData({...productData, price: text})}
                placeholder="Ingrese el precio (ej: 25.99)"
                keyboardType="numeric"
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Stock Inicial *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={productData.stock}
                onChangeText={(text) => setProductData({...productData, stock: text})}
                placeholder="Ingrese la cantidad inicial (ej: 50)"
                keyboardType="numeric"
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Categoría *
              </Text>
              <View style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 8,
                backgroundColor: '#fff',
                padding: 12,
              }}>
                {categories.length === 0 ? (
                  <Text style={{
                    color: '#999',
                    fontSize: 16,
                  }}>
                    Cargando categorías...
                  </Text>
                ) : (
                  <View>
                    {categories.map((category) => (
                      <TouchableOpacity
                        key={category.id}
                        style={{
                          padding: 10,
                          backgroundColor: productData.category_id === category.id.toString() ? '#18ba31ff' : 'transparent',
                          borderRadius: 5,
                          marginBottom: 5,
                        }}
                        onPress={() => setProductData({...productData, category_id: category.id.toString()})}
                      >
                        <Text style={{
                          color: productData.category_id === category.id.toString() ? 'white' : '#333',
                          fontSize: 16,
                          fontWeight: productData.category_id === category.id.toString() ? 'bold' : 'normal',
                        }}>
                          {category.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                SKU (Código de Producto)
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={productData.sku}
                onChangeText={(text) => setProductData({...productData, sku: text})}
                placeholder="Ingrese el código SKU (opcional)"
                autoCapitalize="characters"
              />
            </View>

            <TouchableOpacity 
              style={{
                backgroundColor: '#18ba31ff',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 20,
              }}
              onPress={handleSaveProduct}
            >
              <Text style={{
                color: 'white',
                fontSize: 18,
                fontWeight: 'bold',
              }}>
                Guardar Producto
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: '#ccc',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 10,
              }}
              onPress={handleBackToInventory}
            >
              <Text style={{
                color: currentColors.text,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (currentScreen === 'editProduct') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{
          flex: 1,
          backgroundColor: '#f5f5f5',
        }}>
          <View style={{
            backgroundColor: '#18ba31ff',
            paddingTop: 50,
            paddingBottom: 20,
            paddingHorizontal: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TouchableOpacity 
              style={{
                marginRight: 15,
              }}
              onPress={() => setCurrentScreen('productsList')}
            >
              <Text style={{
                color: 'white',
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                ← Volver
              </Text>
            </TouchableOpacity>
            <Text style={{
              color: 'white',
              fontSize: 20,
              fontWeight: 'bold',
            }}>
              Editar Producto
            </Text>
          </View>

          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#18ba31ff',
              marginBottom: 10,
            }}>
              Editar Producto
            </Text>
            
            <Text style={{
              fontSize: 16,
                  color: currentColors.text,
              marginBottom: 20,
            }}>
              Modifica los datos del producto seleccionado.
            </Text>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Nombre del Producto *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={productData.name}
                onChangeText={(text) => setProductData({...productData, name: text})}
                placeholder="Ingrese el nombre del producto"
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Descripción
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                  height: 80,
                  textAlignVertical: 'top',
                }}
                value={productData.description}
                onChangeText={(text) => setProductData({...productData, description: text})}
                placeholder="Ingrese una descripción del producto"
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Precio *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={productData.price}
                onChangeText={(text) => setProductData({...productData, price: text})}
                placeholder="Ingrese el precio (ej: 25.99)"
                keyboardType="numeric"
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Stock *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={productData.stock}
                onChangeText={(text) => setProductData({...productData, stock: text})}
                placeholder="Ingrese la cantidad (ej: 50)"
                keyboardType="numeric"
              />
            </View>

            <View style={{
              marginBottom: 15,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Categoría *
              </Text>
              <View style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 8,
                backgroundColor: '#fff',
                padding: 12,
              }}>
                {categories.length === 0 ? (
                  <Text style={{
                    color: '#999',
                    fontSize: 16,
                  }}>
                    Cargando categorías...
                  </Text>
                ) : (
                  <View>
                    {categories.map((category) => (
                      <TouchableOpacity
                        key={category.id}
                        style={{
                          padding: 10,
                          backgroundColor: productData.category_id === category.id.toString() ? '#18ba31ff' : 'transparent',
                          borderRadius: 5,
                          marginBottom: 5,
                        }}
                        onPress={() => setProductData({...productData, category_id: category.id.toString()})}
                      >
                        <Text style={{
                          color: productData.category_id === category.id.toString() ? 'white' : '#333',
                          fontSize: 16,
                          fontWeight: productData.category_id === category.id.toString() ? 'bold' : 'normal',
                        }}>
                          {category.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            </View>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                SKU (Código de Producto)
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={productData.sku}
                onChangeText={(text) => setProductData({...productData, sku: text})}
                placeholder="Ingrese el código SKU (opcional)"
                autoCapitalize="characters"
              />
            </View>

            <TouchableOpacity 
              style={{
                backgroundColor: '#18ba31ff',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 20,
              }}
              onPress={handleUpdateProduct}
            >
              <Text style={{
                color: 'white',
                fontSize: 18,
                fontWeight: 'bold',
              }}>
                Actualizar Producto
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: '#ccc',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 10,
              }}
              onPress={() => setCurrentScreen('productsList')}
            >
              <Text style={{
                color: currentColors.text,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (currentScreen === 'updateStock') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: currentColors.background,
      }}>
        <View style={{
          backgroundColor: currentColors.primary,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={handleBackToInventory}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Actualizar Stock
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: currentColors.primary,
            marginBottom: 10,
          }}>
            Movimiento de Stock
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: currentColors.text,
            marginBottom: 20,
          }}>
            Registra entradas o salidas de productos del inventario.
          </Text>

          <View style={{
            marginBottom: 20,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
                  color: currentColors.text,
            }}>
              Producto *
            </Text>
            <View style={{
              borderWidth: 1,
              borderColor: currentColors.border,
              borderRadius: 8,
              backgroundColor: currentColors.inputBackground,
              padding: 12,
            }}>
              {products.length === 0 ? (
                <Text style={{
                  color: currentColors.textSecondary,
                  fontSize: 16,
                }}>
                  Cargando productos...
                </Text>
              ) : (
                <View>
                  {products.map((product) => (
                    <TouchableOpacity
                      key={product.id}
                      style={{
                        padding: 10,
                        backgroundColor: stockUpdateData.product_id === product.id.toString() ? currentColors.primary : 'transparent',
                        borderRadius: 5,
                        marginBottom: 5,
                      }}
                      onPress={() => setStockUpdateData({...stockUpdateData, product_id: product.id.toString()})}
                    >
                      <Text style={{
                        color: stockUpdateData.product_id === product.id.toString() ? currentColors.headerText : currentColors.text,
                        fontSize: 16,
                        fontWeight: stockUpdateData.product_id === product.id.toString() ? 'bold' : 'normal',
                      }}>
                        {product.name} - Stock actual: {product.stock}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          </View>

          <View style={{
            marginBottom: 20,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
                  color: currentColors.text,
            }}>
              Tipo de Movimiento *
            </Text>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  padding: 15,
                  backgroundColor: stockUpdateData.movement_type === 'entry' ? '#4CAF50' : currentColors.inputBackground,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: stockUpdateData.movement_type === 'entry' ? '#4CAF50' : currentColors.border,
                  marginRight: 10,
                  alignItems: 'center',
                }}
                onPress={() => setStockUpdateData({...stockUpdateData, movement_type: 'entry'})}
              >
                <Text style={{
                  color: stockUpdateData.movement_type === 'entry' ? 'white' : currentColors.text,
                  fontSize: 16,
                  fontWeight: 'bold',
                }}>
                  📥 Entrada
                </Text>
                <Text style={{
                  color: stockUpdateData.movement_type === 'entry' ? 'white' : currentColors.textSecondary,
                  fontSize: 12,
                  marginTop: 2,
                }}>
                  Aumentar stock
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={{
                  flex: 1,
                  padding: 15,
                  backgroundColor: stockUpdateData.movement_type === 'exit' ? '#ff4444' : currentColors.inputBackground,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: stockUpdateData.movement_type === 'exit' ? '#18ba31ff' : currentColors.border,
                  marginLeft: 10,
                  alignItems: 'center',
                }}
                onPress={() => setStockUpdateData({...stockUpdateData, movement_type: 'exit'})}
              >
                <Text style={{
                  color: stockUpdateData.movement_type === 'exit' ? 'white' : currentColors.text,
                  fontSize: 16,
                  fontWeight: 'bold',
                }}>
                  📤 Salida
                </Text>
                <Text style={{
                  color: stockUpdateData.movement_type === 'exit' ? 'white' : currentColors.textSecondary,
                  fontSize: 12,
                  marginTop: 2,
                }}>
                  Disminuir stock
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={{
            marginBottom: 20,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
                  color: currentColors.text,
            }}>
              Cantidad *
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
              }}
              value={stockUpdateData.quantity}
              onChangeText={(text) => setStockUpdateData({...stockUpdateData, quantity: text})}
              placeholder="Ingrese la cantidad"
              keyboardType="numeric"
            />
          </View>

          <View style={{
            marginBottom: 20,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 5,
                  color: currentColors.text,
            }}>
              Razón del Movimiento *
            </Text>
            <TextInput
              style={{
                borderWidth: 1,
                borderColor: '#ddd',
                borderRadius: 8,
                padding: 12,
                fontSize: 16,
                backgroundColor: '#fff',
                height: 80,
                textAlignVertical: 'top',
              }}
              value={stockUpdateData.reason}
              onChangeText={(text) => setStockUpdateData({...stockUpdateData, reason: text})}
              placeholder="Ej: Compra de proveedor, Venta a cliente, Ajuste de inventario, etc."
              multiline
              numberOfLines={3}
            />
          </View>

          <TouchableOpacity 
            style={{
              backgroundColor: '#18ba31ff',
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginTop: 20,
            }}
            onPress={handleStockMovement}
          >
            <Text style={{
              color: 'white',
              fontSize: 18,
              fontWeight: 'bold',
            }}>
              Registrar Movimiento
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{
              backgroundColor: '#ccc',
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={handleBackToInventory}
          >
            <Text style={{
                  color: currentColors.text,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              Cancelar
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (currentScreen === 'categories') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: currentColors.background,
      }}>
        <View style={{
          backgroundColor: currentColors.primary,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={handleBackToInventory}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Gestión de Categorías
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: currentColors.primary,
            marginBottom: 10,
          }}>
            Categorías de Productos
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: currentColors.text,
            marginBottom: 20,
          }}>
            Total de categorías: {categories.length}
          </Text>

          {/* Botón Agregar Categoría */}
          <TouchableOpacity 
            style={{
              backgroundColor: '#4CAF50',
              padding: 15,
              borderRadius: 10,
              alignItems: 'center',
              marginBottom: 20,
              flexDirection: 'row',
              justifyContent: 'center',
            }}
            onPress={() => setCurrentScreen('addCategory')}
          >
            <Text style={{
              color: 'white',
              fontSize: 20,
              marginRight: 10,
            }}>
              ➕
            </Text>
            <Text style={{
              color: 'white',
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              Agregar Categoría
            </Text>
          </TouchableOpacity>

          {categories.length === 0 ? (
            <View style={{
              backgroundColor: currentColors.cardBackground,
              padding: 20,
              borderRadius: 10,
              alignItems: 'center',
            }}>
              <Text style={{
                fontSize: 16,
                color: currentColors.textSecondary,
                textAlign: 'center',
              }}>
                No hay categorías registradas
              </Text>
            </View>
          ) : (
            categories.map((category) => (
              <View key={category.id} style={{
                backgroundColor: currentColors.cardBackground,
                padding: 15,
                borderRadius: 10,
                marginBottom: 15,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 10,
                }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{
                      fontSize: 18,
                      fontWeight: 'bold',
                      color: currentColors.text,
                      marginBottom: 5,
                    }}>
                      {category.name}
                    </Text>
                    {category.description && (
                      <Text style={{
                        fontSize: 14,
                        color: currentColors.textSecondary,
                        marginBottom: 5,
                      }}>
                        {category.description}
                      </Text>
                    )}
                    <Text style={{
                      fontSize: 12,
                      color: currentColors.textSecondary,
                    }}>
                      Creada: {new Date(category.created_at).toLocaleDateString()}
                    </Text>
                  </View>
                </View>

                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: 10,
                }}>
                  <TouchableOpacity 
                    style={{
                      backgroundColor: '#4CAF50',
                      padding: 8,
                      borderRadius: 5,
                      flex: 1,
                      marginRight: 5,
                    }}
                    onPress={() => handleEditCategory(category)}
                  >
                    <Text style={{
                      color: 'white',
                      fontSize: 14,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}>
                      Editar
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={{
                      backgroundColor: '#ff3535ff',
                      padding: 8,
                      borderRadius: 5,
                      flex: 1,
                      marginLeft: 5,
                    }}
                    onPress={() => handleDeleteCategory(category.id)}
                  >
                    <Text style={{
                      color: 'white',
                      fontSize: 14,
                      fontWeight: 'bold',
                      textAlign: 'center',
                    }}>
                      Eliminar
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    );
  }

  if (currentScreen === 'addCategory') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{
          flex: 1,
          backgroundColor: '#f5f5f5',
        }}>
          <View style={{
            backgroundColor: '#FF6B35',
            paddingTop: 50,
            paddingBottom: 20,
            paddingHorizontal: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TouchableOpacity 
              style={{
                marginRight: 15,
              }}
              onPress={() => setCurrentScreen('categories')}
            >
              <Text style={{
                color: 'white',
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                ← Volver
              </Text>
            </TouchableOpacity>
            <Text style={{
              color: 'white',
              fontSize: 20,
              fontWeight: 'bold',
            }}>
              Agregar Categoría
            </Text>
          </View>

          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#FF6B35',
              marginBottom: 10,
            }}>
              Nueva Categoría
            </Text>
            
            <Text style={{
              fontSize: 16,
                  color: currentColors.text,
              marginBottom: 20,
            }}>
              Completa los datos para crear una nueva categoría de productos.
            </Text>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Nombre de la Categoría *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={categoryData.name}
                onChangeText={(text) => setCategoryData({...categoryData, name: text})}
                placeholder="Ej: Electrónicos, Ropa, Hogar"
              />
            </View>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Descripción
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                  height: 80,
                  textAlignVertical: 'top',
                }}
                value={categoryData.description}
                onChangeText={(text) => setCategoryData({...categoryData, description: text})}
                placeholder="Descripción opcional de la categoría"
                multiline
                numberOfLines={3}
              />
            </View>

            <TouchableOpacity 
              style={{
                backgroundColor: '#FF6B35',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 20,
              }}
              onPress={handleSaveCategory}
            >
              <Text style={{
                color: 'white',
                fontSize: 18,
                fontWeight: 'bold',
              }}>
                Guardar Categoría
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: '#ccc',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 10,
              }}
              onPress={() => setCurrentScreen('categories')}
            >
              <Text style={{
                color: currentColors.text,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (currentScreen === 'editCategory') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{
          flex: 1,
          backgroundColor: '#f5f5f5',
        }}>
          <View style={{
            backgroundColor: '#FF6B35',
            paddingTop: 50,
            paddingBottom: 20,
            paddingHorizontal: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TouchableOpacity 
              style={{
                marginRight: 15,
              }}
              onPress={() => setCurrentScreen('categories')}
            >
              <Text style={{
                color: 'white',
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                ← Volver
              </Text>
            </TouchableOpacity>
            <Text style={{
              color: 'white',
              fontSize: 20,
              fontWeight: 'bold',
            }}>
              Editar Categoría
            </Text>
          </View>

          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#FF6B35',
              marginBottom: 10,
            }}>
              Editar Categoría
            </Text>
            
            <Text style={{
              fontSize: 16,
                  color: currentColors.text,
              marginBottom: 20,
            }}>
              Modifica los datos de la categoría seleccionada.
            </Text>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Nombre de la Categoría *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={categoryData.name}
                onChangeText={(text) => setCategoryData({...categoryData, name: text})}
                placeholder="Ej: Electrónicos, Ropa, Hogar"
              />
            </View>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Descripción
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                  height: 80,
                  textAlignVertical: 'top',
                }}
                value={categoryData.description}
                onChangeText={(text) => setCategoryData({...categoryData, description: text})}
                placeholder="Descripción opcional de la categoría"
                multiline
                numberOfLines={3}
              />
            </View>

            <TouchableOpacity 
              style={{
                backgroundColor: '#FF6B35',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 20,
              }}
              onPress={handleUpdateCategory}
            >
              <Text style={{
                color: 'white',
                fontSize: 18,
                fontWeight: 'bold',
              }}>
                Actualizar Categoría
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: '#ccc',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 10,
              }}
              onPress={() => setCurrentScreen('categories')}
            >
              <Text style={{
                color: currentColors.text,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (currentScreen === 'products') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: currentColors.background,
      }}>
        <View style={{
          backgroundColor: currentColors.primary,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={handleBackToDashboard}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Gestión de Productos
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
        >
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: currentColors.primary,
            marginBottom: 10,
          }}>
            Lista de Productos
          </Text>
          
          <Text style={{
            fontSize: 16,
                  color: currentColors.text,
            marginBottom: 20,
          }}>
            Total de productos: {products.length}
          </Text>

          {products.length === 0 ? (
            <View style={{
              backgroundColor: '#fff',
              padding: 20,
              borderRadius: 10,
              alignItems: 'center',
            }}>
              <Text style={{
                fontSize: 16,
                color: '#666',
                textAlign: 'center',
              }}>
                No hay productos registrados
              </Text>
            </View>
          ) : (
            products.map((product) => {
              const category = categories.find(cat => cat.id === product.category_id);
              const isLowStock = product.stock <= 5;
              
              return (
                <View key={product.id} style={{
                  backgroundColor: currentColors.inputBackground,
                  padding: 15,
                  borderRadius: 10,
                  marginBottom: 15,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                  borderLeftWidth: 4,
                  borderLeftColor: isLowStock ? '#18ba31ff' : '#4CAF50',
                }}>
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 10,
                  }}>
                    <View style={{ flex: 1 }}>
                      <Text style={{
                        fontSize: 18,
                        fontWeight: 'bold',
                        color: currentColors.text,
                        marginBottom: 5,
                      }}>
                        {product.name}
                      </Text>
                      
                      {product.description && (
                        <Text style={{
                          fontSize: 14,
                          color: currentColors.textSecondary,
                          marginBottom: 5,
                        }}>
                          {product.description}
                        </Text>
                      )}
                      
                      <View style={{
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        marginBottom: 5,
                      }}>
                        <Text style={{
                          fontSize: 12,
                          color: '#999',
                          marginRight: 10,
                        }}>
                          Categoría: {category ? category.name : 'Sin categoría'}
                        </Text>
                        <Text style={{
                          fontSize: 12,
                          color: '#999',
                          marginRight: 10,
                        }}>
                          SKU: {product.sku || 'N/A'}
                        </Text>
                      </View>
                      
                      <View style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}>
                        <Text style={{
                          fontSize: 16,
                          fontWeight: 'bold',
                          color: '#18ba31ff',
                        }}>
                          ${product.price ? product.price.toLocaleString() : '0'}
                        </Text>
                        
                        <View style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                        }}>
                          <Text style={{
                            fontSize: 14,
                            color: isLowStock ? '#18ba31ff' : '#333',
                            fontWeight: 'bold',
                            marginRight: 5,
                          }}>
                            Stock: {product.stock}
                          </Text>
                          {isLowStock && (
                            <Text style={{
                              fontSize: 12,
                              color: '#18ba31ff',
                              fontWeight: 'bold',
                            }}>
                              ⚠️ BAJO
                            </Text>
                          )}
                        </View>
                      </View>
                    </View>
                  </View>

                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 10,
                  }}>
                    <TouchableOpacity 
                      style={{
                        backgroundColor: '#4CAF50',
                        padding: 8,
                        borderRadius: 5,
                        flex: 1,
                        marginRight: 5,
                      }}
                      onPress={() => handleEditProduct(product)}
                    >
                      <Text style={{
                        color: 'white',
                        fontSize: 14,
                        fontWeight: 'bold',
                        textAlign: 'center',
                      }}>
                        Editar
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={{
                        backgroundColor: '#ff3535ff',
                        padding: 8,
                        borderRadius: 5,
                        flex: 1,
                        marginLeft: 5,
                      }}
                      onPress={() => handleDeleteProduct(product.id)}
                    >
                      <Text style={{
                        color: 'white',
                        fontSize: 14,
                        fontWeight: 'bold',
                        textAlign: 'center',
                      }}>
                        Eliminar
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>
      </View>
    );
  }

  if (currentScreen === 'profile') {
    return (
      <View style={{
        flex: 1,
        backgroundColor: currentColors.background,
      }}>
        <View style={{
          backgroundColor: currentColors.primary,
          paddingTop: 50,
          paddingBottom: 20,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <TouchableOpacity 
            style={{
              marginRight: 15,
            }}
            onPress={handleBackToDashboard}
          >
            <Text style={{
              color: currentColors.headerText,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
          <Text style={{
            color: currentColors.headerText,
            fontSize: 20,
            fontWeight: 'bold',
          }}>
            Mi Perfil
          </Text>
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20 }}
        >
          {/* Información del Perfil */}
          <View style={{
            alignItems: 'center',
            marginBottom: 30,
          }}>
            <View style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: currentColors.surface,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 15,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}>
              <Text style={{
                fontSize: 50,
                color: '#2196F3',
              }}>
                👤
              </Text>
            </View>
            
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: currentColors.text,
              marginBottom: 5,
            }}>
              {userProfile.name}
            </Text>
            
            <Text style={{
              fontSize: 16,
              color: currentColors.textSecondary,
              marginBottom: 5,
            }}>
              {userProfile.email}
            </Text>
            
            <Text style={{
              fontSize: 14,
              color: currentColors.primary,
              fontWeight: 'bold',
            }}>
              Rol: {userProfile.role}
            </Text>
          </View>

          {/* Sección Configuración */}
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: currentColors.text,
            marginBottom: 15,
          }}>
            Configuración
          </Text>

          <View style={{
            backgroundColor: currentColors.surface,
            borderRadius: 10,
            marginBottom: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}>
            <TouchableOpacity 
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 15,
                borderBottomWidth: 1,
                borderBottomColor: currentColors.border,
              }}
              onPress={handleGoToEditProfile}
            >
              <Text style={{
                fontSize: 24,
                marginRight: 15,
              }}>
                ✏️
              </Text>
              <Text style={{
                flex: 1,
                fontSize: 16,
                color: currentColors.text,
              }}>
                Editar Perfil
              </Text>
              <Text style={{
                fontSize: 16,
                color: currentColors.textSecondary,
              }}>
                >
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 15,
                borderBottomWidth: 1,
                borderBottomColor: currentColors.border,
              }}
              onPress={handleGoToChangePassword}
            >
              <Text style={{
                fontSize: 24,
                marginRight: 15,
              }}>
                🔒
              </Text>
              <Text style={{
                flex: 1,
                fontSize: 16,
                color: currentColors.text,
              }}>
                Cambiar Contraseña
              </Text>
              <Text style={{
                fontSize: 16,
                color: currentColors.textSecondary,
              }}>
                >
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 15,
                borderBottomWidth: 1,
                borderBottomColor: currentColors.border,
              }}
              onPress={() => Alert.alert('Notificaciones', 'Función de notificaciones')}
            >
              <Text style={{
                fontSize: 24,
                marginRight: 15,
              }}>
                🔔
              </Text>
              <Text style={{
                flex: 1,
                fontSize: 16,
                color: currentColors.text,
              }}>
                Notificaciones
              </Text>
              <Text style={{
                fontSize: 16,
                color: currentColors.textSecondary,
              }}>
                >
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                padding: 15,
              }}
              onPress={handleToggleDarkMode}
            >
              <Text style={{
                fontSize: 24,
                marginRight: 15,
              }}>
                {isDarkMode ? '☀️' : '🌙'}
              </Text>
              <Text style={{
                flex: 1,
                fontSize: 16,
                color: currentColors.text,
              }}>
                {isDarkMode ? 'Tema Claro' : 'Tema Oscuro'}
              </Text>
              <Text style={{
                fontSize: 16,
                color: currentColors.textSecondary,
              }}>
                {isDarkMode ? 'ON' : 'OFF'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Sección Información de la App */}
          <Text style={{
            fontSize: 20,
            fontWeight: 'bold',
            color: currentColors.text,
            marginBottom: 15,
          }}>
            Información de la App
          </Text>

          <View style={{
            backgroundColor: currentColors.surface,
            borderRadius: 10,
            marginBottom: 20,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: 15,
            }}>
              <Text style={{
                flex: 1,
                fontSize: 16,
                color: currentColors.textSecondary,
              }}>
                Versión de la App
              </Text>
              <Text style={{
                fontSize: 16,
                color: currentColors.text,
                fontWeight: 'bold',
              }}>
                1.0.0
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  if (currentScreen === 'editProfile') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{
          flex: 1,
          backgroundColor: '#f5f5f5',
        }}>
          <View style={{
            backgroundColor: '#18ba31ff',
            paddingTop: 50,
            paddingBottom: 20,
            paddingHorizontal: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TouchableOpacity 
              style={{
                marginRight: 15,
              }}
              onPress={() => setCurrentScreen('profile')}
            >
              <Text style={{
                color: 'white',
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                ← Volver
              </Text>
            </TouchableOpacity>
            <Text style={{
              color: 'white',
              fontSize: 20,
              fontWeight: 'bold',
            }}>
              Editar Perfil
            </Text>
          </View>

          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#154105ff',
              marginBottom: 10,
            }}>
              Editar Información Personal
            </Text>
            
            <Text style={{
              fontSize: 16,
                  color: currentColors.text,
              marginBottom: 20,
            }}>
              Modifica tu información personal. Los cambios se guardarán en tu perfil.
            </Text>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Nombre Completo *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={editProfileData.name}
                onChangeText={(text) => setEditProfileData({...editProfileData, name: text})}
                placeholder="Ingresa tu nombre completo"
              />
            </View>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Correo Electrónico *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={editProfileData.email}
                onChangeText={(text) => setEditProfileData({...editProfileData, email: text})}
                placeholder="Ingresa tu correo electrónico"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={{
              backgroundColor: '#fff',
              padding: 15,
              borderRadius: 10,
              marginBottom: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}>
              <Text style={{
                fontSize: 14,
                color: '#666',
                textAlign: 'center',
                fontStyle: 'italic',
              }}>
                Nota: El rol de usuario no se puede modificar desde aquí.
              </Text>
            </View>

            <TouchableOpacity 
              style={{
                backgroundColor: '#18ba31ff',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 20,
              }}
              onPress={handleUpdateProfile}
            >
              <Text style={{
                color: 'white',
                fontSize: 18,
                fontWeight: 'bold',
              }}>
                Guardar Cambios
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: '#ccc',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 10,
              }}
              onPress={() => setCurrentScreen('profile')}
            >
              <Text style={{
                color: currentColors.text,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    );
  }

  if (currentScreen === 'changePassword') {
    return (
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={{
          flex: 1,
          backgroundColor: '#f5f5f5',
        }}>
          <View style={{
            backgroundColor: '#18ba31ff',
            paddingTop: 50,
            paddingBottom: 20,
            paddingHorizontal: 20,
            flexDirection: 'row',
            alignItems: 'center',
          }}>
            <TouchableOpacity 
              style={{
                marginRight: 15,
              }}
              onPress={() => setCurrentScreen('profile')}
            >
              <Text style={{
                color: 'white',
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                ← Volver
              </Text>
            </TouchableOpacity>
            <Text style={{
              color: 'white',
              fontSize: 20,
              fontWeight: 'bold',
            }}>
              Cambiar Contraseña
            </Text>
          </View>

          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={{
              fontSize: 24,
              fontWeight: 'bold',
              color: '#18ba31ff',
              marginBottom: 10,
            }}>
              Cambiar Contraseña
            </Text>
            
            <Text style={{
              fontSize: 16,
                  color: currentColors.text,
              marginBottom: 20,
            }}>
              Ingresa tu contraseña actual y la nueva contraseña que deseas usar.
            </Text>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Contraseña Actual *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={changePasswordData.currentPassword}
                onChangeText={(text) => setChangePasswordData({...changePasswordData, currentPassword: text})}
                placeholder="Ingresa tu contraseña actual"
                secureTextEntry
              />
            </View>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Nueva Contraseña *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={changePasswordData.newPassword}
                onChangeText={(text) => setChangePasswordData({...changePasswordData, newPassword: text})}
                placeholder="Ingresa tu nueva contraseña (mín. 6 caracteres)"
                secureTextEntry
              />
            </View>

            <View style={{
              marginBottom: 20,
            }}>
              <Text style={{
                fontSize: 16,
                fontWeight: 'bold',
                marginBottom: 5,
                color: currentColors.text,
              }}>
                Confirmar Nueva Contraseña *
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: currentColors.border,
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: currentColors.inputBackground,
                }}
                value={changePasswordData.confirmPassword}
                onChangeText={(text) => setChangePasswordData({...changePasswordData, confirmPassword: text})}
                placeholder="Confirma tu nueva contraseña"
                secureTextEntry
              />
            </View>

            <View style={{
              backgroundColor: '#fff',
              padding: 15,
              borderRadius: 10,
              marginBottom: 20,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}>
              <Text style={{
                fontSize: 14,
                color: '#666',
                textAlign: 'center',
                fontStyle: 'italic',
              }}>
                La nueva contraseña debe tener al menos 6 caracteres y ser diferente a la actual.
              </Text>
            </View>

            <TouchableOpacity 
              style={{
                backgroundColor: '#18ba31ff',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 20,
              }}
              onPress={handleChangePassword}
            >
              <Text style={{
                color: 'white',
                fontSize: 18,
                fontWeight: 'bold',
              }}>
                Cambiar Contraseña
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={{
                backgroundColor: '#ccc',
                padding: 15,
                borderRadius: 10,
                alignItems: 'center',
                marginTop: 10,
              }}
              onPress={() => setCurrentScreen('profile')}
            >
              <Text style={{
                color: currentColors.text,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    );
  }


/////  RETURN PRINCIPAL //////  
  return (
  <ImageBackground
    source={require('./assets/bglogin.jpg')}
    style={{ flex: 1 }}
    resizeMode="cover"
  >
    <KeyboardAvoidingView 
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, justifyContent: 'center', flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >

        <View style={{
          backgroundColor: 'rgba(255, 255, 255, 0.85)',
          padding: 20,
          borderRadius: 10,
        }}>

          <Text style={{
            fontSize: 26,
            fontWeight: 'bold',
            color: '#000',
            textAlign: 'center',
            marginBottom: 20
          }}>
            Iniciar Sesión
          </Text>

          <TextInput
            style={{
              borderWidth: 1,
              borderColor: '#ccc',
              borderRadius: 8,
              padding: 12,
              marginBottom: 15,
              backgroundColor: '#fff',
            }}
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={{
              borderWidth: 1,
              borderColor: '#ccc',
              borderRadius: 8,
              padding: 12,
              marginBottom: 15,
              backgroundColor: '#fff',
            }}
            placeholder="Contraseña"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity 
            style={{
              backgroundColor: '#28a745',
              padding: 15,
              borderRadius: 8,
              alignItems: 'center',
            }}
            onPress={handleLogin}
          >
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>
              Entrar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={{ marginTop: 20 }}
            onPress={handleRegister}
          >
            <Text style={{ color: '#000', textAlign: 'center', fontWeight: 'bold' }}>
              Crear nueva cuenta
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  </ImageBackground>
);

  
/////  RETURN PRINCIPAL //////
};

export default App;