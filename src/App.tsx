import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Features from './components/Features'
import Dashboard from './components/Dashboard'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'
import DemoModal from './components/DemoModal'

export type View = 'landing' | 'dashboard'

function App() {
  const [currentView, setCurrentView] = useState<View>('landing')
  const [showDemoModal, setShowDemoModal] = useState(false)

  if (currentView === 'dashboard') {
    return <Dashboard onBack={() => setCurrentView('landing')} />
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header 
        onExploreDemo={() => setCurrentView('dashboard')} 
        onGetDemo={() => setShowDemoModal(true)}
      />
      <main>
        <Hero 
          onExploreDemo={() => setCurrentView('dashboard')} 
          onGetDemo={() => setShowDemoModal(true)}
        />
        <Stats />
        <Features />
        <Testimonials />
        <CTA onGetDemo={() => setShowDemoModal(true)} />
      </main>
      <Footer />
      
      <AnimatePresence>
        {showDemoModal && (
          <DemoModal onClose={() => setShowDemoModal(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
