import { CategoryRepositoryImpl } from "../../../data/repositories/CategoryRepository";
import { Category } from "../../entities/Category";

const { create } = new CategoryRepositoryImpl();

export const CreateCategoryUseCase = async (category: Category) => {
  return await create(category);
}
