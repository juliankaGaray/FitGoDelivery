import { ProductRepositoryImpl } from "../../../data/repositories/ProductRepository";

const { getAll } = new ProductRepositoryImpl();

export const GetAllProductsUseCase = async () => {
    return await getAll();
}
