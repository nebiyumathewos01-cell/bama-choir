import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export default function Navbar() {
  const { isAdmin, logout } = useAuth();
  const { isDark, toggle }  = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (p: string) => location.pathname === p;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const links = [
    { to: '/',        am: 'መነሻ',    en: 'Home',    icon: '🏠' },
    { to: '/songs',   am: 'መዝሙሮች',  en: 'Songs',   icon: '🎵' },
    { to: '/gallery', am: 'ጋለሪ',    en: 'Gallery', icon: '🖼' },
    { to: '/about',   am: 'ስለ እኛ',  en: 'About',   icon: 'ℹ️' },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300
      ${scrolled
        ? 'bg-dark-900/95 dark:bg-dark-900/95 backdrop-blur-xl shadow-[0_2px_30px_rgba(0,0,0,0.4)]'
        : 'bg-transparent'}`}>
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/30
                          flex items-center justify-center text-lg transition-transform
                          group-hover:scale-110 group-hover:bg-gold-500/25">
            🎵
          </div>
          <div>
            <p className="font-amharic font-bold text-gold-400 text-sm leading-none group-hover:text-gold-300 transition-colors">
              ቃለ ሕይወት ባማ
            </p>
            <p className="text-[10px] text-gray-500 tracking-widest uppercase leading-none mt-0.5">
              Bama Choir
            </p>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <Link key={l.to} to={l.to}
              className={`relative px-4 py-2 rounded-xl text-sm transition-all duration-200
                flex items-center gap-1.5 font-amharic
                ${isActive(l.to)
                  ? 'bg-gold-500/12 text-gold-400'
                  : 'text-gray-400 dark:text-gray-400 hover:text-gray-100 hover:bg-white/5'}`}>
              {l.am}
              {isActive(l.to) && (
                <motion.span layoutId="nav-dot"
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold-400"/>
              )}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button onClick={toggle} aria-label="Toggle theme"
            className="p-2 rounded-xl text-gray-400 hover:text-gold-400 hover:bg-gold-500/8
                       transition-all duration-200 text-lg">
            {isDark ? '☀️' : '🌙'}
          </button>

          {isAdmin ? (
            <>
              <Link to="/admin"
                className="hidden md:flex items-center gap-1.5 text-xs text-gold-400
                           border border-gold-500/30 px-3 py-1.5 rounded-lg
                           hover:bg-gold-500/10 hover:border-gold-500/50 transition-all">
                ⚙ Admin
              </Link>
              <button onClick={() => { logout(); navigate('/'); }}
                className="hidden md:block text-xs text-gray-500 hover:text-red-400
                           px-3 py-1.5 rounded-lg hover:bg-red-500/10 transition-all
                           border border-transparent hover:border-red-500/20">
                Logout
              </button>
            </>
          ) : (
            <Link to="/admin/login"
              className="hidden md:block text-gray-600 hover:text-gold-400 transition-colors
                         p-2 rounded-lg hover:bg-gold-500/8 text-lg"
              title="Admin Login">⚙</Link>
          )}

          {/* Hamburger */}
          <button onClick={() => setOpen(v => !v)} aria-label="Menu"
            className="md:hidden p-2 rounded-xl hover:bg-white/5 transition-colors">
            <span className={`block w-5 h-0.5 bg-gray-300 mb-1.5 transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`}/>
            <span className={`block w-5 h-0.5 bg-gray-300 mb-1.5 transition-all duration-300 ${open ? 'opacity-0' : ''}`}/>
            <span className={`block w-5 h-0.5 bg-gray-300 transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`}/>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-dark-800/98 dark:bg-dark-800/98
                       border-t border-gold-500/10 backdrop-blur-xl">
            <div className="px-4 py-3 space-y-1">
              {links.map(l => (
                <Link key={l.to} to={l.to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-amharic
                    ${isActive(l.to)
                      ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                      : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'}`}>
                  <span>{l.icon}</span>
                  <span>{l.am}</span>
                  <span className="text-gray-600 text-xs ml-auto">{l.en}</span>
                </Link>
              ))}
              <div className="border-t border-gold-500/10 pt-2 mt-2 space-y-1">
                {isAdmin ? (
                  <>
                    <Link to="/admin"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gold-400 hover:bg-gold-500/10">
                      ⚙ Admin Panel
                    </Link>
                    <button onClick={() => { logout(); navigate('/'); }}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 text-left">
                      🚪 Logout
                    </button>
                  </>
                ) : (
                  <Link to="/admin/login"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-500 hover:text-gray-300">
                    ⚙ Admin Login
                  </Link>
                )}
                <button onClick={toggle}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:text-gold-400 text-left">
                  {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
