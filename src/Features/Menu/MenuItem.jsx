import PropTypes from 'prop-types';
// import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, increaseItemQuantity, decreaseItemQuantity, getCurrentQuantityById } from '../cart/cartSlice';
import './MenuItem.css';
import { Link } from 'react-router-dom';
import DeleteItem from '../cart/DeleteItem';

function MenuItem({ recipe }) {
    const dispatch = useDispatch();
    const { id, image_url, name, sold_out, price } = recipe;

    // Get the current quantity from the Redux store
    const quantity = useSelector(getCurrentQuantityById(id));

    // Handle adding the item to the cart
    function handleAddToCart() {
        const newItem = {
            id,
            name,
            image_url,
            price,
            quantity: 1,
            
        };
        dispatch(addItem(newItem));
    }

    function handleAdd() {
        dispatch(increaseItemQuantity(id ));
    }

    function handleSubtract() {
        if (quantity > 0) {
            dispatch(decreaseItemQuantity(id));
        }
    }

    return (
        <div className="child">
            <li key={id}>
                <img
                    src={image_url}
                    className={`${sold_out ? 'opacity-70 grayscale' : ''}`}
                    alt={name}
                />
                <h3 className="name">{name}</h3>
                {!sold_out ? (
                    <div className="flex flex-col gap-2">
                        <p className="price">Price: ${price.toFixed(2)}</p>
                        {quantity > 0 ? ( // Show quantity controls if the item is in the cart
                            <div className=" ml-2 flex items-center gap-3">
                                <button
                                    onClick={handleSubtract}
                                    className="small"
                                >
                                    -
                                </button>
                                <span>{quantity}</span>
                                <button
                                    onClick={handleAdd}
                                    className="small"
                                >
                                    +
                                </button>
                                <Link className='small' to="/cart">go</Link>
                                <DeleteItem id={id} />
                            </div>
                        ) : (
                            <button
                                onClick={handleAddToCart}
                                className="add-to-cart"
                            >
                                Add to cart
                            </button>
                        )}
                    </div>
                ) : (
                    <p>Sold out</p>
                )}
            </li>
        </div>
    );
}

MenuItem.propTypes = {
    recipe: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        ingredients: PropTypes.arrayOf(PropTypes.string).isRequired,
        sold_out: PropTypes.bool.isRequired,
        price: PropTypes.number.isRequired,
        image_url: PropTypes.string.isRequired,
    }).isRequired,
};

export default MenuItem;
