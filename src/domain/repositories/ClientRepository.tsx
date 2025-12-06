import { Client } from "../entities/Client";
import { ResponseApiDelivery } from "../../data/sources/remote/models/ResponseApiDelivery";

export interface ClientRepository {
  getAll(): Promise<ResponseApiDelivery>;
  create(client: Client): Promise<ResponseApiDelivery>;
  update(id: string, client: Client): Promise<ResponseApiDelivery>;
  delete(id: string): Promise<ResponseApiDelivery>;
}
