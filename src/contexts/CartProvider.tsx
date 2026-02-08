import { useState, type ReactNode } from 'react';
import { CartContext, type CartProps } from './CartContext';
import type { ProductData } from '../pages/home';
import { Bounce, toast } from 'react-toastify';

interface CartContextProvider {
  children: ReactNode;
}

export const CartProvider = ({ children }: CartContextProvider) => {
  const [cart, setCart] = useState<CartProps[]>([]);
  const subTotal = cart.reduce(
    (acc, item) => acc + item.price * item.amount,
    0,
  );

  function addToCart(newItem: ProductData) {
    const indexItem = cart.findIndex((cartItem) => cartItem.id === newItem.id);
    if (indexItem !== -1) {
      const cartList = [...cart];
      const amount = cartList[indexItem].amount + 1;
      const price = cartList[indexItem].price;
      cartList[indexItem] = {
        ...cartList[indexItem],
        amount,
        total: amount * price,
      };
      setCart(cartList);
      toast.success('Produto adicionado com sucesso!', {
        position: 'bottom-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: 'light',
        transition: Bounce,
      });
      return;
    }

    const data = {
      ...newItem,
      amount: 1,
      total: newItem.price,
    };
    setCart((product) => [...product, data]);
    toast.success('Produto adicionado com sucesso!', {
      position: 'bottom-right',
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: 'light',
      transition: Bounce,
    });
  }

  function removeFromCart(product: CartProps) {
    const indexItem = cart.findIndex((cartItem) => cartItem.id === product.id);
    if (cart[indexItem].amount > 1) {
      const cartList = [...cart];
      const amount = cartList[indexItem].amount - 1;
      const price = cartList[indexItem].price;
      cartList[indexItem] = {
        ...cartList[indexItem],
        amount,
        total: amount * price,
      };
      setCart(cartList);

      return;
    }
    const removedItem = cart.filter((item) => item.id !== product.id);
    setCart(removedItem);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        cartAmount: cart.length,
        subTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
