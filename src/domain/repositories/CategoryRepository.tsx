import { Category } from "../entities/Category";
import { ResponseApiDelivery } from "../../data/sources/remote/models/ResponseApiDelivery";

export interface CategoryRepository {
  getAll(): Promise<ResponseApiDelivery>;
  create(category: Category): Promise<ResponseApiDelivery>;
  update(id: string, category: Category): Promise<ResponseApiDelivery>;
  delete(id: string): Promise<ResponseApiDelivery>;
}
