import React from 'react';
import { Button, Checkbox, Form, Input, Typography } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { useLogin } from '@features/auth';
import styles from './login-form.module.scss';

interface LoginFormValues {
  username: string;
  password: string;
  remember: boolean;
}

export const LoginForm: React.FC = () => {
  const { submitLogin, loading, error } = useLogin();

  const handleLogIn = (values: LoginFormValues) => {
    submitLogin({
      username: values.username,
      password: values.password,
      remember: values.remember,
    });
  };

  return (
    <div className={styles.card}>
      <div className={styles.logoWrapper}>
        <img src="/logo.svg" alt="Логотип" className={styles.logo} />
      </div>

      <Typography.Title level={2} className={styles.title}>
        Добро пожаловать!
      </Typography.Title>

      <Typography.Paragraph className={styles.subtitle}>
        Пожалуйста, авторизуйтесь
      </Typography.Paragraph>

      <Form<LoginFormValues>
        layout="vertical"
        onFinish={handleLogIn}
        initialValues={{ remember: true }}
      >
        <Form.Item
          label="Логин"
          name="username"
          rules={[{ required: true, message: 'Введите логин' }]}
        >
          <Input placeholder="Введите логин" prefix={<UserOutlined />} allowClear />
        </Form.Item>

        <Form.Item
          label="Пароль"
          name="password"
          rules={[{ required: true, message: 'Введите пароль' }]}
        >
          <Input.Password placeholder="Введите пароль" prefix={<LockOutlined />} />
        </Form.Item>

        <Form.Item name="remember" valuePropName="checked">
          <Checkbox>Запомнить данные</Checkbox>
        </Form.Item>

        {error && (
          <Typography.Paragraph type="danger" style={{ marginBottom: 16 }}>
            {error}
          </Typography.Paragraph>
        )}

        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            Войти
          </Button>
        </Form.Item>

        <div className={styles.separator}>
          <span className={styles.separatorLine} />
          <span className={styles.separatorText}>или</span>
          <span className={styles.separatorLine} />
        </div>

        <div className={styles.footer}>
          <span>Нет аккаунта?</span>
          
          <button type="button" className={styles.link}>
            Создать
          </button>
        </div>
      </Form>
    </div>
  );
};
