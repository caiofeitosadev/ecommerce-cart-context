import { createBrowserRouter } from 'react-router';
import Home from './pages/home';
import { Layout } from './components/layout';
import Cart from './pages/cart';
import Product from './pages/product';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      {
        path: '/cart',
        element: <Cart />,
      },
      {
        path: '/products/:id',
        element: <Product />,
      },
    ],
  },
]);
