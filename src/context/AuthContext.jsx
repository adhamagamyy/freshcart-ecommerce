'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import axiosInstance from '@/lib/axiosInstance';
import { ENDPOINTS } from '@/lib/endpoints';

const AuthContext = createContext();

const getStoredToken = () => {
  if (typeof window === 'undefined') return null;
  const fromStorage = localStorage.getItem('freshcart_token');
  if (fromStorage) return fromStorage;
  const match = document.cookie.match(/(?:^|;\s*)freshcart_token=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : null;
};

const syncServerCookie = async (newToken) => {
  try {
    if (newToken) {
      await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: newToken }),
      });
    } else {
      await fetch('/api/auth/session', { method: 'DELETE' });
    }
  } catch {
    // Fallback client cookie
    if (typeof document !== 'undefined') {
      if (newToken) {
        document.cookie = `freshcart_token=${encodeURIComponent(newToken)}; path=/; max-age=604800; SameSite=Lax`;
      } else {
        document.cookie = 'freshcart_token=; path=/; max-age=0; SameSite=Lax';
      }
    }
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const savedToken = getStoredToken();
    if (savedToken) {
      try {
        const decoded = jwtDecode(savedToken);
        setToken(savedToken);
        setUser(decoded);
        // Verify token validity with Route API via Next.js route handler
        fetch('/api/auth/session')
          .then((r) => r.json())
          .then((data) => {
            if (!data.authenticated && data.user === null) {
              // Ensure cookie is synced if token came from localStorage
              syncServerCookie(savedToken);
            }
          })
          .catch(() => {});
      } catch {
        localStorage.removeItem('freshcart_token');
        syncServerCookie(null);
      }
    }
    setAuthReady(true);
  }, []);

  const persistToken = useCallback(async (newToken) => {
    if (newToken) {
      localStorage.setItem('freshcart_token', newToken);
      setToken(newToken);
      try {
        setUser(jwtDecode(newToken));
      } catch {
        setUser(null);
      }
      await syncServerCookie(newToken);
    } else {
      localStorage.removeItem('freshcart_token');
      setToken(null);
      setUser(null);
      await syncServerCookie(null);
    }
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await axiosInstance.post(ENDPOINTS.SIGNIN, { email, password });
      if (res.data.message === 'success' || res.data.token) {
        await persistToken(res.data.token);
        if (res.data.user) {
          localStorage.setItem('freshcart_user', JSON.stringify(res.data.user));
        }
        return { success: true, user: res.data.user };
      }
      return { success: false, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Login failed. Please check your credentials.',
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await axiosInstance.post(ENDPOINTS.SIGNUP, userData);
      if (res.data.message === 'success' || res.data.token) {
        await persistToken(res.data.token);
        if (res.data.user) {
          localStorage.setItem('freshcart_user', JSON.stringify(res.data.user));
        }
        return { success: true, user: res.data.user };
      }
      return { success: false, message: res.data.message };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Registration failed. Please try again.',
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    localStorage.removeItem('freshcart_user');
    await persistToken(null);
  };

  const verifyToken = async () => {
    try {
      const res = await axiosInstance.get(ENDPOINTS.VERIFY_TOKEN);
      return { success: true, decoded: res.data.decoded };
    } catch {
      return { success: false };
    }
  };

  const forgotPassword = async (email) => {
    try {
      const res = await axiosInstance.post(ENDPOINTS.FORGOT_PASSWORD, { email });
      return { success: true, data: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to send reset code.',
      };
    }
  };

  const verifyResetCode = async (resetCode) => {
    try {
      const res = await axiosInstance.post(ENDPOINTS.VERIFY_RESET_CODE, { resetCode });
      return { success: true, data: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Invalid or expired reset code.',
      };
    }
  };

  const resetPassword = async (email, newPassword) => {
    try {
      const res = await axiosInstance.put(ENDPOINTS.RESET_PASSWORD, { email, newPassword });
      if (res.data.token) {
        await persistToken(res.data.token);
      }
      return { success: true, data: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to reset password.',
      };
    }
  };

  const changePassword = async (currentPassword, password, rePassword) => {
    try {
      const res = await axiosInstance.put(ENDPOINTS.CHANGE_PASSWORD, {
        currentPassword,
        password,
        rePassword,
      });
      if (res.data.token) {
        await persistToken(res.data.token);
      }
      return { success: true, data: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to change password.',
      };
    }
  };

  const updateProfile = async (name, email, phone) => {
    try {
      const res = await axiosInstance.put(ENDPOINTS.UPDATE_ME, { name, email, phone });
      if (res.data.user) {
        setUser((prev) => ({ ...prev, ...res.data.user }));
        localStorage.setItem('freshcart_user', JSON.stringify(res.data.user));
      }
      return { success: true, data: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to update user details.',
      };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        userId: user?.id || user?._id || null,
        isAuthenticated: !!token,
        authReady,
        loading,
        login,
        register,
        logout,
        verifyToken,
        forgotPassword,
        verifyResetCode,
        resetPassword,
        changePassword,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
