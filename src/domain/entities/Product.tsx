export interface Product {
  id?: string;
  name: string;
  description?: string;
  category_id?: string;
  category?: {
    id: string;
    name: string;
  };
  price: number;
  stock: number;
  created_at?: string;
  updated_at?: string;
}
