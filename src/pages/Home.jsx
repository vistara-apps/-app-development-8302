import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { TrackItem } from '../components/TrackItem'
import { Tutorial } from '../components/Tutorial'
import { Tooltip } from '../components/Tooltip'
import { Play, Trophy, Music, Info, AlertTriangle, X } from 'lucide-react'
import { useGameStore } from '../store/gameStore'
import { motion, AnimatePresence } from 'framer-motion'

export function Home() {
  const navigate = useNavigate()
  const location = useLocation()
  const { songs, user, getLeaderboard } = useGameStore()
  const [showTutorial, setShowTutorial] = useState(false)
  const [isFirstVisit, setIsFirstVisit] = useState(true)
  const [errorMessage, setErrorMessage] = useState(null)
  
  const featuredSongs = songs.slice(0, 3)
  const topScores = getLeaderboard().slice(0, 3)
  
  // Check for error messages from navigation
  useEffect(() => {
    if (location.state?.error && location.state?.errorMessage) {
      setErrorMessage(location.state.errorMessage)
      
      // Clear the error message after 5 seconds
      const timer = setTimeout(() => {
        setErrorMessage(null)
        // Clear the navigation state
        navigate('/', { replace: true, state: {} })
      }, 5000)
      
      return () => clearTimeout(timer)
    }
  }, [location.state, navigate])

  // Check if this is the first visit
  useEffect(() => {
    const hasVisitedBefore = localStorage.getItem('rhythmflow_visited')
    if (!hasVisitedBefore) {
      setShowTutorial(true)
      localStorage.setItem('rhythmflow_visited', 'true')
    } else {
      setIsFirstVisit(false)
    }
  }, [])

  const handlePlaySong = (song) => {
    navigate(`/game/${song.songId}`)
  }
  
  const handleTutorialComplete = () => {
    setShowTutorial(false)
    setIsFirstVisit(false)
  }

  return (
    <div className="container py-lg space-y-xl">
      {/* Tutorial */}
      <Tutorial isOpen={showTutorial} onComplete={handleTutorialComplete} />
      
      {/* Error Message */}
      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 left-0 right-0 z-50 mx-auto max-w-md"
          >
            <div className="bg-red-500/90 text-white p-lg rounded-lg shadow-lg backdrop-blur-sm mx-4">
              <div className="flex items-start">
                <AlertTriangle className="mr-3 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="font-medium">Error</p>
                  <p className="text-sm">{errorMessage}</p>
                </div>
                <button 
                  className="ml-auto flex-shrink-0 text-white"
                  onClick={() => setErrorMessage(null)}
                  aria-label="Dismiss"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-xl"
      >
        <h1 className="text-display-medium text-primary mb-4">
          Welcome back, {user.username}
        </h1>
        <p className="text-body text-text-secondary mb-lg">
          Ready to test your rhythm? Choose a track and start tapping!
          {isFirstVisit && (
            <Tooltip content="Need help? Click the tutorial button anytime!">
              <Button 
                variant="ghost" 
                size="sm" 
                className="ml-2 text-primary"
                onClick={() => setShowTutorial(true)}
              >
                <Info size={16} />
              </Button>
            </Tooltip>
          )}
        </p>
        
        {user.highScore > 0 && (
          <div className="inline-flex items-center gap-2 bg-surface/50 rounded-lg px-lg py-md">
            <Tooltip content="Your highest score across all songs">
              <div className="flex items-center gap-2">
                <Trophy className="text-accent" size={20} />
                <span className="text-subheading text-text-primary">
                  Best Score: {user.highScore.toLocaleString()}
                </span>
              </div>
            </Tooltip>
          </div>
        )}
      </motion.div>

      {/* Quick Play Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between mb-lg">
          <h2 className="text-heading text-text-primary flex items-center gap-2">
            <Play size={24} />
            Quick Play
          </h2>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigate('/library')}
          >
            View All
          </Button>
        </div>
        
        <div className="space-y-md">
          {featuredSongs.map((song) => (
            <TrackItem
              key={song.songId}
              song={song}
              onPlay={handlePlaySong}
              showScore={true}
            />
          ))}
        </div>
      </motion.section>

      {/* Top Scores Section */}
      {topScores.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-lg">
            <h2 className="text-heading text-text-primary flex items-center gap-2">
              <Trophy size={24} />
              Your Best Scores
            </h2>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => navigate('/leaderboards')}
            >
              View All
            </Button>
          </div>
          
          <Card>
            <div className="space-y-md">
              {topScores.map((song, index) => (
                <div key={song.songId} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === 0 ? 'bg-accent text-black' :
                      index === 1 ? 'bg-gray-400 text-black' :
                      'bg-gray-600 text-white'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-body text-text-primary">{song.title}</p>
                      <p className="text-caption text-text-secondary">{song.artist}</p>
                    </div>
                  </div>
                  <div className="text-subheading text-primary">
                    {song.highScore.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.section>
      )}

      {/* Getting Started */}
      {user.highScore === 0 && (
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="text-center py-xl">
            <Music size={48} className="text-primary mx-auto mb-lg" />
            <h3 className="text-subheading text-text-primary mb-md">
              New to RhythmFlow?
            </h3>
            <p className="text-body text-text-secondary mb-lg max-w-md mx-auto">
              Tap the falling tiles in perfect sync with the music. 
              The better your timing, the higher your score!
            </p>
            <Button 
              variant="primary"
              onClick={() => handlePlaySong(songs[0])}
            >
              Start First Song
            </Button>
          </Card>
        </motion.section>
      )}
    </div>
  )
}
