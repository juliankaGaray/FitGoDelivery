import { ClientRepositoryImpl } from "../../../data/repositories/ClientRepository";

const { delete: deleteClient } = new ClientRepositoryImpl();

export const DeleteClientUseCase = async (id: string) => {
  return await deleteClient(id);
}
