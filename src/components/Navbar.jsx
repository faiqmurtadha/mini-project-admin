import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user } = useContext(AuthContext);

  return (
    <nav className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 h-16 z-30 flex items-center justify-between px-6 shadow-sm">
      <div className="text-xl font-bold text-blue-600 ml-4">MiniProject Admin</div>
      <div className="flex items-center gap-3">
        <img src={user?.image} alt="avatar" className="w-8 h-8 rounded-full border" />
        <span className="text-sm font-medium text-gray-700">{user?.firstName} {user?.lastName}</span>
      </div>
    </nav>
  );
}