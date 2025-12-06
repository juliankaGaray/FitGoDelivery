import { CategoryRepositoryImpl } from "../../../data/repositories/CategoryRepository";
import { Category } from "../../entities/Category";

const { update } = new CategoryRepositoryImpl();

export const UpdateCategoryUseCase = async (id: string, category: Category) => {
  return await update(id, category);
}
