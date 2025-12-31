// import React from 'react'

import { deleteItem } from './cartSlice';
import { useDispatch } from 'react-redux';
import PropTypes from 'prop-types';
import './DeleteButton.css';

function DeleteItem({ id }) {
    const dispatch = useDispatch();
    
    return (
        <button className='ml-2 DeleteButton' onClick={() => dispatch(deleteItem(id))}>
            X
        </button>
    );
}

DeleteItem.propTypes = {
    id: PropTypes.number.isRequired,
};

export default DeleteItem;
