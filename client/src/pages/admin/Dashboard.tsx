import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSongs } from '../../hooks/useSongs';
import { useGallery } from '../../hooks/useGallery';
import { useAuth } from '../../contexts/AuthContext';

export default function Dashboard() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const { data: songsData } = useSongs('');
  const { data: gallery }   = useGallery();

  const cards = [
    { icon: '🎵', labelAm: 'ጠቅላላ መዝሙሮች', labelEn: 'Total Songs', value: songsData?.total ?? 0, link: '/admin/songs', color: 'gold' },
    { icon: '🖼', labelAm: 'ፎቶዎች',         labelEn: 'Gallery',      value: gallery?.length  ?? 0, link: '/admin/gallery', color: 'purple' },
  ];

  const quickLinks = [
    { to: '/admin/songs/new', icon: '➕', am: 'መዝሙር ጨምር',  en: 'Add Song' },
    { to: '/admin/songs',     icon: '📋', am: 'መዝሙሮች',     en: 'Songs' },
    { to: '/admin/gallery',   icon: '🖼', am: 'ጋለሪ',        en: 'Gallery' },
    { to: '/songs',           icon: '👁', am: 'ድህረ ገጽ ይዩ', en: 'View Site' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 pt-20 pb-16 transition-colors">
      <div className="max-w-4xl mx-auto px-4">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-10 flex-wrap gap-4 pt-6">
          <div>
            <p className="text-gray-500 text-sm mb-0.5">Welcome back,</p>
            <h1 className="font-bold text-2xl text-gray-800 dark:text-gray-100">
              {admin?.username} <span className="text-gold-400">⚡</span>
            </h1>
            <p className="font-amharic text-gray-500 text-sm">ቃለ ሕይወት ባማ ኳየር · Admin Panel</p>
          </div>
          <button onClick={() => { logout(); navigate('/'); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-red-400
                       border border-red-500/20 hover:bg-red-500/10 transition-all">
            🚪 Logout
          </button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {cards.map((c, i) => (
            <motion.div key={c.link}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}>
              <Link to={c.link}
                className="block bg-gray-50 dark:bg-dark-800 border border-gray-200
                           dark:border-dark-700 rounded-3xl p-6 hover:border-gold-500/40
                           hover:shadow-[0_4px_20px_rgba(212,175,55,0.08)]
                           transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{c.icon}</span>
                  <span className="font-bold text-4xl text-gold-400">{c.value}</span>
                </div>
                <p className="font-amharic text-gray-700 dark:text-gray-200 font-semibold">{c.labelAm}</p>
                <p className="text-gray-500 text-xs">{c.labelEn}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-3xl p-6">
          <h2 className="font-amharic font-semibold text-gray-700 dark:text-gray-200 mb-4">ፈጣን ማስፈጸሚያ</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickLinks.map(l => (
              <Link key={l.to} to={l.to}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl
                           bg-white dark:bg-dark-700 border border-gray-200 dark:border-dark-600
                           hover:border-gold-500/40 hover:shadow-sm transition-all duration-200 group">
                <span className="text-2xl group-hover:scale-110 transition-transform">{l.icon}</span>
                <span className="font-amharic text-xs text-gray-500 dark:text-gray-400 text-center">{l.am}</span>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
