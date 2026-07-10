import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSongs } from '../hooks/useSongs';
import SongCard from '../components/SongCard';
import SearchBar from '../components/SearchBar';

export default function Songs() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get('q') || '');
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  // Debounce search input — 300ms
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  // Sync search param to URL
  useEffect(() => {
    if (debouncedSearch) setParams({ q: debouncedSearch });
    else setParams({});
  }, [debouncedSearch]);

  const { data, isLoading } = useSongs(debouncedSearch);
  const songs = data?.songs ?? [];

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 pt-20 pb-16 transition-colors">
      <div className="max-w-2xl mx-auto px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 pt-6">
          <h1 className="font-amharic font-extrabold text-4xl md:text-5xl
                         bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500
                         bg-clip-text text-transparent mb-2">
            መዝሙሮች
          </h1>
          <p className="text-gray-500 text-sm">
            {isLoading ? 'Loading...' : `${data?.total ?? 0} songs · Song Collection`}
          </p>
          <div className="w-16 h-0.5 mx-auto mt-3 rounded-full
                          bg-gradient-to-r from-transparent via-gold-500 to-transparent"/>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="ፈልግ... Search songs..."
          />
          {debouncedSearch && (
            <p className="text-xs text-gray-500 mt-2 text-center font-amharic">
              "{debouncedSearch}" · {songs.length} ውጤቶች
            </p>
          )}
        </motion.div>

        {/* Song list */}
        {isLoading ? (
          <div className="space-y-2">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-16 rounded-2xl bg-gray-100 dark:bg-dark-700 animate-pulse"/>
            ))}
          </div>
        ) : songs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24">
            <div className="text-5xl mb-4">🎵</div>
            <p className="font-amharic text-gray-400 text-xl mb-1">ምንም አልተገኘም</p>
            <p className="text-gray-500 text-sm">No songs found</p>
            {debouncedSearch && (
              <button onClick={() => setSearch('')}
                className="mt-4 text-gold-500 hover:text-gold-400 text-sm transition-colors font-amharic">
                ፍለጋ አጽዳ
              </button>
            )}
          </motion.div>
        ) : (
          <div className="space-y-2">
            {songs.map((song, i) => (
              <SongCard key={song._id} song={song} index={i}/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
