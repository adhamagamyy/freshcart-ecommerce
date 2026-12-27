'use client';

import React from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#1f2937',
                color: '#fff',
                borderRadius: '12px',
                fontSize: '13px',
                fontWeight: '500',
              },
              success: {
                iconTheme: {
                  primary: '#0aad0a',
                  secondary: '#fff',
                },
              },
            }}
          />
          {children}
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
