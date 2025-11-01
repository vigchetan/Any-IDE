import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const InteractiveExperienceSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const experienceFeatures = [
    {
      title: "Live 3D Demos",
      description: "Interactive product showcases with real-time rendering",
      demo: "Interactive 3D sphere with dynamic lighting",
      icon: "🌐"
    },
    {
      title: "Real-time Filters",
      description: "Dynamic visual effects and filter applications",
      demo: "Glass morphism filter with blur intensity control",
      icon: "🎭"
    },
    {
      title: "Adaptive Layouts",
      description: "AI-powered personalization and content adaptation",
      demo: "Smart content arrangement based on user behavior",
      icon: "🧠"
    },
    {
      title: "Spatial Storytelling",
      description: "Scroll-triggered narratives with depth transitions",
      demo: "Z-axis story progression with parallax scrolling",
      icon: "📖"
    }
  ]

  return (
    <section id="experience" className="py-24 relative overflow-hidden min-h-screen flex items-center">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-base-dark via-bg-surface-dark to-bg-base-dark">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="/images/abstract_blue_particle_network_connections_digital_grid.jpg" 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg-base-dark/80 via-transparent to-bg-surface-dark/60" />
      </div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-accent-light dark:bg-accent-dark rounded-full opacity-20"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
      
      <div ref={ref} className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium bg-accent-light/20 text-accent-light rounded-full border border-accent-light/30"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Interactive Experience
          </motion.div>
          
          <h2 className="font-display text-headline md:text-4xl lg:text-5xl text-text-primary-dark mb-6">
            Experience the{' '}
            <span className="bg-gradient-to-r from-accent-light to-accent-dark bg-clip-text text-transparent">
              Innovation
            </span>
          </h2>
          
          <p className="text-body-large md:text-xl text-text-secondary-dark max-w-3xl mx-auto">
            Step into a world where technology serves design, not the other way around. Our interactive experiences 
            don't just look beautiful—they tell stories, guide users, and create lasting impressions.
          </p>
        </motion.div>

        {/* Interactive Demo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* 3D Interactive Demo */}
          <motion.div
            initial={{ opacity: 0, x: -100, rotateY: -15 }}
            animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="h-96 rounded-glass-lg overflow-hidden shadow-2xl"
          >
            <div className="w-full h-full bg-gradient-to-br from-bg-surface-dark/90 to-bg-base-dark/90">
              <Interactive3DScene />
            </div>
          </motion.div>

          {/* Experience Features */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="font-display text-subhead text-text-primary-dark mb-6">
              Interactive Features
            </h3>
            
            {experienceFeatures.map((feature, index) => (
              <ExperienceCard
                key={feature.title}
                feature={feature}
                index={index}
                isHovered={hoveredIndex === index}
                onHover={() => setHoveredIndex(index)}
                onLeave={() => setHoveredIndex(null)}
              />
            ))}
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-center"
        >
          <div className="backdrop-blur-standard bg-glass-overlay-dark border border-glass-border-dark rounded-glass-lg p-8 lg:p-12">
            <h3 className="font-display text-subhead md:text-2xl text-text-primary-dark mb-4">
              Ready to Create Your Own Interactive Experience?
            </h3>
            <p className="text-text-secondary-dark mb-8 max-w-2xl mx-auto">
              Transform your vision into a glassmorphism × 3D masterpiece that captivates your audience and drives results.
            </p>
            
            <motion.button
              whileHover={{ 
                scale: 1.05,
                translateZ: '20px',
                boxShadow: '0 12px 32px rgba(0,122,255,0.4)'
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-accent-light text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
              style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
            >
              Start Your Project
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

const Interactive3DScene = () => {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-bg-base-dark via-bg-surface-dark to-bg-base-dark relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent-light/30 rounded-full animate-float" />
        <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-accent-dark/30 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-accent-light/20 rounded-full animate-float" style={{ animationDelay: '4s' }} />
      </div>
      
      {/* Main 3D-like sphere representation */}
      <motion.div
        animate={{
          rotateY: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
        className="relative z-10"
      >
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-light to-accent-dark shadow-2xl relative overflow-hidden">
          {/* Inner glow effect */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/30 to-transparent" />
          
          {/* Spinning rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-2 border-white/20 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute inset-4 border border-white/10 rounded-full"
          />
        </div>
      </motion.div>
      
      {/* Floating particles around the sphere */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-accent-light rounded-full"
          animate={{
            x: [0, Math.cos(i * 45 * Math.PI / 180) * 60, 0],
            y: [0, Math.sin(i * 45 * Math.PI / 180) * 60, 0],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2
          }}
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)'
          }}
        />
      ))}
    </div>
  )
}

interface ExperienceCardProps {
  feature: {
    title: string
    description: string
    demo: string
    icon: string
  }
  index: number
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
}

const ExperienceCard = ({ feature, index, isHovered, onHover, onLeave }: ExperienceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 + 0.6, duration: 0.6 }}
      whileHover={{ 
        scale: 1.02,
        x: 10,
        transition: { type: "spring", stiffness: 300 }
      }}
      onHoverStart={onHover}
      onHoverEnd={onLeave}
      className="backdrop-blur-subtle bg-glass-overlay-dark border border-glass-border-dark rounded-glass p-6 cursor-pointer group"
    >
      <div className="flex items-start space-x-4">
        <motion.div
          animate={{ 
            rotate: isHovered ? [0, 10, 0] : 0,
            scale: isHovered ? 1.1 : 1
          }}
          className="w-12 h-12 bg-gradient-to-br from-accent-light to-accent-dark rounded-lg flex items-center justify-center text-xl flex-shrink-0"
        >
          {feature.icon}
        </motion.div>
        
        <div className="flex-1">
          <h4 className="font-display text-lg font-semibold text-text-primary-dark mb-2 group-hover:text-accent-light transition-colors">
            {feature.title}
          </h4>
          <p className="text-text-secondary-dark text-sm mb-3">
            {feature.description}
          </p>
          <motion.div
            animate={{ 
              opacity: isHovered ? 1 : 0.6,
              color: isHovered ? '#007AFF' : '#A3A3A3'
            }}
            className="text-xs font-medium text-text-secondary-dark italic"
          >
            {feature.demo}
          </motion.div>
        </div>
        
        <motion.svg
          animate={{ x: isHovered ? 5 : 0 }}
          className="w-5 h-5 text-text-secondary-dark"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </motion.svg>
      </div>
    </motion.div>
  )
}

export default InteractiveExperienceSection