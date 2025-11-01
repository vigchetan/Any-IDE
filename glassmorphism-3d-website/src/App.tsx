import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ThemeProvider } from './contexts/ThemeContext'
import HeroSection from './components/HeroSection'
import InnovationSection from './components/InnovationSection'
import DesignDemoSection from './components/DesignDemoSection'
import CapabilitiesSection from './components/CapabilitiesSection'
import InteractiveExperienceSection from './components/InteractiveExperienceSection'
import ContactSection from './components/ContactSection'
import Navigation from './components/Navigation'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    
    // Initialize scroll triggers
    gsap.registerPlugin(ScrollTrigger)
    
    // Smooth scroll setup
    document.documentElement.style.scrollBehavior = 'smooth'

    return () => {
      window.removeEventListener('scroll', handleScroll)
      ScrollTrigger.killAll()
    }
  }, [])

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-b from-bg-base-light to-bg-surface-light dark:from-bg-base-dark dark:via-bg-elevated-dark dark:to-bg-surface-dark transition-theme duration-300">
        <Navigation />
        
        <main className="transition-theme duration-300">
          <HeroSection scrollY={scrollY} />
          <InnovationSection />
          <DesignDemoSection />
          <CapabilitiesSection />
          <InteractiveExperienceSection />
          <ContactSection />
        </main>
      </div>
    </ThemeProvider>
  )
}

export default App
