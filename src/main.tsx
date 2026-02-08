import { createRoot } from 'react-dom/client';
import './index.css';
import { router } from './App.tsx';
import { RouterProvider } from 'react-router';
import { CartProvider } from './contexts/CartProvider.tsx';
import { ToastContainer } from 'react-toastify';

createRoot(document.getElementById('root')!).render(
  <CartProvider>
    <ToastContainer />
    <RouterProvider router={router} />
  </CartProvider>,
);
