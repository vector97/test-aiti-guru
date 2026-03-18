import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from '@pages/login';
import { ProductsPage } from '@pages/products';
import { useAuth } from '@shared/auth';

const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export const AppRouter: React.FC = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/products"
      element={
        <PrivateRoute>
          <ProductsPage />
        </PrivateRoute>
      }
    />
    <Route path="*" element={<Navigate to="/products" replace />} />
  </Routes>
);
