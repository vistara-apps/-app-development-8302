import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Modal } from '../components/Modal'
import { Volume2, VolumeX, Smartphone, Info, RotateCcw } from 'lucide-react'
import { useGameStore } from '../store/gameStore'
import { motion } from 'framer-motion'

export function Settings() {
  const { user } = useGameStore()
  const [showAbout, setShowAbout] = useState(false)
  const [showReset, setShowReset] = useState(false)
  const [volume, setVolume] = useState(80)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [hapticEnabled, setHapticEnabled] = useState(true)

  const handleReset = () => {
    // Reset user data (in a real app, this would clear localStorage/database)
    setShowReset(false)
    alert('Game data has been reset!')
  }

  const settingSections = [
    {
      title: 'Audio',
      icon: Volume2,
      settings: [
        {
          type: 'toggle',
          label: 'Sound Effects',
          description: 'Enable tap sounds and audio feedback',
          value: soundEnabled,
          onChange: setSoundEnabled
        },
        {
          type: 'slider',
          label: 'Volume',
          description: 'Adjust game volume',
          value: volume,
          onChange: setVolume,
          min: 0,
          max: 100,
          disabled: !soundEnabled
        }
      ]
    },
    {
      title: 'Gameplay',
      icon: Smartphone,
      settings: [
        {
          type: 'toggle',
          label: 'Haptic Feedback',
          description: 'Vibrate on tile taps (mobile only)',
          value: hapticEnabled,
          onChange: setHapticEnabled
        }
      ]
    }
  ]

  return (
    <div className="container py-lg space-y-lg">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-display-medium text-primary mb-2">Settings</h1>
        <p className="text-body text-text-secondary">
          Customize your RhythmFlow experience
        </p>
      </motion.div>

      {/* User Profile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card variant="elevated">
          <div className="flex items-center gap-lg">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {user.username.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h2 className="text-subheading text-text-primary">{user.username}</h2>
              <p className="text-caption text-text-secondary">
                High Score: {user.highScore.toLocaleString()}
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Settings Sections */}
      {settingSections.map((section, sectionIndex) => (
        <motion.section
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 + sectionIndex * 0.1 }}
        >
          <h2 className="text-heading text-text-primary flex items-center gap-2 mb-lg">
            <section.icon size={24} />
            {section.title}
          </h2>
          
          <Card>
            <div className="space-y-lg">
              {section.settings.map((setting, index) => (
                <div key={index} className="space-y-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-body text-text-primary">{setting.label}</p>
                      <p className="text-caption text-text-secondary">{setting.description}</p>
                    </div>
                    
                    {setting.type === 'toggle' && (
                      <button
                        onClick={() => setting.onChange(!setting.value)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          setting.value ? 'bg-primary' : 'bg-surface'
                        }`}
                      >
                        <div
                          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                            setting.value ? 'translate-x-7' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    )}
                    
                    {setting.type === 'slider' && (
                      <div className="flex items-center gap-md">
                        <input
                          type="range"
                          min={setting.min}
                          max={setting.max}
                          value={setting.value}
                          onChange={(e) => setting.onChange(Number(e.target.value))}
                          disabled={setting.disabled}
                          className="w-24 accent-primary disabled:opacity-50"
                        />
                        <span className="text-caption text-text-secondary w-8">
                          {setting.value}%
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {index < section.settings.length - 1 && (
                    <hr className="border-surface" />
                  )}
                </div>
              ))}
            </div>
          </Card>
        </motion.section>
      ))}

      {/* Actions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-heading text-text-primary mb-lg">Actions</h2>
        
        <Card>
          <div className="space-y-md">
            <Button
              variant="outline"
              className="w-full justify-center"
              onClick={() => setShowAbout(true)}
            >
              <Info size={16} className="mr-2" />
              About RhythmFlow
            </Button>
            
            <Button
              variant="destructive"
              className="w-full justify-center"
              onClick={() => setShowReset(true)}
            >
              <RotateCcw size={16} className="mr-2" />
              Reset Game Data
            </Button>
          </div>
        </Card>
      </motion.section>

      {/* About Modal */}
      <Modal
        isOpen={showAbout}
        onClose={() => setShowAbout(false)}
        title="About RhythmFlow"
      >
        <div className="space-y-lg">
          <div className="text-center">
            <h3 className="text-subheading text-primary mb-md">RhythmFlow v1.0</h3>
            <p className="text-caption text-text-secondary">
              Tap to the beat, climb the charts
            </p>
          </div>
          
          <div className="space-y-md">
            <p className="text-body text-text-primary">
              RhythmFlow is a minimalist rhythm game that challenges you to tap tiles
              in perfect sync with the music. Test your timing, achieve high scores,
              and compete on the leaderboards.
            </p>
            
            <div className="bg-bg rounded p-md">
              <h4 className="text-subheading text-text-primary mb-md">How to Play:</h4>
              <ul className="text-caption text-text-secondary space-y-1">
                <li>• Tap tiles as they fall down the screen</li>
                <li>• Time your taps with the music beat</li>
                <li>• Perfect timing gives higher scores</li>
                <li>• Build combos for bonus points</li>
                <li>• Miss too many tiles and the song ends</li>
              </ul>
            </div>
          </div>
          
          <div className="text-center">
            <Button variant="primary" onClick={() => setShowAbout(false)}>
              Got it!
            </Button>
          </div>
        </div>
      </Modal>

      {/* Reset Confirmation Modal */}
      <Modal
        isOpen={showReset}
        onClose={() => setShowReset(false)}
        title="Reset Game Data"
      >
        <div className="space-y-lg">
          <p className="text-body text-text-primary">
            Are you sure you want to reset all your game data? This will:
          </p>
          
          <ul className="text-caption text-text-secondary space-y-1 bg-bg rounded p-md">
            <li>• Clear all high scores</li>
            <li>• Reset your progress</li>
            <li>• Remove all saved preferences</li>
          </ul>
          
          <p className="text-caption text-warning">
            This action cannot be undone.
          </p>
          
          <div className="flex gap-md">
            <Button 
              variant="secondary" 
              className="flex-1"
              onClick={() => setShowReset(false)}
            >
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              className="flex-1"
              onClick={handleReset}
            >
              Reset Data
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}