import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { useAuth } from '../../contexts/AuthContext';

export default function Login() {
  const { login }   = useAuth();
  const navigate    = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, data.admin);
      navigate('/admin');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4
                    bg-white dark:bg-dark-900 transition-colors">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm">

        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gold-500/10 border border-gold-500/25
                          flex items-center justify-center text-3xl mx-auto mb-4">
            🎵
          </div>
          <h1 className="font-amharic font-bold text-2xl text-gray-800 dark:text-gray-100">
            Admin Login
          </h1>
          <p className="text-gray-500 text-sm mt-1">ቃለ ሕይወት ባማ ኳየር</p>
        </div>

        <div className="bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700
                        rounded-3xl p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1.5 font-medium uppercase tracking-wide">
                Username
              </label>
              <input
                type="text"
                value={form.username}
                onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-dark-700
                           border border-gray-200 dark:border-dark-600 text-gray-800
                           dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600
                           focus:outline-none focus:border-gold-500/60 focus:ring-2
                           focus:ring-gold-500/15 transition-all"
                placeholder="admin"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1.5 font-medium uppercase tracking-wide">
                Password
              </label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-dark-700
                           border border-gray-200 dark:border-dark-600 text-gray-800
                           dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600
                           focus:outline-none focus:border-gold-500/60 focus:ring-2
                           focus:ring-gold-500/15 transition-all"
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="px-4 py-3 rounded-2xl bg-red-500/10 border border-red-500/30
                              text-red-400 text-sm">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-gold-600 to-gold-400
                         text-dark-900 font-bold text-base transition-all duration-300
                         hover:shadow-[0_8px_30px_rgba(212,175,55,0.4)] hover:-translate-y-0.5
                         disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0
                         flex items-center justify-center gap-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin"/>
              ) : 'Sign In'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
