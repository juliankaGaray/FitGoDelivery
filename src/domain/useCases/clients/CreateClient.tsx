import { ClientRepositoryImpl } from "../../../data/repositories/ClientRepository";
import { Client } from "../../entities/Client";

const { create } = new ClientRepositoryImpl();

export const CreateClientUseCase = async (client: Client) => {
  return await create(client);
}
