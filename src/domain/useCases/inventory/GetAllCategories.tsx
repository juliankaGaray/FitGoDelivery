import { CategoryRepositoryImpl } from "../../../data/repositories/CategoryRepository";

const { getAll } = new CategoryRepositoryImpl();

export const GetAllCategoriesUseCase = async () => {
  return await getAll();
}
