// src/auth/AuthContext.jsx
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext();

function getInitialAuth() {
  const stored = localStorage.getItem('auth');
  return stored ? JSON.parse(stored) : { user: null, token: null, orders: [] };
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getInitialAuth);

  useEffect(() => {
    localStorage.setItem('auth', JSON.stringify(auth));
  }, [auth]);

  const value = useMemo(() => {
    const isAuthed = Boolean(auth.token);

    return {
      user: auth.user,
      token: auth.token,
      isAuthed,
      orders: auth.orders || [],

      login: async ({ email, password }) => {
        if (!email || !password) {
          throw new Error('Email and password are required.');
        }
        const fakeToken = `mock_${Date.now()}`;
        setAuth((prev) => ({ ...prev, user: { email }, token: fakeToken }));
      },

      logout: () => {
        setAuth({ user: null, token: null, orders: [] });
      },

      addOrder: (order) => {
        setAuth((prev) => ({ ...prev, orders: [order, ...(prev.orders || [])] }));
      },

      getOrderById: (id) => {
        return (auth.orders || []).find((o) => o.id === id) || null;
      },
    };
  }, [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}