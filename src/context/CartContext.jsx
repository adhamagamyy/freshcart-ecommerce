'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axiosInstance from '@/lib/axiosInstance';
import { ENDPOINTS } from '@/lib/endpoints';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(null);
  const [cartId, setCartId] = useState(null);
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [totalCartPrice, setTotalCartPrice] = useState(0);
  const [totalAfterDiscount, setTotalAfterDiscount] = useState(null);
  const [cartLoading, setCartLoading] = useState(false);

  const syncCartResponse = (data) => {
    const cartData = data?.data || null;
    setCart(cartData);
    setCartId(cartData?._id || data?.cartId || null);
    setNumOfCartItems(data?.numOfCartItems || 0);
    setTotalCartPrice(cartData?.totalCartPrice || 0);
    setTotalAfterDiscount(cartData?.totalAfterDiscount || null);
  };

  const resetCartState = () => {
    setCart(null);
    setCartId(null);
    setNumOfCartItems(0);
    setTotalCartPrice(0);
    setTotalAfterDiscount(null);
  };

  const getCart = useCallback(async () => {
    if (typeof window === 'undefined' || !localStorage.getItem('freshcart_token')) {
      resetCartState();
      return;
    }
    setCartLoading(true);
    try {
      const res = await axiosInstance.get(ENDPOINTS.CART);
      if (res.data.status === 'success') {
        syncCartResponse(res.data);
      }
    } catch {
      resetCartState();
    } finally {
      setCartLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      getCart();
    } else {
      resetCartState();
    }
  }, [isAuthenticated, getCart]);

  const addToCart = async (productId) => {
    if (!isAuthenticated) {
      toast.error('Please sign in first to add products to your cart');
      return { success: false, requireAuth: true };
    }
    try {
      const res = await axiosInstance.post(ENDPOINTS.CART, { productId });
      if (res.data.status === 'success') {
        // Re-fetch to ensure full populated product objects inside cart
        await getCart();
        toast.success(res.data.message || 'Product added successfully to cart!');
        return { success: true, data: res.data };
      }
      return { success: false };
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add product to cart');
      return { success: false };
    }
  };

  const updateCartItemQuantity = async (productId, count) => {
    if (count <= 0) {
      return removeCartItem(productId);
    }
    try {
      const res = await axiosInstance.put(ENDPOINTS.CART_ITEM(productId), { count });
      if (res.data.status === 'success') {
        syncCartResponse(res.data);
        toast.success('Cart updated successfully');
        return { success: true };
      }
      return { success: false };
    } catch {
      toast.error('Failed to update quantity');
      return { success: false };
    }
  };

  const removeCartItem = async (productId) => {
    try {
      const res = await axiosInstance.delete(ENDPOINTS.CART_ITEM(productId));
      if (res.data.status === 'success') {
        syncCartResponse(res.data);
        toast.success('Product removed from cart');
        return { success: true };
      }
      return { success: false };
    } catch {
      toast.error('Failed to remove item');
      return { success: false };
    }
  };

  const clearCart = async ({ silent = false } = {}) => {
    try {
      const res = await axiosInstance.delete(ENDPOINTS.CART);
      if (res.data.message === 'success' || res.data.status === 'success') {
        resetCartState();
        if (!silent) toast.success('Cart cleared successfully');
        return { success: true };
      }
      return { success: false };
    } catch {
      if (!silent) toast.error('Failed to clear cart');
      return { success: false };
    }
  };

  const applyCoupon = async (couponName) => {
    try {
      const res = await axiosInstance.put(ENDPOINTS.APPLY_COUPON, { couponName });
      if (res.data.status === 'success') {
        syncCartResponse(res.data);
        toast.success('Coupon applied successfully!');
        return { success: true, data: res.data };
      }
      return { success: false, message: res.data.message };
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid or expired coupon code';
      toast.error(msg);
      return { success: false, message: msg };
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartId,
        numOfCartItems,
        totalCartPrice,
        totalAfterDiscount,
        cartLoading,
        getCart,
        addToCart,
        updateCartItemQuantity,
        removeCartItem,
        clearCart,
        applyCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
