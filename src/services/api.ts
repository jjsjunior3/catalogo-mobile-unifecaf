import axios from 'axios';
import { Product, ProductListResponse } from '../types/product';

export const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

export async function fetchProductsByCategory(category: string): Promise<Product[]> {
  const { data } = await api.get<ProductListResponse>(`/products/category/${category}`);
  return data.products;
}

export async function fetchProductById(id: number): Promise<Product> {
  const { data } = await api.get<Product>(`/products/${id}`);
  return data;
}
