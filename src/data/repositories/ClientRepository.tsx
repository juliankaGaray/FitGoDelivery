import { AxiosError } from "axios";
import { Client } from "../../domain/entities/Client";
import { ClientRepository } from "../../domain/repositories/ClientRepository";
import { ApiDelivery } from "../sources/remote/api/ApiDelivery";
import { ResponseApiDelivery } from "../sources/remote/models/ResponseApiDelivery";

export class ClientRepositoryImpl implements ClientRepository {
  
  async getAll(): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.get<ResponseApiDelivery>('/clients');
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error obteniendo clientes: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }

  async create(client: Client): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.post<ResponseApiDelivery>('/clients', client);
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error creando cliente: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }

  async update(id: string, client: Client): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.put<ResponseApiDelivery>(`/clients/${id}`, client);
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error actualizando cliente: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }

  async delete(id: string): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.delete<ResponseApiDelivery>(`/clients/${id}`);
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error eliminando cliente: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }
}
