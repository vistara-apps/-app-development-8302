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
      <Card className="flex items-center justify-between p-lg">
        <div className="flex-1">
          <h3 className="text-subheading text-text-primary mb-1">{song.title}</h3>
          <p className="text-caption text-text-secondary mb-2">{song.artist}</p>
          <div className="flex items-center gap-2">
            <div className={`flex items-center gap-1 ${getDifficultyColor(song.difficulty)}`}>
              {Array.from({ length: getDifficultyStars(song.difficulty) }).map((_, i) => (
                <Star key={i} size={12} fill="currentColor" />
              ))}
              <span className="text-xs capitalize">{song.difficulty}</span>
            </div>
            <span className="text-xs text-text-secondary">• {song.bpm} BPM</span>
          </div>
          {showScore && song.highScore && (
            <div className="mt-2 text-xs text-primary">
              Best: {song.highScore.toLocaleString()}
            </div>
          )}
        </div>
        
        <Button
          variant="primary"
          size="sm"
          onClick={() => onPlay(song)}
          className="ml-4 flex items-center gap-2"
        >
          <Play size={16} />
          Play
        </Button>
      </Card>
    </motion.div>
  )
}