import { CategoryRepositoryImpl } from "../../../data/repositories/CategoryRepository";

const { delete: deleteCategory } = new CategoryRepositoryImpl();

export const DeleteCategoryUseCase = async (id: string) => {
  return await deleteCategory(id);
}
