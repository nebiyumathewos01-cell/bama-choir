import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGallery } from '../hooks/useGallery';
import type { GalleryItem } from '../types';

export default function Gallery() {
  const { data: images, isLoading } = useGallery();
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 pt-20 pb-16 transition-colors">
      <div className="max-w-5xl mx-auto px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 pt-6">
          <h1 className="font-amharic font-extrabold text-4xl md:text-5xl
                         bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500
                         bg-clip-text text-transparent mb-2">
            ጋለሪ
          </h1>
          <p className="text-gray-500 text-sm">Photo Gallery · Church Events & Activities</p>
          <div className="w-16 h-0.5 mx-auto mt-3 rounded-full
                          bg-gradient-to-r from-transparent via-gold-500 to-transparent"/>
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl bg-gray-100 dark:bg-dark-700 animate-pulse"/>
            ))}
          </div>
        ) : !images || images.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🖼</div>
            <p className="font-amharic text-gray-400 text-xl mb-1">ምንም ፎቶ የለም</p>
            <p className="text-gray-500 text-sm">No photos yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {images.map((img, i) => (
              <motion.div key={img._id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setSelected(img)}
                className="aspect-square rounded-2xl overflow-hidden cursor-pointer group relative
                           border border-gray-200 dark:border-dark-600
                           hover:border-gold-500/50 transition-all duration-300
                           hover:shadow-[0_8px_30px_rgba(212,175,55,0.15)]">
                <img src={img.imageUrl} alt={img.title || 'Gallery photo'}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                {img.title && (
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent
                                  opacity-0 group-hover:opacity-100 transition-opacity duration-300
                                  flex items-end p-3">
                    <p className="font-amharic text-white text-xs leading-snug">{img.title}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-3xl w-full">
              <img src={selected.imageUrl} alt={selected.title || ''}
                className="w-full max-h-[80vh] object-contain rounded-2xl"/>
              {(selected.title || selected.description) && (
                <div className="mt-3 text-center">
                  {selected.title && (
                    <p className="font-amharic font-bold text-white text-lg">{selected.title}</p>
                  )}
                  {selected.description && (
                    <p className="font-amharic text-gray-300 text-sm mt-1">{selected.description}</p>
                  )}
                </div>
              )}
              <button onClick={() => setSelected(null)}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-dark-700
                           border border-dark-600 text-gray-300 hover:text-white
                           flex items-center justify-center transition-colors text-lg">
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
