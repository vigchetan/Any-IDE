import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const InnovationSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const innovations = [
    {
      title: "Glass Physics Engine",
      description: "Real-time backdrop blur rendering with dynamic light refraction effects and hardware-accelerated glass surfaces.",
      features: [
        "Real-time backdrop blur rendering",
        "Dynamic light refraction effects", 
        "Hardware-accelerated glass surfaces"
      ],
      icon: "🔮",
      image: "/images/modern_glassmorphism_ui_design_mockup_mobile_app_screens.jpg"
    },
    {
      title: "3D Spatial Navigation",
      description: "Z-axis depth navigation with scroll-linked 3D transformations and mouse-follow perspective shifts.",
      features: [
        "Z-axis depth navigation",
        "Scroll-linked 3D transformations",
        "Mouse-follow perspective shifts"
      ],
      icon: "🎯",
      image: "/images/abstract_3d_geometric_blue_purple_gradient_background.jpg"
    },
    {
      title: "AI-Powered Interactions",
      description: "Adaptive user interfaces with predictive content loading and intelligent animation timing.",
      features: [
        "Adaptive user interfaces",
        "Predictive content loading",
        "Intelligent animation timing"
      ],
      icon: "🤖",
      image: "/images/futuristic_ai_neural_network_technology_brain_servers.jpg"
    }
  ]

  return (
    <section id="innovation" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-surface-light to-bg-base-light dark:from-bg-surface-dark dark:to-bg-base-dark" />
      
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Innovation Redefined
          </motion.div>
          
          <h2 className="font-display text-headline md:text-4xl lg:text-5xl text-text-primary-light dark:text-text-primary-dark mb-6">
            Redefining Digital{' '}
            <span className="bg-gradient-to-r from-accent-light to-accent-dark bg-clip-text text-transparent">
              Boundaries
            </span>
          </h2>
          
          <p className="text-body-large md:text-xl text-text-secondary-light dark:text-text-secondary-dark max-w-3xl mx-auto">
            Our proprietary blend of cutting-edge glassmorphism and 3D spatial design creates interfaces that feel alive. 
            Each element responds to user interaction with the sophistication of a native app.
          </p>
        </motion.div>

        {/* Innovation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {innovations.map((innovation, index) => (
            <InnovationCard
              key={innovation.title}
              innovation={innovation}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

interface InnovationCardProps {
  innovation: {
    title: string
    description: string
    features: string[]
    icon: string
    image: string
  }
  index: number
  inView: boolean
}

const InnovationCard = ({ innovation, index, inView }: InnovationCardProps) => {
  const [cardRef, cardInView] = useInView({
    triggerOnce: true,
    threshold: 0.3
  })

  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 100, rotateX: -15 }}
      animate={cardInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ delay: index * 0.2, duration: 0.8, ease: "easeOut" }}
      whileHover={{ 
        rotateY: 8,
        rotateX: 4,
        translateZ: 30,
        scale: 1.02
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group cursor-pointer"
      style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
    >
      {/* Glass Card */}
      <div className="backdrop-blur-standard bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-glass p-8 shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
        {/* Innovation Image */}
        <div className="relative mb-6 overflow-hidden rounded-glass">
          <img
            src={innovation.image}
            alt={innovation.title}
            className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base-light/60 to-transparent dark:from-bg-base-dark/60" />
          
          {/* Icon Overlay */}
          <div className="absolute top-4 right-4 w-12 h-12 bg-glass-overlay-light dark:bg-glass-overlay-dark backdrop-blur-standard rounded-full flex items-center justify-center text-2xl border border-glass-border-light dark:border-glass-border-dark">
            {innovation.icon}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <h3 className="font-display text-subhead md:text-xl text-text-primary-light dark:text-text-primary-dark font-semibold">
            {innovation.title}
          </h3>
          
          <p className="text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
            {innovation.description}
          </p>

          {/* Features List */}
          <ul className="space-y-2">
            {innovation.features.map((feature, featureIndex) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={cardInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2 + featureIndex * 0.1 + 0.5 }}
                className="flex items-center text-sm text-text-secondary-light dark:text-text-secondary-dark"
              >
                <motion.div
                  animate={{ 
                    scale: isHovered ? [1, 1.2, 1] : 1,
                    backgroundColor: isHovered ? '#007AFF' : '#86868B'
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-1.5 h-1.5 rounded-full mr-3 bg-text-secondary-light dark:bg-text-secondary-dark"
                />
                {feature}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Hover Glow Effect */}
        <motion.div
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.8
          }}
          className="absolute inset-0 bg-gradient-to-r from-accent-light/10 to-accent-dark/10 rounded-glass pointer-events-none"
          style={{ 
            filter: 'blur(20px)',
            transform: 'translateZ(-10px)'
          }}
        />
      </div>
    </motion.div>
  )
}

export default InnovationSection