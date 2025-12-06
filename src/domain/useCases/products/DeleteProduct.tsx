import { ProductRepositoryImpl } from "../../../data/repositories/ProductRepository";

const { remove } = new ProductRepositoryImpl();

export const DeleteProductUseCase = async (id: string) => {
    return await remove(id);
}
