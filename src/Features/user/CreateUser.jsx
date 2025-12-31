import { useState } from 'react';
import Button from '../../ui/Button';
import'./Button.css';

import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { updateName } from './userSlice';
// import Button from '../../ui/Button';

function CreateUser() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();

    if (!username) return;
    dispatch(updateName(username));
    
    navigate('/menu');
  }

  return (
    <form onSubmit={handleSubmit} className='mb-20'>
      <p className="relative text-center text-2xl font-bold text-white md:text-base">
        👋 Welcome! Please start by telling us your name:
      </p>

      <input
  type="text"
  placeholder="Your full name"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  className="input ml-20 mt-5 mb-8 px-4 py-2 border rounded-md border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
/>

      {username !== '' && (
        <div className="homeButton">
          <Button className="" type="primary">ordering</Button>
        </div>
      )}
    </form>
  );
}

export default CreateUser;