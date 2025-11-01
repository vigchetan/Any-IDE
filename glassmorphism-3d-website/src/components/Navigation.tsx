import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'
import { useTheme } from '../contexts/ThemeContext'

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const { isDark } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'Innovation', href: '#innovation' },
    { label: 'Design', href: '#design' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 h-18 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-navigation bg-glass-overlay-light dark:bg-glass-overlay-strong-dark border-b border-glass-border-light dark:border-glass-border-dark shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-accent-light to-accent-dark rounded-lg shadow-glow-dark"></div>
            <span className="font-display font-bold text-xl text-text-primary-light dark:text-text-primary-dark transition-colors duration-300">
              Glass3D
            </span>
          </motion.div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-lg">
            {navItems.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="relative font-medium text-sm text-text-primary-light dark:text-text-primary-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors duration-300"
              >
                {item.label}
                <motion.div
                  className="absolute -bottom-1 left-0 h-0.5 bg-accent-light dark:bg-accent-dark rounded-full"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          {/* Theme Toggle & CTA Button */}
          <div className="hidden md:flex items-center space-x-lg">
            {/* Theme Toggle */}
            <ThemeToggle />
            
            {/* CTA Button */}
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                translateZ: '20px',
                boxShadow: isDark ? 'shadow-glow-dark' : '0 8px 24px rgba(0,122,255,0.3)'
              }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ${
                isDark 
                  ? 'bg-accent-dark hover:bg-accent-hover-dark text-white' 
                  : 'bg-accent-light text-white'
              }`}
              style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile Menu Button & Theme Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <ThemeToggle />
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isDark 
                  ? 'text-text-primary-dark hover:bg-glass-overlay-subtle-dark' 
                  : 'text-text-primary-light hover:bg-glass-overlay-light'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navigation