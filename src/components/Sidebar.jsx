import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaHouse, FaBoxesStacked, FaChevronLeft, FaChevronRight, FaArrowRightFromBracket } from "react-icons/fa6";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const { logout } = useContext(AuthContext);
  const location = useLocation();

  const menuItems = [
    { id: 'home', path: '/', icon: <FaHouse />, label: 'Home' },
    { id: 'products', path: '/products', icon: <FaBoxesStacked />, label: 'Product' },
  ];

  return (
    <>
      {/* Tombol Toggle */}
      <button
        onClick={toggleSidebar}
        className={`fixed top-1/2 z-50 flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-600 shadow-md hover:bg-gray-100 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out ${
          isOpen ? 'left-64' : 'left-20'
        }`}
        aria-label={isOpen ? 'Close sidebar' : 'Open sidebar'}
      >
        {isOpen ? <FaChevronLeft /> : <FaChevronRight />}
      </button>

      <aside
        className={`bg-gray-900 text-gray-100 fixed top-16 bottom-0 left-0 flex flex-col justify-between p-4 z-40 transition-[width] duration-300 ease-in-out ${
          isOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className={`w-full flex items-center px-4 py-2.5 rounded-lg transition-colors text-sm font-medium ${
                isOpen ? 'justify-start' : 'justify-center'
              } ${
                location.pathname === item.path
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-800 text-gray-300'
              }`}
              title={item.label}
            >
              {item.icon}
              <span
                className={`whitespace-nowrap transition-all duration-200 ${
                  isOpen ? 'ml-3 opacity-100' : 'ml-0 w-0 opacity-0'
                }`}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </div>
        <button
          onClick={logout}
          className={`w-full flex items-center px-4 py-2.5 rounded-lg text-sm font-medium bg-red-900/40 text-red-400 hover:bg-red-900/60 border border-red-800/50 transition-colors ${isOpen ? 'justify-start' : 'justify-center'}`}
          title="Logout"
        >
          <FaArrowRightFromBracket />
          <span className={`whitespace-nowrap transition-all duration-200 ${isOpen ? 'ml-3 opacity-100' : 'ml-0 w-0 opacity-0'}`}>Logout</span>
        </button>
      </aside>
    </>
  );
}