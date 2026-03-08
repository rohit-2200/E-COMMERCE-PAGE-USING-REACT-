import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';
import { CartProvider } from './state/CartContext';
import './index.css';
import { AuthProvider } from './auth/AuthContext';
import { WishlistProvider } from './state/WishlistContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <AuthProvider>
  <CartProvider>
    <WishlistProvider>
      <RouterProvider router={router} />
    </WishlistProvider>
  </CartProvider>
</AuthProvider>
</React.StrictMode>
);