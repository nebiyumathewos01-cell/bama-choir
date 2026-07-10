import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 pt-20 pb-16 transition-colors">
      <div className="max-w-xl mx-auto px-4">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 pt-6">
          <h1 className="font-amharic font-extrabold text-4xl md:text-5xl
                         bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500
                         bg-clip-text text-transparent mb-2">
            ስለ እኛ
          </h1>
          <p className="text-gray-500 text-sm">About</p>
          <div className="w-16 h-0.5 mx-auto mt-3 rounded-full
                          bg-gradient-to-r from-transparent via-gold-500 to-transparent"/>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700
                     rounded-3xl p-8 text-center">
          <div className="text-4xl mb-4">🎵</div>
          <h2 className="font-amharic font-bold text-2xl text-gray-800 dark:text-gray-100 mb-1">
            ቃለ ሕይወት ባማ ኳየር
          </h2>
          <p className="text-gray-500 text-sm mb-8">Kale Hiwot Bama Choir</p>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent mb-8"/>

          <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">Developed by</p>
          <p className="font-bold text-gray-800 dark:text-gray-100 text-2xl mb-1">Nebiyu Mathewos</p>
          <p className="text-gold-500/70 text-sm font-medium mb-8">Software Developer</p>

          <div className="space-y-3">
            <a href="tel:+251973991753"
              className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl
                         bg-white dark:bg-dark-700 border border-gray-200 dark:border-dark-600
                         hover:border-gold-500/50 hover:text-gold-500
                         text-gray-600 dark:text-gray-300 transition-all duration-200 group">
              <span className="text-xl">📞</span>
              <span className="font-medium">+251 973 991 753</span>
            </a>
            <a href="mailto:nebiyumathewos01@gmail.com"
              className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl
                         bg-white dark:bg-dark-700 border border-gray-200 dark:border-dark-600
                         hover:border-gold-500/50 hover:text-gold-500
                         text-gray-600 dark:text-gray-300 transition-all duration-200 group">
              <span className="text-xl">✉️</span>
              <span className="font-medium text-sm">nebiyumathewos01@gmail.com</span>
            </a>
          </div>
        </motion.div>

        <p className="text-center text-gray-500 text-xs mt-8">
          © {new Date().getFullYear()} Kale Hiwot Bama Choir
        </p>
      </div>
    </div>
  );
}
