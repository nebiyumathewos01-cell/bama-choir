import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSong, useSongs } from '../hooks/useSongs';

export default function SongReader() {
  const { id }       = useParams<{ id: string }>();
  const navigate     = useNavigate();
  const [fontSize, setFontSize] = useState(20); // px
  const [copied, setCopied]     = useState(false);

  const { data: song, isLoading, isError } = useSong(id!);
  const { data: allData } = useSongs('');
  const allSongs = allData?.songs ?? [];
  const currentIdx = allSongs.findIndex(s => s._id === id);
  const prevSong = currentIdx > 0 ? allSongs[currentIdx - 1] : null;
  const nextSong = currentIdx < allSongs.length - 1 ? allSongs[currentIdx + 1] : null;

  const copyLyrics = async () => {
    if (!song) return;
    await navigator.clipboard.writeText(`${song.title}\n\n${song.lyrics}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const printLyrics = () => window.print();

  const shareLyrics = async () => {
    if (!song) return;
    if (navigator.share) {
      await navigator.share({
        title: song.title,
        text:  song.lyrics,
        url:   window.location.href,
      }).catch(() => {});
    } else {
      await copyLyrics();
    }
  };

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-900">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-gold-500/60 border-t-transparent
                        rounded-full animate-spin mx-auto mb-3"/>
        <p className="font-amharic text-gray-500 text-sm animate-pulse">እየጫነ ነው...</p>
      </div>
    </div>
  );

  if (isError || !song) return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-900 px-4">
      <div className="text-center">
        <p className="text-4xl mb-3">😕</p>
        <p className="font-amharic text-gray-400 text-lg mb-4">መዝሙሩ አልተገኘም</p>
        <Link to="/songs" className="text-gold-500 hover:text-gold-400 text-sm">← Back to Songs</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 pt-20 pb-24 transition-colors print:bg-white print:pt-8">
      <div className="max-w-xl mx-auto px-4">

        {/* Back */}
        <Link to="/songs"
          className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gold-400
                     transition-colors text-sm mb-6 group print:hidden">
          <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
          <span className="font-amharic">ወደኋላ</span>
        </Link>

        {/* Song title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6">
          <h1 className="font-amharic font-extrabold text-3xl md:text-4xl
                         text-gray-800 dark:text-gray-100 leading-snug print:text-2xl">
            {song.title}
          </h1>
        </motion.div>

        {/* Toolbar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="flex items-center justify-between gap-3 mb-8 flex-wrap print:hidden">

          {/* Font size */}
          <div className="flex items-center gap-2 bg-gray-100 dark:bg-dark-700
                          border border-gray-200 dark:border-dark-600 rounded-2xl px-3 py-2">
            <button onClick={() => setFontSize(f => Math.max(14, f - 2))}
              className="w-8 h-8 rounded-xl bg-white dark:bg-dark-600 flex items-center justify-center
                         text-lg font-bold text-gray-600 dark:text-gray-300 hover:text-gold-500
                         transition-colors shadow-sm">
              A−
            </button>
            <span className="text-xs text-gray-500 w-8 text-center font-mono">{fontSize}</span>
            <button onClick={() => setFontSize(f => Math.min(36, f + 2))}
              className="w-8 h-8 rounded-xl bg-white dark:bg-dark-600 flex items-center justify-center
                         text-lg font-bold text-gray-600 dark:text-gray-300 hover:text-gold-500
                         transition-colors shadow-sm">
              A+
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button onClick={copyLyrics}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-medium
                transition-all duration-200 border
                ${copied
                  ? 'bg-green-500/15 text-green-400 border-green-500/30'
                  : 'bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-dark-600 hover:border-gold-500/40 hover:text-gold-500'}`}>
              {copied ? '✓ Copied' : '📋 Copy'}
            </button>
            <button onClick={printLyrics}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-medium
                         bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300
                         border border-gray-200 dark:border-dark-600
                         hover:border-gold-500/40 hover:text-gold-500 transition-all duration-200">
              🖨 Print
            </button>
            <button onClick={shareLyrics}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-medium
                         bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-300
                         border border-gray-200 dark:border-dark-600
                         hover:border-gold-500/40 hover:text-gold-500 transition-all duration-200">
              📤 Share
            </button>
          </div>
        </motion.div>

        {/* Lyrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700
                     rounded-3xl p-6 md:p-10 mb-8 print:bg-white print:border-none print:p-0">
          <pre
            style={{ fontSize: `${fontSize}px`, lineHeight: '2.2' }}
            className="font-amharic text-gray-800 dark:text-gray-100 whitespace-pre-wrap
                       break-words print:text-gray-900">
            {song.lyrics}
          </pre>
        </motion.div>

        {/* Prev / Next navigation */}
        <div className="flex items-center justify-between gap-4 print:hidden">
          {prevSong ? (
            <button onClick={() => navigate(`/songs/${prevSong._id}`)}
              className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl
                         bg-gray-100 dark:bg-dark-700 border border-gray-200 dark:border-dark-600
                         hover:border-gold-500/40 transition-all group text-left">
              <span className="text-gray-400 group-hover:text-gold-400 group-hover:-translate-x-0.5 transition-all">←</span>
              <span className="font-amharic text-gray-600 dark:text-gray-300 text-sm truncate group-hover:text-gold-500 transition-colors">
                {prevSong.title}
              </span>
            </button>
          ) : <div className="flex-1"/>}

          {nextSong ? (
            <button onClick={() => navigate(`/songs/${nextSong._id}`)}
              className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl
                         bg-gray-100 dark:bg-dark-700 border border-gray-200 dark:border-dark-600
                         hover:border-gold-500/40 transition-all group text-right justify-end">
              <span className="font-amharic text-gray-600 dark:text-gray-300 text-sm truncate group-hover:text-gold-500 transition-colors">
                {nextSong.title}
              </span>
              <span className="text-gray-400 group-hover:text-gold-400 group-hover:translate-x-0.5 transition-all">→</span>
            </button>
          ) : <div className="flex-1"/>}
        </div>
      </div>
    </div>
  );
}
