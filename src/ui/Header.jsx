import { Link } from 'react-router-dom';
import SearchOrder from '../features/order/SearchOrder';
// import Username from '../features/user/Username';
import './Header.css';
import Username from '../Features/user/Username';

function Header() {
  return (
    <header className=" fixed top-0 left-0 w-full z-50 bg-orange-600 text-white p-4 flex items-center justify-between">
    <div className="flex items-center">
      <Link to="/" className="Link">
        Fresh🍔&Hot🍕
      </Link>
    </div>
    <SearchOrder />
    <Username/>
  </header>
  );
}

export default Header;