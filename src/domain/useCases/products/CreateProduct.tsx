import { ProductRepositoryImpl } from "../../../data/repositories/ProductRepository";
import { Product } from "../../entities/Product";

const { create } = new ProductRepositoryImpl();

export const CreateProductUseCase = async (product: Product) => {
    return await create(product);
}
