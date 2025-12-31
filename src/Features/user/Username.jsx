import { useSelector } from 'react-redux';

function Username() {
  const userName = useSelector((state) => state.user.username);
  if (!userName) return null;

  return <div className="text font-bold italic md:block">Welcome, {userName} ❤</div>;
}

export default Username;
