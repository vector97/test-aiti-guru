export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  sku?: string;
}

interface ProductsResponse {
  products: Product[];
}

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch('https://dummyjson.com/products');

  if (!response.ok) {
    throw new Error('Не удалось загрузить товары');
  }

  const data = (await response.json()) as ProductsResponse;

  return data.products;
};

export const searchProducts = async (query: string): Promise<Product[]> => {
  const response = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`);

  if (!response.ok) {
    throw new Error('Не удалось выполнить поиск товаров');
  }

  const data = (await response.json()) as ProductsResponse;

  return data.products;
};
