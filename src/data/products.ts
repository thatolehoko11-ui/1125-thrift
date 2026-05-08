import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Archive Heavy-Weight Hoodie',
    price: 120,
    category: 'hoodies',
    size: 'L',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    description: 'A premium, heavy-weight cotton hoodie from our archive collection.',
    isNewArrival: true
  },
  {
    id: '2',
    name: 'Vintage Selvedge Denim',
    price: 185,
    category: 'jeans',
    size: 'M',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800',
    description: 'Iconic selvedge denim with natural fading and distressed details.',
    isNewArrival: true
  },
  {
    id: '3',
    name: 'Boxy Fit Oxford Shirt',
    price: 75,
    category: 'shirts',
    size: 'XL',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800',
    description: 'Classic oxford shirt with a modern, boxy silhouette.',
    isPastCollection: true
  },
  {
    id: '4',
    name: 'Relaxed Chino Pants',
    price: 95,
    category: 'pants',
    size: 'L',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&q=80&w=800',
    description: 'Comfortable relaxed-fit chinos in an olive green hue.',
    isNewArrival: false
  },
  {
    id: '5',
    name: 'Limited Edition Graphic Hoodie',
    price: 145,
    category: 'hoodies',
    size: 'M',
    image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&q=80&w=800',
    description: 'Special edition graphic hoodie featuring local experimental art.',
    isNewArrival: true
  },
  {
    id: '6',
    name: 'Archive Workwear Trousers',
    price: 130,
    category: 'pants',
    size: 'S',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800',
    description: 'Durable cotton canvas workwear trousers from the 2023 collection.',
    isPastCollection: true
  }
];
