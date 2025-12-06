import { AxiosError } from "axios";
import { Category } from "../../domain/entities/Category";
import { CategoryRepository } from "../../domain/repositories/CategoryRepository";
import { ApiDelivery } from "../sources/remote/api/ApiDelivery";
import { ResponseApiDelivery } from "../sources/remote/models/ResponseApiDelivery";

export class CategoryRepositoryImpl implements CategoryRepository {
  
  async getAll(): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.get<ResponseApiDelivery>('/categories');
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error obteniendo categorías: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }

  async create(category: Category): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.post<ResponseApiDelivery>('/categories', category);
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error creando categoría: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }

  async update(id: string, category: Category): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.put<ResponseApiDelivery>(`/categories/${id}`, category);
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error actualizando categoría: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }

  async delete(id: string): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.delete<ResponseApiDelivery>(`/categories/${id}`);
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error eliminando categoría: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }
}
