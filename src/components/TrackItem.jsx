import React from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { Play, Star } from 'lucide-react'
import { motion } from 'framer-motion'

export function TrackItem({ song, onPlay, showScore = false }) {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'text-success'
      case 'medium': return 'text-warning'
      case 'hard': return 'text-red-500'
      default: return 'text-text-secondary'
    }
  }

  const getDifficultyStars = (difficulty) => {
    const stars = {
      easy: 1,
      medium: 2,
      hard: 3
    }
    return stars[difficulty] || 1
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className="flex items-center justify-between p-lg min-h-[88px]">
        <div className="flex-1 py-2">
          <h3 className="text-subheading text-text-primary mb-1">{song.title}</h3>
          <p className="text-caption text-text-secondary mb-2">{song.artist}</p>
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 ${getDifficultyColor(song.difficulty)}`}>
              {Array.from({ length: getDifficultyStars(song.difficulty) }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
              <span className="text-sm capitalize">{song.difficulty}</span>
            </div>
            <span className="text-sm text-text-secondary">• {song.bpm} BPM</span>
          </div>
          {showScore && song.highScore && (
            <div className="mt-2 text-sm text-primary">
              Best: {song.highScore.toLocaleString()}
            </div>
          )}
        </div>
        
        <Button
          variant="primary"
          size="md"
          onClick={() => onPlay(song)}
          className="ml-4 flex items-center gap-2"
          aria-label={`Play ${song.title}`}
        >
          <Play size={18} />
          Play
        </Button>
      </Card>
    </motion.div>
  )
}
