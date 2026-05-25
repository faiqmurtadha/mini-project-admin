import { useState, useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Login() {
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [username, setUsername] = useState('emilys'); // Default dummyjson user
  const [password, setPassword] = useState('emilyspass');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password, expiresInMins: 60 }),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login gagal');
      
      localStorage.setItem('token', data.accessToken);
      login(data); // Set user di context
      navigate('/', { replace: true }); // Redirect ke halaman utama
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Jika user sudah login, redirect ke halaman utama
  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Sign In</h2>
        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded-md">{error}</div>}
        <form onSubmit={handleSubmit}>
          <Input label="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <div className="mt-6">
            <Button type="submit" variant="primary" className="w-full justify-center">{loading ? 'Loading...' : 'Login'}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}