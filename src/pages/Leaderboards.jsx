import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Trophy, Medal, Award, Star } from 'lucide-react'
import { useGameStore } from '../store/gameStore'
import { motion } from 'framer-motion'

export function Leaderboards() {
  const { songs, user, getLeaderboard } = useGameStore()
  const [selectedTab, setSelectedTab] = useState('overall')
  
  const overallLeaderboard = getLeaderboard()
  const songsWithScores = songs.filter(song => song.highScore > 0)

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <Trophy className="text-accent" size={20} />
      case 2: return <Medal className="text-gray-400" size={20} />
      case 3: return <Award className="text-yellow-600" size={20} />
      default: return <Star className="text-text-secondary" size={16} />
    }
  }

  const getRankBadge = (rank) => {
    const baseClasses = "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
    switch (rank) {
      case 1: return `${baseClasses} bg-accent text-black`
      case 2: return `${baseClasses} bg-gray-400 text-black`
      case 3: return `${baseClasses} bg-yellow-600 text-black`
      default: return `${baseClasses} bg-surface text-text-primary`
    }
  }

  const tabs = [
    { id: 'overall', label: 'Overall', icon: Trophy },
    { id: 'songs', label: 'By Song', icon: Star }
  ]

  return (
    <div className="container py-lg space-y-lg">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-display-medium text-primary mb-2">Leaderboards</h1>
        <p className="text-body text-text-secondary">
          See how you rank among the best
        </p>
      </motion.div>

      {/* User Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card variant="elevated" className="text-center py-lg">
          <div className="flex items-center justify-center gap-lg">
            <div>
              <p className="text-caption text-text-secondary">Your Best Score</p>
              <p className="text-display-medium text-primary">{user.highScore.toLocaleString()}</p>
            </div>
            <div className="h-16 w-px bg-surface"></div>
            <div>
              <p className="text-caption text-text-secondary">Songs Played</p>
              <p className="text-display-medium text-primary">{songsWithScores.length}</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex bg-surface rounded-lg p-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSelectedTab(id)}
              className={`flex-1 flex items-center justify-center gap-2 py-md px-lg rounded-md transition-all ${
                selectedTab === id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        key={selectedTab}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        {selectedTab === 'overall' && (
          <div className="space-y-lg">
            <h2 className="text-heading text-text-primary">Your Best Performances</h2>
            
            {overallLeaderboard.length === 0 ? (
              <Card className="text-center py-xl">
                <Trophy size={48} className="text-text-secondary mx-auto mb-lg opacity-50" />
                <h3 className="text-subheading text-text-secondary mb-md">No scores yet</h3>
                <p className="text-body text-text-secondary">
                  Play some songs to see your scores here!
                </p>
              </Card>
            ) : (
              <Card>
                <div className="space-y-lg">
                  {overallLeaderboard.map((song, index) => (
                    <motion.div
                      key={song.songId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-lg">
                        <div className={getRankBadge(index + 1)}>
                          {index + 1}
                        </div>
                        <div className="flex items-center gap-md">
                          {getRankIcon(index + 1)}
                          <div>
                            <p className="text-body text-text-primary font-medium">{song.title}</p>
                            <p className="text-caption text-text-secondary">{song.artist}</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-subheading text-primary font-bold">
                          {song.highScore.toLocaleString()}
                        </p>
                        <p className="text-caption text-text-secondary capitalize">
                          {song.difficulty}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}

        {selectedTab === 'songs' && (
          <div className="space-y-lg">
            <h2 className="text-heading text-text-primary">Scores by Song</h2>
            
            {songs.map((song, index) => (
              <motion.div
                key={song.songId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
              >
                <Card>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-subheading text-text-primary">{song.title}</h3>
                      <p className="text-caption text-text-secondary mb-1">{song.artist}</p>
                      <p className="text-caption text-text-secondary capitalize">
                        {song.difficulty} • {song.bpm} BPM
                      </p>
                    </div>
                    <div className="text-right">
                      {song.highScore > 0 ? (
                        <>
                          <p className="text-subheading text-primary font-bold">
                            {song.highScore.toLocaleString()}
                          </p>
                          <p className="text-caption text-success">Personal Best</p>
                        </>
                      ) : (
                        <p className="text-caption text-text-secondary">Not played</p>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}