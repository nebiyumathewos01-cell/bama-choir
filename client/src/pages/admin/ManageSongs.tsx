import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSongs, useDeleteSong, useTogglePin } from '../../hooks/useSongs';

export default function ManageSongs() {
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useSongs(search);
  const deleteMutation = useDeleteSong();
  const pinMutation    = useTogglePin();

  const songs = data?.songs ?? [];

  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteMutation.mutateAsync(deleteId);
    setDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 pt-20 pb-16 transition-colors">
      <div className="max-w-3xl mx-auto px-4">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 flex-wrap gap-4 pt-6">
          <div>
            <Link to="/admin" className="text-gray-500 hover:text-gold-400 text-sm transition-colors">
              ← Dashboard
            </Link>
            <h1 className="font-amharic font-bold text-2xl text-gray-800 dark:text-gray-100 mt-1">
              መዝሙሮች አስተዳድር
            </h1>
            <p className="text-gray-500 text-sm">Manage Songs · {data?.total ?? 0} total</p>
          </div>
          <Link to="/admin/songs/new"
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl
                       bg-gradient-to-r from-gold-600 to-gold-400 text-dark-900
                       font-bold hover:shadow-[0_6px_24px_rgba(212,175,55,0.4)]
                       hover:-translate-y-0.5 transition-all duration-300 text-sm font-amharic">
            ➕ መዝሙር ጨምር
          </Link>
        </motion.div>

        {/* Search */}
        <div className="relative mb-6">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input type="search" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="ፈልግ... Search..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50 dark:bg-dark-800
                       border border-gray-200 dark:border-dark-700 text-gray-800
                       dark:text-gray-100 placeholder-gray-400 focus:outline-none
                       focus:border-gold-500/50 transition-all font-amharic"/>
        </div>

        {/* List */}
        {isLoading ? (
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 rounded-2xl bg-gray-100 dark:bg-dark-700 animate-pulse"/>
            ))}
          </div>
        ) : songs.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-3">🎵</p>
            <p className="font-amharic text-gray-400">ምንም አልተገኘም</p>
          </div>
        ) : (
          <div className="space-y-2">
            {songs.map((song, i) => (
              <motion.div key={song._id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 px-4 py-3.5 rounded-2xl
                           bg-gray-50 dark:bg-dark-800 border border-gray-200
                           dark:border-dark-700 hover:border-gold-500/30 transition-all group">

                <div className="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/15
                                flex items-center justify-center text-base flex-shrink-0">
                  {song.isPinned ? '📌' : '🎵'}
                </div>

                <span className="font-amharic text-gray-800 dark:text-gray-100 flex-1 truncate text-sm font-medium">
                  {song.title}
                </span>

                <div className="flex items-center gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => pinMutation.mutate(song._id)}
                    className={`p-2 rounded-xl text-sm transition-colors
                      ${song.isPinned
                        ? 'text-gold-400 bg-gold-500/10 hover:bg-gold-500/20'
                        : 'text-gray-400 hover:text-gold-400 hover:bg-gold-500/8'}`}
                    title={song.isPinned ? 'Unpin' : 'Pin'}>
                    📌
                  </button>
                  <Link to={`/admin/songs/${song._id}/edit`}
                    className="p-2 rounded-xl text-gray-400 hover:text-blue-400
                               hover:bg-blue-500/8 transition-colors text-sm">
                    ✏
                  </Link>
                  <button onClick={() => setDeleteId(song._id)}
                    className="p-2 rounded-xl text-gray-400 hover:text-red-400
                               hover:bg-red-500/8 transition-colors text-sm">
                    🗑
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Delete confirm modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center
                        bg-black/60 backdrop-blur-sm px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700
                       rounded-3xl p-8 max-w-sm w-full text-center">
            <p className="text-4xl mb-3">⚠️</p>
            <h3 className="font-amharic font-bold text-lg text-gray-800 dark:text-gray-100 mb-1">
              መዝሙር ሰርዝ?
            </h3>
            <p className="text-gray-500 text-sm mb-6">This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={handleDelete}
                disabled={deleteMutation.isPending}
                className="flex-1 py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white
                           font-semibold transition-colors disabled:opacity-60">
                {deleteMutation.isPending ? '...' : 'Delete'}
              </button>
              <button onClick={() => setDeleteId(null)}
                className="flex-1 py-3 rounded-2xl border border-gray-200 dark:border-dark-600
                           text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-700
                           transition-colors font-medium">
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
