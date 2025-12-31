import { useDispatch, useSelector } from "react-redux"
import { getCart,clearCart } from "./cartSlice";
import EmptyCart from "./EmptyCart.";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import { getTotalCartPrice, getTotalCartQuantity  } from './cartSlice';
import"./Cart.css"

function Cart() {
    const username=useSelector(state=>state.user.username);
    const cart=useSelector(getCart);
    const dispatch=useDispatch();
    const totalCartQuantity = useSelector(getTotalCartQuantity);
    const totalCartPrice = useSelector(getTotalCartPrice);
    // if (!totalCartQuantity) return null;
    if(!totalCartQuantity) return <EmptyCart/>;
  return (
    <div className="cartPage" >
        <div className="cart">
        <Link to='/menu' className="cartLink">&larr; Back to menu</Link>
        <h2 className="mt-3  text-black cartTitle ">Your cart mr`{username}`, you order {totalCartQuantity} items</h2>
        <h2 className="mt-2  text-black cartTitle "> the price will be:<span>{totalCartPrice}$</span></h2>
        <h3 className="mt-2 mb-4  text-lg "> we love you ❤</h3>
        <ul >
            {cart.map((item)=>(
                <CartItem item={item} key={item.id} />
            ))}
        </ul>
        <div className="mt-6 space-x-2">
            <Link to="/order/new" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4  rounded-3xl">
                Order Pizza
            </Link>
            <button onClick={()=>dispatch(clearCart())} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-3xl">Clear cart</button>
           
        </div>
        </div>
      
    </div>
  );
}

export default Cart