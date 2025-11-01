import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const CapabilitiesSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const capabilities = [
    {
      title: "Performance-First 3D",
      description: "WebGL optimization with GPU acceleration and progressive enhancement",
      features: [
        "WebGL optimization",
        "GPU acceleration",
        "Progressive enhancement"
      ],
      icon: "🚀",
      color: "from-blue-500 to-cyan-500",
      stats: { value: "60", unit: "FPS" }
    },
    {
      title: "Accessibility Leadership",
      description: "WCAG 2.1 AA+ compliance with reduced motion support",
      features: [
        "WCAG 2.1 AA+ compliance",
        "Reduced motion support",
        "Screen reader optimization"
      ],
      icon: "♿",
      color: "from-green-500 to-emerald-500",
      stats: { value: "100", unit: "% WCAG" }
    },
    {
      title: "Cross-Platform Mastery",
      description: "Container queries with responsive 3D elements",
      features: [
        "Container queries",
        "Responsive 3D elements",
        "Mobile-first approach"
      ],
      icon: "📱",
      color: "from-purple-500 to-pink-500",
      stats: { value: "100", unit: "% Responsive" }
    }
  ]

  return (
    <section id="capabilities" className="py-24 relative overflow-hidden">
      {/* Layered Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg-surface-light via-bg-base-light to-bg-surface-light dark:from-bg-surface-dark dark:via-bg-base-dark dark:to-bg-surface-dark" />
      
      {/* Floating Data Elements */}
      <div className="absolute top-32 left-8 w-24 h-24 opacity-20">
        <img src="/images/abstract_glass_data_visualization_charts_analytics.jpg" alt="" className="w-full h-full object-cover rounded-full blur-sm" />
      </div>
      <div className="absolute bottom-32 right-8 w-32 h-32 opacity-20">
        <img src="/images/abstract_digital_data_visualization_magnifying_glass_charts.jpg" alt="" className="w-full h-full object-cover rounded-full blur-sm" />
      </div>
      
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Technical Excellence
          </motion.div>
          
          <h2 className="font-display text-headline md:text-4xl lg:text-5xl text-text-primary-light dark:text-text-primary-dark mb-6">
            Technical Excellence{' '}
            <span className="bg-gradient-to-r from-accent-light to-accent-dark bg-clip-text text-transparent">
              Redefined
            </span>
          </h2>
          
          <p className="text-body-large md:text-xl text-text-secondary-light dark:text-text-secondary-dark max-w-3xl mx-auto">
            We don't compromise on quality. Our 3D elements maintain performance on mobile devices, our glass effects work without JavaScript, 
            and every animation respects user accessibility preferences.
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="space-y-12">
          {capabilities.map((capability, index) => (
            <CapabilityRow
              key={capability.title}
              capability={capability}
              index={index}
              inView={inView}
            />
          ))}
        </div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { label: "Performance Score", value: "98", unit: "/100" },
            { label: "Accessibility", value: "100", unit: "% WCAG" },
            { label: "Mobile Optimization", value: "95", unit: "/100" },
            { label: "Animation Smoothness", value: "60", unit: "FPS" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.2 + index * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                className="backdrop-blur-standard bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-glass-lg p-6"
              >
                <div className="font-display text-3xl md:text-4xl font-bold text-accent-light dark:text-accent-dark mb-2">
                  {stat.value}
                  <span className="text-lg text-text-secondary-light dark:text-text-secondary-dark">
                    {stat.unit}
                  </span>
                </div>
                <div className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                  {stat.label}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

interface CapabilityRowProps {
  capability: {
    title: string
    description: string
    features: string[]
    icon: string
    color: string
    stats: { value: string; unit: string }
  }
  index: number
  inView: boolean
}

const CapabilityRow = ({ capability, index, inView }: CapabilityRowProps) => {
  const [rowRef, rowInView] = useInView({
    triggerOnce: true,
    threshold: 0.3
  })

  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={rowRef}
      initial={{ opacity: 0, x: isEven ? -100 : 100 }}
      animate={rowInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.3, duration: 0.8, ease: "easeOut" }}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-16`}
    >
      {/* Content */}
      <div className="flex-1 space-y-6">
        <div className="backdrop-blur-standard bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-glass-lg p-8">
          {/* Icon and Title */}
          <div className="flex items-center space-x-4 mb-6">
            <motion.div
              animate={{ 
                rotate: [0, 10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className={`w-16 h-16 rounded-xl bg-gradient-to-br ${capability.color} flex items-center justify-center text-2xl shadow-lg`}
            >
              {capability.icon}
            </motion.div>
            
            <div>
              <h3 className="font-display text-subhead md:text-2xl text-text-primary-light dark:text-text-primary-dark font-semibold">
                {capability.title}
              </h3>
              <motion.div
                initial={{ width: 0 }}
                animate={rowInView ? { width: '100%' } : {}}
                transition={{ delay: index * 0.3 + 0.5, duration: 0.8 }}
                className="h-1 bg-gradient-to-r from-accent-light to-accent-dark rounded-full mt-2"
              />
            </div>
          </div>

          <p className="text-text-secondary-light dark:text-text-secondary-dark text-lg leading-relaxed mb-6">
            {capability.description}
          </p>

          {/* Features */}
          <ul className="space-y-3">
            {capability.features.map((feature, featureIndex) => (
              <motion.li
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={rowInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.3 + featureIndex * 0.1 + 0.7 }}
                className="flex items-center text-text-secondary-light dark:text-text-secondary-dark"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: featureIndex * 0.3 }}
                  className="w-2 h-2 bg-accent-light dark:bg-accent-dark rounded-full mr-4"
                />
                {feature}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Visual Element */}
      <div className="flex-1 relative">
        <motion.div
          whileHover={{ scale: 1.05, rotateY: 5 }}
          className="relative h-80 rounded-glass-lg overflow-hidden shadow-2xl"
          style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
        >
          {/* Capability Visual */}
          <div className={`w-full h-full bg-gradient-to-br ${capability.color} p-8 flex items-center justify-center relative`}>
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-6xl opacity-30"
            >
              {capability.icon}
            </motion.div>
            
            {/* Stats Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={rowInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.3 + 1, duration: 0.8 }}
              className="absolute bottom-6 left-6 right-6 backdrop-blur-standard bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-lg p-4"
            >
              <div className="text-center">
                <div className="font-display text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
                  {capability.stats.value}
                  <span className="text-sm ml-1">{capability.stats.unit}</span>
                </div>
                <div className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                  Performance Metric
                </div>
              </div>
            </motion.div>
          </div>

          {/* Glass Effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20 pointer-events-none" />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default CapabilitiesSection