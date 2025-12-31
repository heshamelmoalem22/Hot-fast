import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import Menu ,{loader as menuLoader} from './Features/Menu/Menu';
import'./App.css';
import Home from './ui/Home';
import './index.css'; 
import AppLayout from './ui/AppLayout';
import Cart from './Features/cart/Cart';
import CreateOrder, {
  action as createOrderAction,
} from './Features/order/CreateOrder';

const router = createBrowserRouter([
  {element:<AppLayout/>,
    children:[

      {
        path: '/',
        element:<Home/>,
      },
      {
        path: '/menu',
        element: <Menu />,
        loader: menuLoader,
      },{ path: '/cart', element: <Cart /> },
      {
        path: '/order/new',
        element: <CreateOrder />,
        action: createOrderAction,
      },
    ]
  },
]);


function App() {
  
  return<div className='body'>
    <RouterProvider router={router} />
  </div> ;
}

export default App;
