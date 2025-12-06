import { ClientRepositoryImpl } from "../../../data/repositories/ClientRepository";

const { getAll } = new ClientRepositoryImpl();

export const GetAllClientsUseCase = async () => {
  return await getAll();
}
