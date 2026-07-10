import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { SongListItem } from '../types';

interface Props {
  song: SongListItem;
  index: number;
}

export default function SongCard({ song, index }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}>
      <Link to={`/songs/${song._id}`}
        className="group flex items-center gap-4 px-4 py-3.5 rounded-2xl
                   bg-white/50 dark:bg-dark-700/50 border border-gray-200/60
                   dark:border-dark-600/60 hover:border-gold-500/50
                   dark:hover:border-gold-500/40 hover:bg-white/80
                   dark:hover:bg-dark-700/80 hover:shadow-[0_4px_20px_rgba(212,175,55,0.08)]
                   transition-all duration-300">

        {/* Icon */}
        <div className="w-10 h-10 rounded-xl bg-gold-500/10 dark:bg-gold-500/10
                        border border-gold-500/20 flex items-center justify-center
                        text-lg flex-shrink-0 group-hover:scale-110
                        group-hover:bg-gold-500/20 transition-all duration-200">
          {song.isPinned ? '📌' : '🎵'}
        </div>

        {/* Title */}
        <div className="flex-1 min-w-0">
          <p className="font-amharic font-semibold text-gray-800 dark:text-gray-100
                        group-hover:text-gold-600 dark:group-hover:text-gold-300
                        transition-colors truncate text-base leading-snug">
            {song.title}
          </p>
          {song.isPinned && (
            <span className="text-[10px] text-gold-500/70 font-medium tracking-wide uppercase">
              Pinned
            </span>
          )}
        </div>

        {/* Arrow */}
        <span className="text-gray-300 dark:text-gray-600 group-hover:text-gold-400
                         group-hover:translate-x-1 transition-all duration-200 text-sm flex-shrink-0">
          →
        </span>
      </Link>
    </motion.div>
  );
}
