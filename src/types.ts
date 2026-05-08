export type Category = 'hoodies' | 'jeans' | 'shirts' | 'pants' | 'all';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  size: 'S' | 'M' | 'L' | 'XL';
  image: string;
  description: string;
  isNewArrival?: boolean;
  isPastCollection?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
