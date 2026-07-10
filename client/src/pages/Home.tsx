import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSongs } from '../hooks/useSongs';
import { useGallery } from '../hooks/useGallery';
import SearchBar from '../components/SearchBar';

export default function Home() {
  const navigate   = useNavigate();
  const [search, setSearch] = useState('');
  const { data: songsData } = useSongs('');
  const { data: gallery }   = useGallery();

  const recentSongs  = songsData?.songs.slice(0, 5) ?? [];
  const previewImages = gallery?.slice(0, 4) ?? [];

  const handleSearch = (v: string) => {
    setSearch(v);
    if (v.trim()) navigate(`/songs?q=${encodeURIComponent(v.trim())}`);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors">

      {/* ── HERO ─────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center
                          px-4 pt-16 overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-800
                        dark:from-dark-950 dark:via-dark-900 dark:to-dark-800
                        light:from-gray-50 light:via-white light:to-gray-100"/>

        {/* Glow orbs */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2
                        w-[600px] h-[400px] rounded-full opacity-20 pointer-events-none"
          style={{background:'radial-gradient(ellipse, rgba(212,175,55,0.3) 0%, transparent 70%)'}}/>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-10
                        pointer-events-none"
          style={{background:'radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)'}}/>

        {/* Spinning ring */}
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2
                        border border-gold-500/8 rounded-full animate-spin-slow pointer-events-none"/>
        <div className="absolute top-1/2 left-1/2 w-[320px] h-[320px] -translate-x-1/2 -translate-y-1/2
                        border border-gold-500/10 rounded-full pointer-events-none"
          style={{animation:'spin 14s linear infinite reverse'}}/>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-2xl mx-auto w-full">

          {/* Icon */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-24 h-24 rounded-3xl mx-auto mb-8 flex items-center justify-center text-5xl
                       bg-gold-500/12 border border-gold-500/25
                       shadow-[0_0_50px_rgba(212,175,55,0.2)]">
            🎵
          </motion.div>

          <p className="text-gold-500/60 text-xs tracking-[0.4em] uppercase mb-4">
            Kale Hiwot Church · Bama
          </p>

          <h1 className="font-amharic font-extrabold text-5xl md:text-7xl mb-2 leading-tight">
            <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-gold-500
                             bg-clip-text text-transparent animate-shimmer bg-[length:200%_auto]">
              ቃለ ሕይወት
            </span>
          </h1>
          <h2 className="font-amharic text-2xl md:text-3xl text-gray-200 font-bold mb-1">
            ባማ ኳየር መዘምራን
          </h2>
          <p className="text-gray-500 text-sm mb-10 tracking-widest uppercase">
            Bama Choir · Lyrics Library
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto mb-8">
            <SearchBar
              value={search}
              onChange={handleSearch}
              placeholder="መዝሙር ፈልግ... Search a song..."
            />
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/songs"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl
                         bg-gradient-to-r from-gold-600 to-gold-400 text-dark-900 font-bold
                         hover:shadow-[0_8px_30px_rgba(212,175,55,0.5)] hover:-translate-y-0.5
                         transition-all duration-300 text-base font-amharic">
              🎵 ሁሉንም መዝሙሮች
            </Link>
            <Link to="/gallery"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl
                         border border-gold-500/40 text-gold-400 hover:bg-gold-500/10
                         hover:border-gold-500/60 transition-all duration-300 text-base font-amharic">
              🖼 ጋለሪ
            </Link>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-5 h-9 border-2 border-gold-500/40 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-gold-500/60 rounded-full"/>
          </div>
        </motion.div>
      </section>

      {/* ── RECENT SONGS ─────────────────────── */}
      {recentSongs.length > 0 && (
        <section className="py-20 px-4 bg-gray-50 dark:bg-dark-800/50">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10">
              <h2 className="font-amharic font-bold text-3xl text-gray-800 dark:text-gray-100 mb-1">
                የቅርብ ጊዜ መዝሙሮች
              </h2>
              <p className="text-gray-500 text-sm">Recent Songs</p>
              <div className="w-16 h-0.5 mx-auto mt-3 rounded-full
                              bg-gradient-to-r from-transparent via-gold-500 to-transparent"/>
            </motion.div>

            <div className="space-y-2">
              {recentSongs.map((song, i) => (
                <motion.div key={song._id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}>
                  <Link to={`/songs/${song._id}`}
                    className="flex items-center gap-4 px-4 py-3.5 rounded-2xl
                               bg-white dark:bg-dark-700 border border-gray-200/60
                               dark:border-dark-600/60 hover:border-gold-500/50
                               hover:shadow-sm transition-all duration-200 group">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/20
                                    flex items-center justify-center text-lg flex-shrink-0
                                    group-hover:bg-gold-500/20 group-hover:scale-110 transition-all">
                      {song.isPinned ? '📌' : '🎵'}
                    </div>
                    <span className="font-amharic text-gray-800 dark:text-gray-100
                                     group-hover:text-gold-600 dark:group-hover:text-gold-300
                                     transition-colors flex-1 truncate font-medium">
                      {song.title}
                    </span>
                    <span className="text-gray-300 dark:text-gray-600 group-hover:text-gold-400
                                     group-hover:translate-x-1 transition-all text-sm flex-shrink-0">
                      →
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link to="/songs"
                className="inline-flex items-center gap-2 font-amharic text-gold-500
                           hover:text-gold-400 transition-colors text-sm font-medium">
                ሁሉንም ይመልከቱ <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── GALLERY PREVIEW ──────────────────── */}
      {previewImages.length > 0 && (
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10">
              <h2 className="font-amharic font-bold text-3xl text-gray-800 dark:text-gray-100 mb-1">
                ጋለሪ
              </h2>
              <p className="text-gray-500 text-sm">Photo Gallery</p>
              <div className="w-16 h-0.5 mx-auto mt-3 rounded-full
                              bg-gradient-to-r from-transparent via-gold-500 to-transparent"/>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {previewImages.map((img, i) => (
                <motion.div key={img._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="aspect-square rounded-2xl overflow-hidden group cursor-pointer
                             border border-gray-200 dark:border-dark-600">
                  <img src={img.imageUrl} alt={img.title || 'Gallery'}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link to="/gallery"
                className="inline-flex items-center gap-2 font-amharic text-gold-500
                           hover:text-gold-400 transition-colors text-sm font-medium">
                ሁሉንም ይመልከቱ <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── FOOTER ───────────────────────────── */}
      <footer className="py-14 px-4 border-t border-gray-200 dark:border-dark-700">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-3xl mb-3">🎵</div>
          <p className="font-amharic text-gold-500/80 font-semibold mb-1">
            ቃለ ሕይወት ባማ ኳየር መዘምራን
          </p>
          <p className="text-gray-500 text-xs tracking-widest uppercase mb-6">
            Bama Choir Lyrics Library
          </p>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent mb-6"/>
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-3">Developed by</p>
          <p className="font-bold text-gray-700 dark:text-gray-200 text-lg">Nebiyu Mathewos</p>
          <p className="text-gold-500/60 text-sm mb-4">Software Developer</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
            <a href="tel:+251973991753"
              className="text-gray-500 hover:text-gold-400 transition-colors flex items-center gap-1.5">
              📞 +251 973 991 753
            </a>
            <a href="mailto:nebiyumathewos01@gmail.com"
              className="text-gray-500 hover:text-gold-400 transition-colors flex items-center gap-1.5">
              ✉️ nebiyumathewos01@gmail.com
            </a>
          </div>
          <p className="text-gray-600 text-xs mt-6">
            © {new Date().getFullYear()} Kale Hiwot Bama Choir
          </p>
        </div>
      </footer>
    </div>
  );
}
