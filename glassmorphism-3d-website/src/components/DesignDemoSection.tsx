import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const DesignDemoSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const demoFeatures = [
    {
      title: "Interactive 3D Cards",
      description: "Tilt and depth on hover with smooth perspective transforms",
      image: "/images/modern_glassmorphism_mobile_ui_mockups_design_demonstration.jpg",
      demo: "hover-tilt"
    },
    {
      title: "Glass Navigation",
      description: "Translucent header with blur effects and smooth transitions",
      image: "/images/modern_glassmorphism_ui_design_mockup_mobile_app_screens.jpg",
      demo: "glass-nav"
    },
    {
      title: "Smooth Parallax",
      description: "Multi-layer scroll animations with 60fps performance",
      image: "/images/abstract_particle_network_sphere_digital_connections.jpg",
      demo: "parallax"
    },
    {
      title: "Kinetic Typography",
      description: "Dynamic text animations with 3D transforms",
      image: "/images/abstract_glowing_particle_network_waves_background.jpg",
      demo: "typography"
    }
  ]

  return (
    <section id="design" className="py-24 relative overflow-hidden">
      {/* Background with glass panels */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-base-light/50 to-bg-surface-light/80 dark:from-bg-base-dark/50 dark:to-bg-surface-dark/80" />
      
      {/* Floating geometric elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-accent-light/20 to-accent-dark/20 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-accent-dark/20 to-accent-light/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div ref={ref} className="relative max-w-7xl mx-auto px-6 lg:px-8">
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
            className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium bg-accent-light/10 text-accent-light dark:bg-accent-dark/10 dark:text-accent-dark rounded-full border border-accent-light/20"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
            </svg>
            Design Craftsmanship
          </motion.div>
          
          <h2 className="font-display text-headline md:text-4xl lg:text-5xl text-text-primary-light dark:text-text-primary-dark mb-6">
            Award-Winning{' '}
            <span className="bg-gradient-to-r from-accent-light to-accent-dark bg-clip-text text-transparent">
              Craftsmanship
            </span>
          </h2>
          
          <p className="text-body-large md:text-xl text-text-secondary-light dark:text-text-secondary-dark max-w-3xl mx-auto">
            See the technical sophistication in action. Every animation runs at 60fps, every interaction is accessibility-compliant, 
            and every visual element serves both form and function.
          </p>
        </motion.div>

        {/* Demo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {demoFeatures.map((feature, index) => (
            <DemoCard
              key={feature.title}
              feature={feature}
              index={index}
              inView={inView}
            />
          ))}
        </div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-20"
        >
          <div className="backdrop-blur-standard bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-glass-lg p-8 lg:p-12">
            <div className="text-center mb-8">
              <h3 className="font-display text-subhead md:text-2xl text-text-primary-light dark:text-text-primary-dark mb-4">
                Built for the Future
              </h3>
              <p className="text-text-secondary-light dark:text-text-secondary-dark">
                Powered by cutting-edge web technologies
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {[
                { name: "React", icon: "⚛️" },
                { name: "TypeScript", icon: "📘" },
                { name: "WebGL", icon: "🎮" },
                { name: "GSAP", icon: "🎬" },
                { name: "Three.js", icon: "🔮" }
              ].map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="text-center p-4 rounded-lg bg-glass-overlay-light/30 dark:bg-glass-overlay-dark/30 border border-glass-border-light dark:border-glass-border-dark"
                >
                  <div className="text-3xl mb-2">{tech.icon}</div>
                  <div className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                    {tech.name}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

interface DemoCardProps {
  feature: {
    title: string
    description: string
    image: string
    demo: string
  }
  index: number
  inView: boolean
}

const DemoCard = ({ feature, index, inView }: DemoCardProps) => {
  const [cardRef, cardInView] = useInView({
    triggerOnce: true,
    threshold: 0.3
  })

  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, rotateY: -15 }}
      animate={cardInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.8, ease: "easeOut" }}
      whileHover={{ 
        rotateY: 5,
        rotateX: 2,
        translateZ: 20,
        scale: 1.02
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group cursor-pointer"
      style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
    >
      <div className="backdrop-blur-standard bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-glass-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
        {/* Demo Image */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={feature.image}
            alt={feature.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base-light/80 to-transparent dark:from-bg-base-dark/80" />
          
          {/* Demo Type Badge */}
          <div className="absolute top-4 left-4">
            <motion.div
              animate={{ 
                backgroundColor: isHovered ? 'rgba(0,122,255,0.9)' : 'rgba(255,255,255,0.9)',
                scale: isHovered ? 1.05 : 1
              }}
              className="px-3 py-1 text-xs font-medium text-text-primary-light dark:text-text-primary-dark rounded-full backdrop-blur-subtle"
            >
              {feature.demo.replace('-', ' ').toUpperCase()}
            </motion.div>
          </div>

          {/* Hover Overlay */}
          <motion.div
            animate={{
              opacity: isHovered ? 1 : 0,
              backgroundColor: isHovered ? 'rgba(0,122,255,0.1)' : 'transparent'
            }}
            className="absolute inset-0 bg-accent-light/10"
          />
        </div>

        {/* Content */}
        <div className="p-6 lg:p-8">
          <h3 className="font-display text-subhead md:text-xl text-text-primary-light dark:text-text-primary-dark font-semibold mb-3">
            {feature.title}
          </h3>
          
          <p className="text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
            {feature.description}
          </p>

          {/* Interactive Indicator */}
          <motion.div
            animate={{
              x: isHovered ? 5 : 0,
              color: isHovered ? '#007AFF' : '#86868B'
            }}
            className="flex items-center mt-4 text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark"
          >
            <span>Interactive Demo</span>
            <motion.svg
              animate={{ x: isHovered ? 3 : 0 }}
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.div>
        </div>

        {/* Glass Effect Enhancement */}
        <motion.div
          animate={{
            opacity: isHovered ? 0.3 : 0,
            scale: isHovered ? 1 : 0.9
          }}
          className="absolute inset-0 bg-gradient-to-br from-accent-light/20 to-accent-dark/20 rounded-glass-lg pointer-events-none"
          style={{ filter: 'blur(10px)', transform: 'translateZ(-5px)' }}
        />
      </div>
    </motion.div>
  )
}

export default DesignDemoSection