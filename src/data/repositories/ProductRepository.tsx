import { AxiosError } from "axios";
import { Product } from "../../domain/entities/Product";
import { ProductRepository } from "../../domain/repositories/ProductRepository";
import { ApiDelivery } from "../sources/remote/api/ApiDelivery";
import { ResponseApiDelivery } from "../sources/remote/models/ResponseApiDelivery";

export class ProductRepositoryImpl implements ProductRepository {
  
  async getAll(): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.get<ResponseApiDelivery>('/products');
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error obteniendo productos: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }

  async create(product: Product): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.post<ResponseApiDelivery>('/products', product);
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error creando producto: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }

  async update(id: string, product: Product): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.put<ResponseApiDelivery>(`/products/${id}`, product);
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error actualizando producto: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }

  async delete(id: string): Promise<ResponseApiDelivery> {
    try {
      const response = await ApiDelivery.delete<ResponseApiDelivery>(`/products/${id}`);
      return Promise.resolve(response.data);
    } catch (error) {
      let e = (error as AxiosError);
      console.log('Error eliminando producto: ' + JSON.stringify(e.response?.data));
      const apiError: ResponseApiDelivery = JSON.parse(JSON.stringify(e.response?.data));
      return Promise.resolve(apiError);
    }
  }
}
