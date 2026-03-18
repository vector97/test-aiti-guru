import type { Product } from '@shared/api/products';
import type { SortOrder, SortState } from './sort-products';

const SORTABLE_FIELDS = new Set<string>(['title', 'brand', 'rating', 'price']);

export interface UrlTableState {
  page: number;
  sortState: SortState;
}

export function parseUrlState(searchParams: URLSearchParams): UrlTableState {
  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10) || 1);
  const sortField = searchParams.get('sort');
  const sortOrder = searchParams.get('order') as SortOrder | null;

  const field =
    sortField && SORTABLE_FIELDS.has(sortField) ? (sortField as keyof Product) : null;
  const order =
    sortOrder === 'ascend' || sortOrder === 'descend' ? sortOrder : null;

  return { page, sortState: { field, order } };
}

export function buildUrlSearchParams(
  prev: URLSearchParams,
  page: number,
  sortState: SortState
): URLSearchParams {
  const next = new URLSearchParams(prev);
  next.set('page', String(page));

  if (sortState.field && sortState.order) {
    next.set('sort', sortState.field);
    next.set('order', sortState.order);
  } else {
    next.delete('sort');
    next.delete('order');
  }
  
  return next;
}
