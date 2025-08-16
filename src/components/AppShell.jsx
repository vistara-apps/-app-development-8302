import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Home, Music, Trophy, Settings } from 'lucide-react'
import { motion } from 'framer-motion'

export function AppShell({ children }) {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/library', icon: Music, label: 'Library' },
    { path: '/leaderboards', icon: Trophy, label: 'Leaderboards' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-surface/80 backdrop-blur-sm border-b border-surface p-4">
        <div className="container">
          <h1 className="text-heading text-primary">RhythmFlow</h1>
          <p className="text-caption text-text-secondary">Tap to the beat, climb the charts</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ 
            duration: 0.2,
            type: 'tween',
            ease: 'easeOut'
          }}
          style={{
            willChange: 'transform, opacity'
          }}
        >
          {children}
        </motion.div>
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-surface/90 backdrop-blur-sm border-t border-surface">
        <div className="container py-2">
          <div className="flex justify-around">
            {navItems.map(({ path, icon: Icon, label }) => {
              const isActive = location.pathname === path
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex flex-col items-center py-2 px-3 rounded-md transition-colors ${
                    isActive
                      ? 'text-primary bg-primary/10'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-xs mt-1">{label}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </nav>
    </div>
  )
}
