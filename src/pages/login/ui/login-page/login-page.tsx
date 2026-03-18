import React from 'react';
import { LoginForm } from '@widgets/login-form';
import styles from './login-page.module.scss';

export const LoginPage: React.FC = () => (
  <div className={styles.page}>
    <LoginForm />
  </div>
);
