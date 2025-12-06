import { Product } from "../entities/Product";
import { ResponseApiDelivery } from "../../data/sources/remote/models/ResponseApiDelivery";

export interface ProductRepository {
  getAll(): Promise<ResponseApiDelivery>;
  create(product: Product): Promise<ResponseApiDelivery>;
  update(id: string, product: Product): Promise<ResponseApiDelivery>;
  delete(id: string): Promise<ResponseApiDelivery>;
}
