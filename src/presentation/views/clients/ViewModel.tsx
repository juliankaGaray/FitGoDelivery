import { useState, useEffect } from 'react';
import { Client } from '../../../domain/entities/Client';
import { GetAllClientsUseCase } from '../../../domain/useCases/clients/GetAllClients';
import { CreateClientUseCase } from '../../../domain/useCases/clients/CreateClient';
import { UpdateClientUseCase } from '../../../domain/useCases/clients/UpdateClient';
import { DeleteClientUseCase } from '../../../domain/useCases/clients/DeleteClient';

const ClientsViewModel = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    setLoading(true);
    setErrorMessage('');
    try {
      const response = await GetAllClientsUseCase();
      if (response.success) {
        setClients(response.data || []);
      } else {
        setErrorMessage(response.message);
      }
    } catch (error) {
      setErrorMessage('Error al cargar los clientes');
    } finally {
      setLoading(false);
    }
  };

  const addClient = async (client: Client) => {
    setLoading(true);
    setErrorMessage('');
    try {
      const response = await CreateClientUseCase(client);
      if (response.success) {
        setSuccessMessage('Cliente creado correctamente');
        await loadClients(); // Recargar la lista
        return true;
      } else {
        setErrorMessage(response.message);
        return false;
      }
    } catch (error) {
      setErrorMessage('Error al crear el cliente');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateClient = async (id: string, client: Client) => {
    setLoading(true);
    setErrorMessage('');
    try {
      const response = await UpdateClientUseCase(id, client);
      if (response.success) {
        setSuccessMessage('Cliente actualizado correctamente');
        await loadClients(); // Recargar la lista
        return true;
      } else {
        setErrorMessage(response.message);
        return false;
      }
    } catch (error) {
      setErrorMessage('Error al actualizar el cliente');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteClient = async (clientId: string) => {
    setLoading(true);
    setErrorMessage('');
    try {
      const response = await DeleteClientUseCase(clientId);
      if (response.success) {
        setSuccessMessage('Cliente eliminado correctamente');
        await loadClients(); // Recargar la lista
        return true;
      } else {
        setErrorMessage(response.message);
        return false;
      }
    } catch (error) {
      setErrorMessage('Error al eliminar el cliente');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const clearMessages = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  return {
    clients,
    loading,
    errorMessage,
    successMessage,
    addClient,
    updateClient,
    deleteClient,
    loadClients,
    clearMessages,
  };
};

export default ClientsViewModel;
