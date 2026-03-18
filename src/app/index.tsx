import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider, App as AntdApp } from 'antd';
import { AppRouter } from './providers/router';
import { AuthProvider } from '@shared/auth';

export const RootApp: React.FC = () => (
  <React.StrictMode>
    <ConfigProvider>
      <AntdApp>
        <BrowserRouter>
          <AuthProvider>
            <AppRouter />
          </AuthProvider>
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  </React.StrictMode>
);
