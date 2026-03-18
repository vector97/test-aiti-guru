import { useEffect, useState, useCallback } from 'react';
import { App } from 'antd';
import { getProducts, searchProducts } from '@shared/api/products';
import type { Product } from '@shared/api/products';

export const useProductsTableData = (searchQuery: string) => {
  const { message } = App.useApp();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async (query?: string) => {
    setLoading(true);

    try {
      const data =
        query && query.trim().length > 0 ? await searchProducts(query) : await getProducts();

      setProducts(data);
    } catch (error) {
      const description =
        error instanceof Error ? error.message : 'Не удалось загрузить список товаров.';
        
      message.error(description);
    } finally {
      setLoading(false);
    }
  }, [message]);

  useEffect(() => {
    void fetchData(searchQuery);
  }, [searchQuery, fetchData]);

  return { products, setProducts, loading, refetch: () => fetchData(searchQuery) };
};
