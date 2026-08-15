export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
}

export interface ProductListResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export type Gender = 'masculino' | 'feminino';

export interface CategoryOption {
  slug: string;
  label: string;
}

export const CATEGORIES_BY_GENDER: Record<Gender, CategoryOption[]> = {
  masculino: [
    { slug: 'mens-shirts', label: 'Camisas' },
    { slug: 'mens-shoes', label: 'Tênis' },
    { slug: 'mens-watches', label: 'Relógios' },
  ],
  feminino: [
    { slug: 'womens-bags', label: 'Bolsas' },
    { slug: 'womens-dresses', label: 'Vestidos' },
    { slug: 'womens-jewellery', label: 'Joias' },
    { slug: 'womens-shoes', label: 'Calçados' },
    { slug: 'womens-watches', label: 'Relógios' },
  ],
};
