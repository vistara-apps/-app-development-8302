import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { TrackItem } from '../components/TrackItem'
import { Search, Filter } from 'lucide-react'
import { useGameStore } from '../store/gameStore'
import { motion } from 'framer-motion'

export function Library() {
  const navigate = useNavigate()
  const { songs } = useGameStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState('all')
  const [sortBy, setSortBy] = useState('title')

  const handlePlaySong = (song) => {
    navigate(`/game/${song.songId}`)
  }

  const filteredAndSortedSongs = songs
    .filter(song => {
      const matchesSearch = song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           song.artist.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesDifficulty = difficultyFilter === 'all' || song.difficulty === difficultyFilter
      return matchesSearch && matchesDifficulty
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title)
        case 'artist':
          return a.artist.localeCompare(b.artist)
        case 'difficulty':
          const diffOrder = { easy: 1, medium: 2, hard: 3 }
          return diffOrder[a.difficulty] - diffOrder[b.difficulty]
        case 'bpm':
          return a.bpm - b.bpm
        case 'highScore':
          return (b.highScore || 0) - (a.highScore || 0)
        default:
          return 0
      }
    })

  return (
    <div className="container py-lg space-y-lg">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-display-medium text-primary mb-2">Music Library</h1>
        <p className="text-body text-text-secondary">
          Choose from {songs.length} available tracks
        </p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <div className="space-y-lg">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={20} />
              <input
                type="text"
                placeholder="Search songs or artists..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-md bg-bg border border-surface rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-md">
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-text-secondary" />
                <span className="text-caption text-text-secondary">Difficulty:</span>
                <select
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value)}
                  className="bg-bg border border-surface rounded px-md py-1 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">All</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-caption text-text-secondary">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-bg border border-surface rounded px-md py-1 text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="title">Title</option>
                  <option value="artist">Artist</option>
                  <option value="difficulty">Difficulty</option>
                  <option value="bpm">BPM</option>
                  <option value="highScore">High Score</option>
                </select>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Song List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-md"
      >
        {filteredAndSortedSongs.length === 0 ? (
          <Card className="text-center py-xl">
            <p className="text-body text-text-secondary">
              No songs found matching your criteria.
            </p>
          </Card>
        ) : (
          filteredAndSortedSongs.map((song, index) => (
            <motion.div
              key={song.songId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <TrackItem
                song={song}
                onPlay={handlePlaySong}
                showScore={true}
              />
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  )
}