import { useQuery } from '@tanstack/react-query';
import { mapFakeStoreProductToProduct, mapDummyJsonProductToProduct } from '../utils/helpers';

const FAKESTORE = 'https://fakestoreapi.com';
const DUMMYJSON = 'https://dummyjson.com';

export const useProductsQuery = (category?: string) => {
  return useQuery({
    queryKey: ['products', category ?? 'all'],
    queryFn: async () => {
      // Prefer DummyJSON for higher volume (100 products); fallback to FakeStore if needed
      const url = category && category !== 'all'
        ? `${DUMMYJSON}/products/category/${encodeURIComponent(category.replace(/-/g, ' '))}`
        : `${DUMMYJSON}/products?limit=100`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      const items = Array.isArray(data) ? data : (data.products ?? []);
      let mapped = (items as any[]).map(mapDummyJsonProductToProduct);

      // If DummyJSON returned 0 for a custom category, try FakeStore as a fallback
      if ((!mapped || mapped.length === 0) && category && category !== 'all') {
        const res2 = await fetch(`${FAKESTORE}/products/category/${encodeURIComponent(category.replace(/-/g, ' '))}`);
        if (res2.ok) {
          const data2 = await res2.json();
          mapped = (data2 as any[]).map(mapFakeStoreProductToProduct);
        }
      }
      return mapped;
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useProductQuery = (id: string | undefined) => {
  return useQuery({
    queryKey: ['product', id],
    enabled: Boolean(id),
    queryFn: async () => {
      // Try DummyJSON first
      let res = await fetch(`${DUMMYJSON}/products/${id}`);
      if (res.ok) {
        const data = await res.json();
        return mapDummyJsonProductToProduct(data);
      }
      // Fallback to FakeStore
      res = await fetch(`${FAKESTORE}/products/${id}`);
      if (!res.ok) throw new Error('Failed to fetch product');
      const data2 = await res.json();
      return mapFakeStoreProductToProduct(data2);
    },
    staleTime: 1000 * 60 * 5,
  });
};

export const useCategoriesQuery = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      // DummyJSON categories
      const res = await fetch(`${DUMMYJSON}/products/categories`);
      if (res.ok) {
        const data = await res.json();
        // data can be array of objects in v2, normalize to strings
        const list = Array.isArray(data)
          ? data.map((c: any) => (typeof c === 'string' ? c : c.slug || c.name)).filter(Boolean)
          : [];
        if (list.length) return list;
      }
      // Fallback to FakeStore categories (strings)
      const res2 = await fetch(`${FAKESTORE}/products/categories`);
      if (!res2.ok) throw new Error('Failed to fetch categories');
      const data2 = await res2.json();
      return data2 as string[];
    },
    staleTime: 1000 * 60 * 60,
  });
};


