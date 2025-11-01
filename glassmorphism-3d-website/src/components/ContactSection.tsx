import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const ContactSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg-base-light via-bg-surface-light to-bg-base-light dark:from-bg-base-dark dark:via-bg-surface-dark dark:to-bg-base-dark" />
      
      {/* Floating elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-gradient-to-br from-accent-light/20 to-accent-dark/20 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-20 left-20 w-40 h-40 bg-gradient-to-br from-accent-dark/20 to-accent-light/20 rounded-full blur-xl animate-float" style={{ animationDelay: '2s' }} />
      
      <div ref={ref} className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Contact Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium bg-accent-light/10 text-accent-light dark:bg-accent-dark/10 dark:text-accent-dark rounded-full border border-accent-light/20"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Get In Touch
              </motion.div>
              
              <h2 className="font-display text-headline md:text-4xl lg:text-5xl text-text-primary-light dark:text-text-primary-dark mb-6">
                Ready to Create Something{' '}
                <span className="bg-gradient-to-r from-accent-light to-accent-dark bg-clip-text text-transparent">
                  Extraordinary?
                </span>
              </h2>
              
              <p className="text-body-large md:text-xl text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
                Ready to elevate your digital presence with award-winning design? We're here to transform your vision 
                into a glassmorphism × 3D masterpiece that captivates your audience and drives results.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-accent-light to-accent-dark rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-text-primary-light dark:text-text-primary-dark">Email</div>
                  <div className="text-text-secondary-light dark:text-text-secondary-dark">hello@glass3d.com</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-accent-light to-accent-dark rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-text-primary-light dark:text-text-primary-dark">Location</div>
                  <div className="text-text-secondary-light dark:text-text-secondary-dark">San Francisco, CA</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-accent-light to-accent-dark rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-text-primary-light dark:text-text-primary-dark">Response Time</div>
                  <div className="text-text-secondary-light dark:text-text-secondary-dark">Within 24 hours</div>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex space-x-4"
            >
              {['Twitter', 'LinkedIn', 'GitHub', 'Dribbble'].map((platform) => (
                <motion.a
                  key={platform}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-glass-overlay-light dark:bg-glass-overlay-dark backdrop-blur-standard border border-glass-border-light dark:border-glass-border-dark rounded-lg flex items-center justify-center text-text-secondary-light dark:text-text-secondary-dark hover:text-accent-light dark:hover:text-accent-dark transition-colors"
                >
                  <span className="sr-only">{platform}</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.169 1.858-.896 3.463-2.16 4.742-.693.699-1.506 1.248-2.42 1.63-.914-.381-1.727-.93-2.42-1.63-1.264-1.279-1.991-2.884-2.16-4.742C4.027 8.16 4 8.4 4 8.64v.72c0 .48.054.96.162 1.42.27 1.08.729 2.05 1.35 2.88.63.84 1.35 1.47 2.16 1.89.81-.42 1.53-1.05 2.16-1.89.621-.83 1.08-1.8 1.35-2.88.108-.46.162-.94.162-1.42v-.72c0-.24-.027-.48-.072-.72z"/>
                  </svg>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative"
          >
            <div className="backdrop-blur-standard bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-glass-lg p-8 lg:p-12 shadow-2xl">
              <h3 className="font-display text-subhead md:text-2xl text-text-primary-light dark:text-text-primary-dark mb-8 text-center">
                Let's Build Your Award-Winning Experience
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5, duration: 0.6 }}
                  >
                    <label htmlFor="name" className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-lg text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark focus:ring-2 focus:ring-accent-light focus:border-transparent transition-all backdrop-blur-subtle"
                      placeholder="Your name"
                    />
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  >
                    <label htmlFor="email" className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-lg text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark focus:ring-2 focus:ring-accent-light focus:border-transparent transition-all backdrop-blur-subtle"
                      placeholder="your@email.com"
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7, duration: 0.6 }}
                >
                  <label htmlFor="company" className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-lg text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark focus:ring-2 focus:ring-accent-light focus:border-transparent transition-all backdrop-blur-subtle"
                    placeholder="Your company name"
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  <label htmlFor="message" className="block text-sm font-medium text-text-primary-light dark:text-text-primary-dark mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-glass-overlay-light dark:bg-glass-overlay-dark border border-glass-border-light dark:border-glass-border-dark rounded-lg text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark focus:ring-2 focus:ring-accent-light focus:border-transparent transition-all backdrop-blur-subtle resize-none"
                    placeholder="Tell us about your project..."
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.9, duration: 0.6 }}
                  whileHover={{ 
                    scale: 1.02,
                    translateZ: '20px',
                    boxShadow: '0 12px 32px rgba(0,122,255,0.4)'
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-accent-light text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
                  style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
                >
                  Start Your Project
                </motion.button>
              </form>
            </div>

            {/* Floating decoration */}
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-br from-accent-light to-accent-dark rounded-full shadow-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection