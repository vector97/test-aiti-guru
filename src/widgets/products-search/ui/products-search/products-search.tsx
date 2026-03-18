import React, { useEffect, useState } from 'react';
import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import styles from './products-search.module.scss';

interface ProductsSearchProps {
  onSearchChange: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
}

export const ProductsSearch: React.FC<ProductsSearchProps> = React.memo(({
  onSearchChange,
  placeholder = 'Найти',
  debounceMs = 400,
}) => {
  const [value, setValue] = useState('');
  const [debouncedValue, setDebouncedValue] = useState('');

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebouncedValue(value.trim());
    }, debounceMs);
    
    return () => window.clearTimeout(id);
  }, [value, debounceMs]);

  useEffect(() => {
    onSearchChange(debouncedValue);
  }, [debouncedValue, onSearchChange]);

  const inputStyles = {
    root: { backgroundColor: '#f3f4f6', border: 'none', borderRadius: 6, padding: 15 },
    input: { backgroundColor: '#f3f4f6', border: 'none' },
    prefix: { backgroundColor: '#f3f4f6', paddingRight: 5 },
    suffix: { backgroundColor: '#f3f4f6' },
  };

  return (
    <Input
      className={styles.input}
      placeholder={placeholder}
      allowClear
      prefix={<SearchOutlined />}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      styles={inputStyles}
      variant="filled"
    />
  );
});
