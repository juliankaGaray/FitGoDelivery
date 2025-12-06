import { ClientRepositoryImpl } from "../../../data/repositories/ClientRepository";
import { Client } from "../../entities/Client";

const { update } = new ClientRepositoryImpl();

export const UpdateClientUseCase = async (id: string, client: Client) => {
  return await update(id, client);
}
