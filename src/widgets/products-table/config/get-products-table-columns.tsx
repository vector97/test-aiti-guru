import { Button } from 'antd';
import { EllipsisOutlined, PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { Product } from '@shared/api/products';
import type { SortState } from '../lib';

export const getProductsTableColumns = (
  sortState: SortState,
  styles: Record<string, string>
): ColumnsType<Product> => [
  {
    title: 'Наименование',
    dataIndex: 'title',
    key: 'title',
    width: 280,
    sorter: true,
    sortOrder: sortState.field === 'title' ? sortState.order : null,
    render: (value: string, record) => (
      <div className={styles.nameCell}>
        <div className={styles.nameThumb}>
          {record.thumbnail ? (
            <img src={record.thumbnail} alt="" />
          ) : (
            <div className={styles.nameThumbPlaceholder} />
          )}
        </div>

        <div className={styles.nameText}>
          <span className={styles.nameMain}>{value}</span>
          <span className={styles.nameSecondary}>{record.category}</span>
        </div>
      </div>
    ),
  },
  {
    title: 'Вендор',
    dataIndex: 'brand',
    key: 'brand',
    width: 100,
    sorter: true,
    sortOrder: sortState.field === 'brand' ? sortState.order : null,
    render: (value: string) => <span className={styles.vendorCell}>{value}</span>,
  },
  {
    title: 'Артикул',
    dataIndex: 'sku',
    key: 'sku',
    width: 120,
    render: (_, record) => record.sku ?? record.id.toString(),
  },
  {
    title: 'Оценка',
    dataIndex: 'rating',
    key: 'rating',
    width: 90,
    sorter: true,
    sortOrder: sortState.field === 'rating' ? sortState.order : null,
    render: (value: number) => {
      const text = `${value.toFixed(1)}/5`;

      return <span className={value < 3 ? styles.ratingLow : undefined}>{text}</span>;
    },
  },
  {
    title: 'Цена, ₽',
    dataIndex: 'price',
    key: 'price',
    width: 120,
    sorter: true,
    sortOrder: sortState.field === 'price' ? sortState.order : null,
    render: (value: number) => (
      <span className={styles.priceCell}>
        {new Intl.NumberFormat('ru-RU', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value)}
      </span>
    ),
  },
  {
    title: '',
    key: 'actions',
    width: 140,
    render: () => (
      <div className={styles.actionsCell}>
        <Button type="primary" shape="round" icon={<PlusOutlined />} />
        <Button shape="round" icon={<EllipsisOutlined />} />
      </div>
    ),
  },
];
