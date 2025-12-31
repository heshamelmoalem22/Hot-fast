import { useSelector } from 'react-redux';
// import { formatCurrency } from '../../utils/helpers';
import DeleteItem from './DeleteItem';
import UpdateItemQuantity from './UpdateItemQuantity';
import { getCurrentQuantityById } from './cartSlice';
import PropTypes from 'prop-types';
// import './Cart.css';
import'./CartItem.css';

function CartItem({ item }) {
  const { id,name, quantity,image_url,price } = item;

  const currentQuantity = useSelector(getCurrentQuantityById(id));
  const totalPrice = quantity * price;
 

  return (
    <li   className=" cart-list mr-5 py-3 mb-4 flex items-center justify-around">
      <div key={id} className='flex items-center justify-around gap-7' >
      <img className="imgInCart"
        src={image_url}
        alt={name} />
      <p className="text-lg ">
        {quantity}&times; {name}
      </p>
      </div>
      <div className="flex items-center justify-between sm:gap-4 p-3">

        <UpdateItemQuantity
          pizzaId={id}
          currentQuantity={currentQuantity}
        />
       <DeleteItem id={id} />
        <p className="text-lg font-bold mr-1">{(totalPrice)}$</p> 
      </div>
    </li>
  );
}
CartItem.propTypes = {
    item: PropTypes.shape({
      id: PropTypes.number.isRequired,
      image_url: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      quantity: PropTypes.number.isRequired,
      price: PropTypes.number.isRequired,
      // totalPrice: PropTypes.number.isRequired,
    }).isRequired,
  };

export default CartItem;