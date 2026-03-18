import React, { useCallback, useState } from 'react';
import { Layout } from 'antd';
import { ProductsTable } from '@widgets/products-table';
import { ProductsSearch } from '@widgets/products-search';
import styles from './products-page.module.scss';

const { Header, Content } = Layout;

export const ProductsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  return (
    <Layout className={styles.layout}>
      <Header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.title}>Товары</div>
          
          <ProductsSearch onSearchChange={handleSearchChange} />
        </div>
      </Header>

      <Content className={styles.content}>
        <ProductsTable searchQuery={searchQuery} />
      </Content>
    </Layout>
  );
};
