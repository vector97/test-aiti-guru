import type { SorterResult } from 'antd/es/table/interface';
import type { Product } from '@shared/api/products';

export type SortOrder = 'ascend' | 'descend' | null;

export interface SortState {
  field: keyof Product | null;
  order: SortOrder;
}

export function sortProducts<T extends Product>(
  products: T[],
  field: keyof Product | null,
  order: SortOrder
): T[] {
  if (!field || !order) {
    return products;
  }

  return [...products].sort((a, b) => {
    const aValue = a[field];
    const bValue = b[field];

    if (aValue === bValue) {
      return 0;
    }

    if (aValue == null) {
      return 1;
    }

    if (bValue == null) {
      return -1;
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return order === 'ascend' ? aValue - bValue : bValue - aValue;
    }

    const aStr = String(aValue).toLowerCase();
    const bStr = String(bValue).toLowerCase();

    if (aStr === bStr) {
      return 0;
    }

    if (order === 'ascend') {
      return aStr > bStr ? 1 : -1;
    }

    return aStr < bStr ? 1 : -1;
  });
}

export function getSortStateFromSorter(
  sorter: SorterResult<Product> | SorterResult<Product>[]
): SortState {
  if (!sorter || Array.isArray(sorter)) {
    return { field: null, order: null };
  }

  return {
    field: sorter.field as keyof Product,
    order: sorter.order ?? null,
  };
}
