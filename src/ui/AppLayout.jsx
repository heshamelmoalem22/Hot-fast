import { useEffect, useState } from 'react';
import Header from './Header';
import Loader from './Loader';
// import CartOverview from '../features/cart/CartOverview';
import { Outlet } from 'react-router-dom';
function AppLayout() {
    // const navigation = useNavigation();
    // const isLoading = navigation.state === 'loading';
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      // Simulate a loading delay
      setTimeout(() => setLoading(false), 1000);
    }, []);
    return (
      <div>
        {loading && <Loader />}
  
        <Header />
  
        <div >
          <main >
            <Outlet />
          </main>
        </div>
  
        {/* <CartOverview /> */}
      </div>
    );
  }
  
  export default AppLayout;