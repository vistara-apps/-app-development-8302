import React, { useEffect, useState, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useGameStore } from '../store/gameStore'
import { Button } from '../components/Button'
import { ProgressBar } from '../components/ProgressBar'
import { Modal } from '../components/Modal'
import { LoadingSpinner } from '../components/LoadingSpinner'
import { motion, AnimatePresence } from 'framer-motion'
import { Pause, Play, Home, RotateCcw, Music } from 'lucide-react'

export function Game() {
  const { songId } = useParams()
  const navigate = useNavigate()
  const gameAreaRef = useRef(null)
  const animationFrameRef = useRef()
  const gameLoopRef = useRef()
  const startTimeRef = useRef()
  
  const {
    currentSong,
    isGameActive,
    score,
    combo,
    accuracy,
    gameProgress,
    tiles,
    startGame,
    endGame,
    getSongById,
    addTile,
    removeTile,
    updateTile,
    updateScore,
    resetCombo,
    updateGameProgress,
    clearTiles
  } = useGameStore()

  const [isPaused, setIsPaused] = useState(false)
  const [showGameOver, setShowGameOver] = useState(false)
  const [gameResult, setGameResult] = useState(null)
  const [hitEffects, setHitEffects] = useState([])
  const [missedTiles, setMissedTiles] = useState(0)

  // Load song data
  useEffect(() => {
    try {
      const song = getSongById(songId)
      if (!song) {
        throw new Error(`Song with ID ${songId} not found`)
      }
      startGame(song)
      startTimeRef.current = Date.now()
    } catch (error) {
      console.error('Error loading song:', error)
      // Show error message and navigate back after a delay
      setTimeout(() => {
        navigate('/', { 
          state: { 
            error: true, 
            errorMessage: 'Failed to load song. Please try again or select a different song.' 
          } 
        })
      }, 1500)
    }
  }, [songId, navigate, getSongById, startGame])

  // Game loop for spawning tiles
  const spawnTile = useCallback(() => {
    if (!currentSong || isPaused) return

    const lanes = 4
    const lane = Math.floor(Math.random() * lanes)
    const laneWidth = 100 / lanes
    const tileWidth = 80 // Increased from 64 for better touch targets
    const laneCenter = (lane * laneWidth) + (laneWidth / 2)
    const tileLeft = laneCenter - (tileWidth / (2 * window.innerWidth / 100))

    const newTile = {
      lane,
      x: `${laneLeft}%`,
      y: -100,
      speed: 2 + (currentSong.difficulty === 'easy' ? 0 : currentSong.difficulty === 'medium' ? 0.5 : 1),
      hitZone: window.innerHeight - 150, // Near bottom of screen
      isHit: false,
      isMissed: false
    }

    addTile(newTile)
  }, [currentSong, isPaused, addTile])

  // Game loop for updating tiles
  const updateGameLoop = useCallback(() => {
    if (!isGameActive || isPaused || !currentSong) return

    const currentTime = Date.now()
    const elapsed = currentTime - startTimeRef.current
    const songDuration = currentSong.duration * 1000 // Convert to ms
    const progress = Math.min((elapsed / songDuration) * 100, 100)
    
    updateGameProgress(progress)

    // Update tile positions
    tiles.forEach(tile => {
      if (tile.isHit || tile.isMissed) return

      const newY = tile.y + tile.speed
      updateTile(tile.id, { y: newY })

      // Check if tile missed
      if (newY > tile.hitZone + 100 && !tile.isMissed) {
        updateTile(tile.id, { isMissed: true })
        resetCombo()
        setMissedTiles(prev => prev + 1)
        
        // Add miss visual feedback
        const tileElement = document.getElementById(`tile-${tile.id}`);
        if (tileElement) {
          tileElement.classList.add('animate-tile-miss');
          
          // Add "MISS" text
          const missText = document.createElement('div');
          missText.className = 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-red-500 font-bold text-lg z-10';
          missText.textContent = 'MISS';
          tileElement.appendChild(missText);
          
          // Haptic feedback for miss
          if (navigator.vibrate) {
            navigator.vibrate([20, 30, 20, 30, 20]);
          }
        }
        
        // Remove missed tile after animation
        setTimeout(() => removeTile(tile.id), 500)
      }

      // Remove tiles that are off screen
      if (newY > window.innerHeight + 100) {
        removeTile(tile.id)
      }
    })

    // Check for game end conditions
    if (progress >= 100) {
      // Song completed
      const finalScore = endGame()
      setGameResult({
        completed: true,
        score: finalScore,
        accuracy: Math.max(0, 100 - (missedTiles / (tiles.length + missedTiles)) * 100),
        message: 'Song Complete!'
      })
      setShowGameOver(true)
      return
    }

    if (missedTiles >= 10) {
      // Too many misses
      const finalScore = endGame()
      setGameResult({
        completed: false,
        score: finalScore,
        accuracy: Math.max(0, 100 - (missedTiles / (tiles.length + missedTiles)) * 100),
        message: 'Game Over'
      })
      setShowGameOver(true)
      return
    }

    animationFrameRef.current = requestAnimationFrame(updateGameLoop)
  }, [isGameActive, isPaused, currentSong, tiles, missedTiles, updateGameProgress, updateTile, removeTile, resetCombo, endGame])

  // Tile spawning interval
  useEffect(() => {
    if (!isGameActive || isPaused) return

    const spawnInterval = setInterval(() => {
      spawnTile()
    }, 1000 - (currentSong?.bpm || 120) * 2) // Spawn rate based on BPM

    return () => clearInterval(spawnInterval)
  }, [isGameActive, isPaused, spawnTile, currentSong])

  // Start game loop
  useEffect(() => {
    if (isGameActive && !isPaused) {
      animationFrameRef.current = requestAnimationFrame(updateGameLoop)
    }
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [isGameActive, isPaused, updateGameLoop])

  // Handle tile tap
  const handleTileTap = useCallback((tile) => {
    if (tile.isHit || tile.isMissed || isPaused) return

    const tileElement = document.getElementById(`tile-${tile.id}`)
    if (!tileElement) return

    const rect = tileElement.getBoundingClientRect()
    const distanceFromHitZone = Math.abs(rect.bottom - tile.hitZone)
    
    // Score based on accuracy
    let points = 0
    let accuracyRating = ''
    
    if (distanceFromHitZone < 30) {
      points = 1000 + (combo * 10) // Perfect hit
      accuracyRating = 'PERFECT'
    } else if (distanceFromHitZone < 60) {
      points = 500 + (combo * 5) // Good hit
      accuracyRating = 'GOOD'
    } else if (distanceFromHitZone < 100) {
      points = 200 + (combo * 2) // OK hit
      accuracyRating = 'OK'
    } else {
      // Miss
      resetCombo()
      setMissedTiles(prev => prev + 1)
      return
    }

    // Update score and mark tile as hit
    updateScore(points)
    updateTile(tile.id, { isHit: true })

    // Add hit effect
    const newEffect = {
      id: Date.now(),
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      points,
      rating: accuracyRating,
      color: accuracyRating === 'PERFECT' ? 'text-success' : 
             accuracyRating === 'GOOD' ? 'text-primary' : 'text-warning'
    }
    setHitEffects(prev => [...prev, newEffect])

    // Remove effect after animation
    setTimeout(() => {
      setHitEffects(prev => prev.filter(effect => effect.id !== newEffect.id))
    }, 1200)

    // Remove tile after hit animation
    setTimeout(() => removeTile(tile.id), 200)

    // Haptic feedback (mobile) - different patterns based on accuracy
    if (navigator.vibrate) {
      if (accuracyRating === 'PERFECT') {
        navigator.vibrate([40, 30, 40]); // Double pulse for perfect
      } else if (accuracyRating === 'GOOD') {
        navigator.vibrate(60); // Medium pulse for good
      } else {
        navigator.vibrate(30); // Short pulse for OK
      }
    }
    
    // Add visual flash effect to the game area
    const gameArea = gameAreaRef.current;
    if (gameArea) {
      const flash = document.createElement('div');
      flash.className = `absolute inset-0 pointer-events-none z-10 ${
        accuracyRating === 'PERFECT' ? 'bg-success/20' : 
        accuracyRating === 'GOOD' ? 'bg-primary/20' : 'bg-warning/20'
      }`;
      gameArea.appendChild(flash);
      setTimeout(() => flash.remove(), 150);
    }
  }, [combo, updateScore, updateTile, removeTile, resetCombo, isPaused])

  // Handle pause/resume
  const togglePause = () => {
    setIsPaused(!isPaused)
  }

  // Handle exit game
  const handleExit = () => {
    endGame()
    navigate('/')
  }

  // Handle restart
  const handleRestart = () => {
    clearTiles()
    setMissedTiles(0)
    setHitEffects([])
    setShowGameOver(false)
    setGameResult(null)
    if (currentSong) {
      startGame(currentSong)
      startTimeRef.current = Date.now()
    }
  }

  if (!currentSong || !isGameActive) {
    return (
      <div className="game-area flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-lg bg-surface/50 backdrop-blur-sm rounded-lg shadow-lg"
        >
          <Music size={48} className="text-primary mx-auto mb-md animate-pulse" />
          <LoadingSpinner size="md" className="mb-md" />
          <p className="text-subheading text-text-primary mb-sm">Loading song...</p>
          <p className="text-body text-text-secondary">Preparing your rhythm experience</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="game-area" ref={gameAreaRef}>
      {/* Game UI Overlay */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/50 to-transparent p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-subheading text-white font-bold">{currentSong.title}</h2>
            <p className="text-caption text-white/80">{currentSong.artist}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={togglePause}
            className="text-white"
          >
            {isPaused ? <Play size={20} /> : <Pause size={20} />}
          </Button>
        </div>

        <ProgressBar value={gameProgress} className="mb-4" />

        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-caption opacity-80">Score</p>
              <p className="text-subheading font-bold">{score.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-caption opacity-80">Combo</p>
              <p className="text-subheading font-bold text-accent">{combo}x</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-caption opacity-80">Accuracy</p>
            <p className="text-subheading font-bold">{Math.round(accuracy)}%</p>
          </div>
        </div>
      </div>

      {/* Hit Zone Indicator */}
      <div 
        className="absolute left-0 right-0 border-2 border-primary/50 bg-primary/10"
        style={{ 
          bottom: '150px', 
          height: '4px',
          boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
        }}
      />

      {/* Tiles */}
      <AnimatePresence>
        {tiles.map(tile => (
          <motion.div
            key={tile.id}
            id={`tile-${tile.id}`}
            className={`tile ${tile.isHit ? 'animate-tile-hit' : ''}`}
            style={{
              left: tile.x,
              top: tile.y,
              willChange: 'transform, opacity' // Optimize for animation performance
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: tile.isHit ? 0 : 1, 
              scale: tile.isHit ? 1.2 : 1
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ 
              duration: 0.2,
              // Use hardware acceleration
              type: 'tween'
            }}
            onClick={() => handleTileTap(tile)}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </AnimatePresence>

      {/* Hit Effects */}
      <AnimatePresence>
        {hitEffects.map(effect => (
          <motion.div
            key={effect.id}
            className="absolute pointer-events-none z-20"
            style={{
              left: effect.x,
              top: effect.y,
              transform: 'translate(-50%, -50%)',
              willChange: 'transform, opacity' // Optimize for animation performance
            }}
            initial={{ opacity: 0, scale: 0.5, y: 0 }}
            animate={{ opacity: 1, scale: 1.2, y: -50 }}
            exit={{ opacity: 0, scale: 0.5, y: -100 }}
            transition={{ 
              duration: 0.8, 
              type: "tween", // Use tween instead of spring for better performance
              ease: "easeOut" 
            }}
          >
            <div className="text-center">
              <p className="text-xl font-bold text-accent animate-score-pop">
                +{effect.points}
              </p>
              <p className={`text-base font-bold ${effect.color} drop-shadow-glow`}>
                {effect.rating}
              </p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Pause Overlay */}
      {isPaused && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-30"
        >
          <div className="text-center space-y-lg">
            <h2 className="text-display-medium text-white">Paused</h2>
            <div className="flex flex-col gap-md">
              <Button variant="primary" onClick={togglePause}>
                <Play size={16} className="mr-2" />
                Resume
              </Button>
              <Button variant="secondary" onClick={handleRestart}>
                <RotateCcw size={16} className="mr-2" />
                Restart
              </Button>
              <Button variant="outline" onClick={handleExit}>
                <Home size={16} className="mr-2" />
                Exit
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Game Over Modal */}
      <Modal
        isOpen={showGameOver}
        onClose={() => {}}
        title={gameResult?.message}
        showCloseButton={false}
      >
        <div className="text-center space-y-lg">
          <div className="space-y-md">
            <div>
              <p className="text-caption text-text-secondary">Final Score</p>
              <p className="text-display-medium text-primary">
                {gameResult?.score.toLocaleString()}
              </p>
            </div>
            
            <div className="flex justify-center gap-lg">
              <div>
                <p className="text-caption text-text-secondary">Accuracy</p>
                <p className="text-subheading text-text-primary">
                  {Math.round(gameResult?.accuracy || 0)}%
                </p>
              </div>
              <div>
                <p className="text-caption text-text-secondary">Max Combo</p>
                <p className="text-subheading text-text-primary">{combo}x</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-md">
            <Button variant="primary" onClick={handleRestart}>
              <RotateCcw size={16} className="mr-2" />
              Play Again
            </Button>
            <Button variant="secondary" onClick={handleExit}>
              <Home size={16} className="mr-2" />
              Back to Menu
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
