import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button, Spin, Table, App as AntdApp } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import type { TablePaginationConfig, TableProps } from 'antd/es/table';
import type { Product } from '@shared/api/products';
import { AddProductModal } from '@features/add-product';
import { useProductsTableData } from '../../api';
import {
  sortProducts,
  getSortStateFromSorter,
  parseUrlState,
  buildUrlSearchParams,
  type SortState,
} from '../../lib';
import { getProductsTableColumns } from '../../config';
import styles from './products-table.module.scss';

interface ProductsTableProps {
  searchQuery: string;
}

export const ProductsTable: React.FC<ProductsTableProps> = ({ searchQuery }) => {
  const { message } = AntdApp.useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const { page, sortState } = parseUrlState(searchParams);
  const { products, setProducts, loading, refetch } = useProductsTableData(searchQuery);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  const prevSearchQueryRef = useRef(searchQuery);
  const prevPageRef = useRef(page);
  const containerRef = useRef<HTMLDivElement>(null);

  const sortedProducts = useMemo(
    () => sortProducts(products, sortState.field, sortState.order),
    [products, sortState.field, sortState.order]
  );

  const columns = useMemo(
    () => getProductsTableColumns(sortState, styles),
    [sortState]
  );

  const updateUrl = useCallback(
    (newPage: number, newSort: SortState) => {
      setSearchParams(
        (prev) => buildUrlSearchParams(prev, newPage, newSort),
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const handleTableChange: TableProps<Product>['onChange'] = (pagination, __, sorter) => {
    const newSortState = getSortStateFromSorter(sorter);
    const newPage = pagination.current ?? 1;
    updateUrl(newPage, newSortState);

    if (newPage !== prevPageRef.current) {
      prevPageRef.current = newPage;
      containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    setProducts((prev) => [
      {
        ...product,
        id: Date.now(),
      },
      ...prev,
    ]);

    message.success('Товар успешно добавлен');
  };

  const handleSelectionChange = (keys: React.Key[]) => {
    setSelectedRowKeys(keys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: handleSelectionChange,
  };

  useEffect(() => {
    if (prevSearchQueryRef.current !== searchQuery) {
      prevSearchQueryRef.current = searchQuery;
      if (page !== 1) {
        updateUrl(1, sortState);
      }
    }
  }, [searchQuery, page, sortState, updateUrl]);

  useEffect(() => {
    prevPageRef.current = page;
  }, [page]);

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.header}>
        <div className={styles.title}>Все позиции</div>

        <div className={styles.headerActions}>
          <Button icon={<ReloadOutlined />} onClick={() => refetch()} />

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Добавить
          </Button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <Table<Product>
          className={styles.tableWrapper}
          rowKey="id"
          columns={columns}
          dataSource={sortedProducts}
          loading={false}
          locale={{
            emptyText: loading ? (
              <div className={styles.loadingBody}>
                <Spin size="large" />
              </div>
            ) : undefined,
          }}
          rowSelection={rowSelection}
        onChange={handleTableChange}
        pagination={
          {
            current: page,
            pageSize: 10,
            showTotal: (total, range) =>
              `Показано ${range[0]}–${range[1]} из ${total.toLocaleString('ru-RU')}`,
            className: styles.pagination,
          } as TablePaginationConfig
        }
        />
        {loading && (
          <div className={styles.loadingOverlay}>
            <Spin size="large" />
          </div>
        )}
      </div>

      {isAddModalOpen && (
        <AddProductModal
          open={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSubmit={handleAddProduct}
        />
      )}
    </div>
  );
};
