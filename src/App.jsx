import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Home } from './pages/Home'
import { Game } from './pages/Game'
import { Library } from './pages/Library'
import { Leaderboards } from './pages/Leaderboards'
import { Settings } from './pages/Settings'
import { useGameStore } from './store/gameStore'

function App() {
  const { isGameActive } = useGameStore()

  return (
    <div className="min-h-screen bg-bg">
      {isGameActive ? (
        <Routes>
          <Route path="/game/:songId" element={<Game />} />
        </Routes>
      ) : (
        <AppShell>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/leaderboards" element={<Leaderboards />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </AppShell>
      )}
    </div>
  )
}

export default App