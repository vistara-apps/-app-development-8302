import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { TrackItem } from '../components/TrackItem'
import { Play, Trophy, Music } from 'lucide-react'
import { useGameStore } from '../store/gameStore'
import { motion } from 'framer-motion'

export function Home() {
  const navigate = useNavigate()
  const { songs, user, getLeaderboard } = useGameStore()
  
  const featuredSongs = songs.slice(0, 3)
  const topScores = getLeaderboard().slice(0, 3)

  const handlePlaySong = (song) => {
    navigate(`/game/${song.songId}`)
  }

  return (
    <div className="container py-lg space-y-xl">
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
        </p>
        
        {user.highScore > 0 && (
          <div className="inline-flex items-center gap-2 bg-surface/50 rounded-lg px-lg py-md">
            <Trophy className="text-accent" size={20} />
            <span className="text-subheading text-text-primary">
              Best Score: {user.highScore.toLocaleString()}
            </span>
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