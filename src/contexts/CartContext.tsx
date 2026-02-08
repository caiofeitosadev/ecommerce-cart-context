import { createContext } from 'react';
import type { ProductData } from '../pages/home';

export interface CartProps {
  id: string;
  title: string;
  description: string;
  price: number;
  cover: string;
  amount: number;
  total: number;
}

export interface CartContextData {
  cart: CartProps[];
  addToCart: (newItem: ProductData) => void;
  removeFromCart: (product: CartProps) => void;
  cartAmount: number;
  subTotal: number;
}

export const CartContext = createContext({} as CartContextData);
