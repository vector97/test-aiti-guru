import React from 'react';
import { Button, Form, Input, InputNumber, Modal } from 'antd';
import type { Product } from '@shared/api/products';

interface AddProductFormValues {
  title: string;
  price: number;
  brand: string;
  sku: string;
}

interface AddProductModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (product: Omit<Product, 'id'>) => void;
}

export const AddProductModal: React.FC<AddProductModalProps> = ({ open, onClose, onSubmit }) => {
  const [form] = Form.useForm<AddProductFormValues>();

  const handleAdd = async () => {
    try {
      const values = await form.validateFields();

      onSubmit({
        title: values.title,
        price: values.price,
        brand: values.brand,
        description: '',
        discountPercentage: 0,
        rating: 0,
        stock: 0,
        category: '',
        thumbnail: '',
        images: [],
        sku: values.sku,
      });

      form.resetFields();
      onClose();
    } catch {}
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Добавление товара"
      open={open}
      onOk={handleAdd}
      onCancel={handleCancel}
      footer={[
        <Button key="cancel" onClick={handleCancel}>
          Отмена
        </Button>,

        <Button key="submit" type="primary" onClick={handleAdd}>
          Сохранить
        </Button>,
      ]}
      destroyOnHidden
    >
      <Form<AddProductFormValues> form={form} layout="vertical">
        <Form.Item
          name="title"
          label="Наименование"
          rules={[{ required: true, message: 'Введите наименование' }]}
        >
          <Input placeholder="Введите наименование товара" />
        </Form.Item>

        <Form.Item
          name="price"
          label="Цена"
          rules={[{ required: true, message: 'Введите цену' }]}
        >
          <InputNumber style={{ width: '100%' }} min={0} placeholder="Введите цену" />
        </Form.Item>

        <Form.Item
          name="brand"
          label="Вендор"
          rules={[{ required: true, message: 'Введите вендора' }]}
        >
          <Input placeholder="Введите вендора" />
        </Form.Item>
        
        <Form.Item
          name="sku"
          label="Артикул"
          rules={[{ required: true, message: 'Введите артикул' }]}
        >
          <Input placeholder="Введите артикул" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
