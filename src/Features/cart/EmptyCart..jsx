// import LinkButton from '../../ui/LinkButton';

import { Link } from "react-router-dom";
import"./Cart.css"
function EmptyCart() {
  return (
    <div className="cartPage">
      <div className="cart">

      <Link to="/menu">&larr; Back to menu</Link>

      <p className="mt-7 font-semibold">
        Your cart is still empty. Start adding some pizzas :)
      </p>
      </div>
    </div>
  );
}

export default EmptyCart;
