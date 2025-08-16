import React, { useState, useEffect } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Home } from './pages/Home'
import { Game } from './pages/Game'
import { Library } from './pages/Library'
import { Leaderboards } from './pages/Leaderboards'
import { Settings } from './pages/Settings'
import { useGameStore } from './store/gameStore'
import { LoadingSpinner } from './components/LoadingSpinner'
import { ErrorBoundary } from './components/ErrorBoundary'
import { AnimatePresence, motion } from 'framer-motion'

function App() {
  const { isGameActive } = useGameStore()
  const location = useLocation()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  
  // Simulate loading state when navigating between pages
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 500) // Short loading time for better UX
    
    return () => clearTimeout(timer)
  }, [location.pathname])
  
  // Handle error boundary reset
  const handleErrorReset = () => {
    // Reset game state if needed
    navigate('/')
  }

  // Page transition variants
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20
    },
    in: {
      opacity: 1,
      y: 0
    },
    out: {
      opacity: 0,
      y: -20
    }
  }

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.3
  }

  return (
    <ErrorBoundary onReset={handleErrorReset}>
      <div className="min-h-screen bg-bg">
        {isLoading && (
          <div className="fixed inset-0 bg-bg/80 backdrop-blur-sm flex items-center justify-center z-50">
            <LoadingSpinner size="lg" />
          </div>
        )}
        
        {isGameActive ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Routes location={location}>
                <Route 
                  path="/game/:songId" 
                  element={
                    <ErrorBoundary 
                      title="Game Error" 
                      message="There was a problem with the game. Please try again or choose a different song."
                      onReset={handleErrorReset}
                    >
                      <Game />
                    </ErrorBoundary>
                  } 
                />
              </Routes>
            </motion.div>
          </AnimatePresence>
        ) : (
          <AppShell>
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={pageTransition}
              >
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/library" element={<Library />} />
                  <Route path="/leaderboards" element={<Leaderboards />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </AppShell>
        )}
      </div>
    </ErrorBoundary>
  )
}

export default App
