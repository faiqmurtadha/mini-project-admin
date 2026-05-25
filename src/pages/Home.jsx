import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h1 className="text-6xl font-bold mb-2 text-center">Welcome Back!</h1>
      <p className="text-2xl text-blue-600 font-semibold text-center font-display-">{user?.firstName} {user?.lastName}</p>
    </div>
  );
}