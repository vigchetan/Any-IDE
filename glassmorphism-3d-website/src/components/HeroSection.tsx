import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { useTheme } from '../contexts/ThemeContext'

interface HeroSectionProps {
  scrollY: number
}

const HeroSection = ({ scrollY }: HeroSectionProps) => {
  const heroRef = useRef<HTMLDivElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const midgroundRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { isDark } = useTheme()

  useEffect(() => {
    // Parallax effects
    if (backgroundRef.current) {
      gsap.to(backgroundRef.current, {
        y: scrollY * 0.2,
        transform: `translateZ(-100px)`,
        duration: 0.3,
        ease: 'none'
      })
    }
    
    if (midgroundRef.current) {
      gsap.to(midgroundRef.current, {
        y: scrollY * 0.5,
        transform: `translateZ(0px)`,
        duration: 0.3,
        ease: 'none'
      })
    }

    // Title 3D transform based on scroll
    if (titleRef.current) {
      const rotateX = Math.max(-5, Math.min(5, -scrollY * 0.01))
      const rotateY = Math.max(-5, Math.min(5, -scrollY * 0.005))
      
      gsap.to(titleRef.current, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.3,
        ease: 'none'
      })
    }
  }, [scrollY])

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Layer - 3D Parallax with enhanced dark theme */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 z-[-2]"
        style={{ transform: 'translateZ(-100px)' }}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${
          isDark 
            ? 'from-bg-base-dark via-bg-elevated-dark to-bg-overlay-dark' 
            : 'from-bg-base-light via-bg-surface-light to-bg-base-light'
        } transition-theme duration-300`} />
        <img 
          src="/images/abstract_technology_glass_3d_hero_background.jpg"
          alt=""
          className={`w-full h-full object-cover ${
            isDark ? 'opacity-20' : 'opacity-40'
          } transition-opacity duration-300`}
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${
          isDark ? 'from-bg-base-dark/80 to-transparent' : 'from-bg-base-light/50 to-transparent'
        } transition-all duration-300`} />
      </div>

      {/* Midground Layer - Enhanced Particle Network for Dark Mode */}
      <div 
        ref={midgroundRef}
        className="absolute inset-0 z-[-1]"
        style={{ transform: 'translateZ(0px)' }}
      >
        <img 
          src="/images/abstract_particle_network_connections_blue_background.jpg"
          alt=""
          className={`w-full h-full object-cover animate-float ${
            isDark ? 'opacity-40 particle-glow' : 'opacity-30'
          } transition-all duration-300`}
        />
        {/* Enhanced dark mode overlay */}
        {isDark && (
          <div className="absolute inset-0 bg-gradient-to-br from-accent-glow-blue/10 to-accent-glow-purple/10 animate-float" />
        )}
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
        {/* Glass Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 100, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mx-auto max-w-4xl"
          style={{ perspective: '1000px' }}
        >
          <div className={`backdrop-blur-standard bg-glass-overlay-light dark:bg-glass-overlay-strong-dark border border-glass-border-light dark:border-glass-border-dark rounded-glass-lg p-8 md:p-16 shadow-2xl ${
            isDark ? 'glass-surface-dark floating-dark' : 'glass-surface'
          } transition-theme duration-300`}>
            {/* Glass Physics Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
              className="inline-flex items-center px-4 py-2 mb-8 text-sm font-medium bg-accent-light/20 text-accent-light dark:bg-accent-dark/20 dark:text-accent-dark rounded-full border border-accent-light/30"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Glass Physics Engine
            </motion.div>

            {/* 3D Hero Title */}
            <h1 
              ref={titleRef}
              className={`font-display font-bold text-hero-3d md:text-8xl lg:text-9xl mb-6 transition-colors duration-300 ${
                isDark ? 'text-text-primary-dark' : 'text-text-primary-light'
              }`}
              style={{ 
                transformStyle: 'preserve-3d',
                textShadow: '0 1px 2px rgba(0,0,0,0.1)',
                transform: 'perspective(1000px) rotateX(5deg) rotateY(-5deg)'
              }}
            >
              The Future of{' '}
              <span className="bg-gradient-to-r from-accent-light to-accent-dark bg-clip-text text-transparent">
                Digital Experiences
              </span>
            </h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className={`font-display text-headline md:text-2xl mb-8 transition-colors duration-300 ${
                isDark ? 'text-text-secondary-dark' : 'text-text-secondary-light'
              }`}
            >
              Where Glassmorphism Meets 3D Innovation
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className={`text-body-large md:text-xl mb-12 leading-relaxed transition-colors duration-300 ${
                isDark ? 'text-text-secondary-dark' : 'text-text-secondary-light'
              }`}
            >
              Experience the next evolution of web design through our signature Glassmorphism × 3D Spatial approach. 
              We're not just building websites—we're creating immersive digital environments that captivate, engage, and convert.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.button
                whileHover={{ 
                  scale: 1.02,
                  translateZ: '20px',
                  boxShadow: isDark ? 'shadow-glow-dark' : '0 12px 32px rgba(0,122,255,0.4)'
                }}
                whileTap={{ scale: 0.98 }}
                className={`px-8 py-4 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 min-w-[200px] ${
                  isDark 
                    ? 'bg-accent-dark hover:bg-accent-hover-dark text-white' 
                    : 'bg-accent-light text-white'
                }`}
                style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
              >
                Start Your Project
              </motion.button>
              
              <motion.button
                whileHover={{ 
                  backgroundColor: isDark ? 'rgba(50, 50, 50, 0.6)' : 'rgba(255,255,255,0.25)',
                  borderColor: 'rgba(255,255,255,0.4)'
                }}
                className={`px-8 py-4 backdrop-blur-standard border border-glass-border-light dark:border-glass-border-dark font-medium rounded-lg transition-all duration-300 min-w-[200px] ${
                  isDark 
                    ? 'bg-glass-overlay-subtle-dark text-text-primary-dark' 
                    : 'bg-glass-overlay-light text-text-primary-light'
                }`}
              >
                View Our Work
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Floating 3D Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className={`absolute top-20 left-10 w-16 h-16 bg-gradient-to-br from-accent-light to-accent-dark rounded-xl animate-float ${
            isDark ? 'shadow-glow-dark floating-dark' : 'shadow-lg'
          } transition-all duration-300`}
          style={{ transform: 'translateZ(100px)' }}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className={`absolute top-40 right-20 w-12 h-12 bg-gradient-to-br from-accent-dark to-accent-light rounded-full animate-float ${
            isDark ? 'shadow-glow-purple floating-dark' : 'shadow-lg'
          } transition-all duration-300`}
          style={{ animationDelay: '2s', transform: 'translateZ(50px)' }}
        />
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`w-6 h-10 border-2 rounded-full flex justify-center ${
            isDark ? 'border-text-secondary-dark' : 'border-text-secondary-light'
          } transition-colors duration-300`}
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`w-1 h-3 rounded-full mt-2 ${
              isDark ? 'bg-accent-dark' : 'bg-accent-light'
            } transition-colors duration-300`}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection