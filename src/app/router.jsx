import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Home from '../pages/Home';
import Products from '../pages/Products';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import NotFound from '../pages/NotFound';
import Login from '../pages/Login';
import RequireAuth from '../auth/RequireAuth';
import Orders from '../pages/Orders';
import OrderDetails from '../pages/OrderDetails';
import Wishlist from '../pages/Wishlist';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'products', element: <Products /> },
      { path: 'products/:id', element: <ProductDetails /> },
      { path: 'cart', element: <Cart /> },
      { path: 'checkout', element:( <RequireAuth> <Checkout /> </RequireAuth>)},
      { path: 'login', element: <Login /> },
      { path: 'login', element: <Login /> },
      { path: 'checkout', element:
          <RequireAuth>
            <Checkout />
          </RequireAuth>
      },
      { path: 'wishlist', element: <Wishlist /> },
      { path: 'account/orders', element:
          <RequireAuth>
            <Orders />
          </RequireAuth>
      },
      { path: 'account/orders/:id', element:
          <RequireAuth>
            <OrderDetails />
          </RequireAuth>
      },
    ],
  },
]);