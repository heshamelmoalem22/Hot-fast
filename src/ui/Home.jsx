import { useSelector } from 'react-redux';
import CreateUser from '../Features/user/CreateUser';
import Button from './Button';

function Home() {
  const userName = useSelector((state) => state.user.username);

  return (
    <div className="relative min-h-screen bg-gray-100">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/pexels-thiago-diniz-420898760-15344190.jpg)' }}
      ></div>

      {/* Overlay for Text Visibility */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Content */}
      <div className="relative flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-center text-2xl font-bold text-white mb-10">
          The best pizza
          <br />
          Straight out of the oven, straight to you
        </h1>

        {userName === "" ? (
          <CreateUser />
        ) : (
          <Button to="/menu">Continue Ordering</Button>
        )}
      </div>
    </div>
  );
}

export default Home;
