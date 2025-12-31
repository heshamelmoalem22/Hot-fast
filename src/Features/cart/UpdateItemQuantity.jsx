/* eslint-disable react/prop-types */
import { useDispatch } from 'react-redux';
// import Button from '../../ui/Button';
import { decreaseItemQuantity, increaseItemQuantity } from './cartSlice';

// import PropTypes from 'prop-types';

function UpdateItemQuantity({pizzaId, currentQuantity }) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-2 md:gap-3 ml-2">
      <button className='bg-red-500 text-white font-bold w-9 h-9 rounded-2xl'
        
        onClick={() => dispatch(decreaseItemQuantity(pizzaId))}
      >
        -
      </button>
      <span className="text-sm font-medium">{currentQuantity}</span>
      <button
        className='bg-green-500 text-white font-bold w-9 h-9 rounded-2xl'
        onClick={() => dispatch(increaseItemQuantity(pizzaId))}
      >
        +
      </button>
      
    </div>
  );
}



export default UpdateItemQuantity;