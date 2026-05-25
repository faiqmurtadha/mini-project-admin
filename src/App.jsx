import { useContext, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Products from './pages/Products';

// Wrapper untuk rute yang memerlukan autentikasi
function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext);
  // Jika tidak ada user, redirect ke halaman login
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  // Jika ada user, tampilkan konten yang diminta
  return children;
}

// Komponen MainLayout sekarang hanya bertanggung jawab untuk layout.
// Logika autentikasi dipindahkan ke ProtectedRoute.
function MainLayout() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex pt-16">
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <main className={`p-8 w-full min-h-[calc(100vh-64px)] transition-all duration-300 ease-in-out ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
          <Routes>
            {/* Rute-rute ini sekarang berada di dalam MainLayout yang dilindungi */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Rute untuk halaman login */}
        <Route path="/login" element={<Login />} />

        {/* Rute yang dilindungi, mencakup semua path selain /login */}
        <Route 
          path="/*" 
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </AuthProvider>
  );
}