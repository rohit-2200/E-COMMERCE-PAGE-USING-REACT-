import { createContext, useReducer, useContext, useMemo, useEffect } from 'react';
import { cartReducer, initialCartState } from './cartReducer';

const CartContext = createContext();

function getInitialState() {
  const stored = localStorage.getItem('cart');
  return stored ? JSON.parse(stored) : initialCartState;
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState, getInitialState);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state));
  }, [state]);

  const value = useMemo(
    () => ({
      items: state.items,
      dispatch,
      itemCount: state.items.reduce(
        (total, item) => total + item.quantity,
        0,
      ),
      totalPrice: state.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
    }),
    [state.items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return context;
}