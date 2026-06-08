import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const initialState = {
  cart: JSON.parse(localStorage.getItem('cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('wishlist') || '[]'),
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  darkMode: localStorage.getItem('darkMode') === 'true',
  orders: JSON.parse(localStorage.getItem('orders') || '[]'),
};

function reducer(state, action) {
  let newCart, newWishlist;
  switch (action.type) {
    case 'ADD_TO_CART': {
      const exists = state.cart.find(i => i.id === action.item.id && i.size === action.item.size && i.color === action.item.color);
      newCart = exists
        ? state.cart.map(i => (i.id === action.item.id && i.size === action.item.size && i.color === action.item.color) ? { ...i, qty: i.qty + (action.item.qty || 1) } : i)
        : [...state.cart, { ...action.item, qty: action.item.qty || 1 }];
      return { ...state, cart: newCart };
    }
    case 'REMOVE_FROM_CART':
      newCart = state.cart.filter((_, i) => i !== action.index);
      return { ...state, cart: newCart };
    case 'UPDATE_QTY':
      newCart = state.cart.map((item, i) => i === action.index ? { ...item, qty: action.qty } : item);
      return { ...state, cart: newCart };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST':
      const inWishlist = state.wishlist.find(i => i.id === action.item.id);
      newWishlist = inWishlist ? state.wishlist.filter(i => i.id !== action.item.id) : [...state.wishlist, action.item];
      return { ...state, wishlist: newWishlist };
    case 'REMOVE_FROM_WISHLIST':
      return { ...state, wishlist: state.wishlist.filter(i => i.id !== action.id) };
    case 'SET_USER':
      return { ...state, user: action.user };
    case 'LOGOUT':
      return { ...state, user: null };
    case 'TOGGLE_DARK':
      return { ...state, darkMode: !state.darkMode };
    case 'ADD_ORDER':
      return { ...state, orders: [action.order, ...state.orders], cart: [] };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(state.cart)); }, [state.cart]);
  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(state.wishlist)); }, [state.wishlist]);
  useEffect(() => { localStorage.setItem('user', JSON.stringify(state.user)); }, [state.user]);
  useEffect(() => { localStorage.setItem('orders', JSON.stringify(state.orders)); }, [state.orders]);
  useEffect(() => {
    localStorage.setItem('darkMode', state.darkMode);
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <AppContext.Provider value={{ ...state, dispatch, cartTotal, cartCount }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
