// src/state/WishlistContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';

const WishlistContext = createContext();

function getInitial() {
  const s = localStorage.getItem('wishlist');
  return s ? JSON.parse(s) : [];
}

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(getInitial);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  function toggle(product) {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      return [product, ...prev];
    });
  }

  function remove(id) {
    setWishlist((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <WishlistContext.Provider value={{ wishlist, toggle, remove }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider');
  return ctx;
}