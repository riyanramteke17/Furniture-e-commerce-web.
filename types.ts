
export type Category = 'Beds' | 'Sofas';

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: Category;
  subCategory: string; // Used for specific types like 'King size', 'L-shape'
  description: string;
  image: string;
  features: string[];
  colors: string[];
  sizes: string[];
  materials: string[];
}

export interface CartItem extends Product {
  quantity: number;
}
