import { motion } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'

const ThemeToggle = () => {
  const { theme, toggleTheme, isDark } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-8 p-1 rounded-full glass-surface border border-glass-border-light dark:border-glass-border-dark overflow-hidden group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      {/* Background track */}
      <motion.div
        className={`absolute inset-1 rounded-full ${
          isDark 
            ? 'bg-gradient-to-r from-accent-dark/30 to-accent-light/30' 
            : 'bg-gradient-to-r from-accent-light/20 to-accent-dark/20'
        }`}
        animate={{ 
          scale: isDark ? 1.05 : 1,
          opacity: isDark ? 0.8 : 0.6
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Toggle indicator */}
      <motion.div
        className={`absolute top-1 left-1 w-6 h-6 rounded-full shadow-lg ${
          isDark 
            ? 'bg-gradient-to-br from-accent-dark to-accent-light' 
            : 'bg-gradient-to-br from-accent-light to-accent-dark'
        }`}
        animate={{
          x: isDark ? 24 : 0,
          rotate: isDark ? 180 : 0
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
          duration: 0.4
        }}
      >
        {/* Icon inside toggle */}
        <motion.div
          className="w-full h-full flex items-center justify-center text-white text-xs"
          animate={{
            opacity: isDark ? 1 : 0.7,
            scale: isDark ? 1.1 : 1
          }}
        >
          {isDark ? (
            // Moon icon
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          ) : (
            // Sun icon
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>
            </svg>
          )}
        </motion.div>
      </motion.div>

      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: isDark 
            ? '0 0 20px rgba(139, 92, 246, 0.3)' 
            : '0 0 20px rgba(0, 122, 255, 0.3)'
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Hover effect */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-0"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent-light/10 to-accent-dark/10" />
      </motion.div>
    </motion.button>
  )
}

export default ThemeToggle