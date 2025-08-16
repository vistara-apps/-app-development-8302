import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from './Button'
import { Card } from './Card'
import { X, ArrowRight, ArrowLeft, HelpCircle } from 'lucide-react'

export function Tutorial({ onComplete, isOpen = false }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isVisible, setIsVisible] = useState(isOpen)
  
  const steps = [
    {
      title: "Welcome to RhythmFlow!",
      content: "Tap to the beat, climb the charts. Let's learn how to play!",
      image: "🎵"
    },
    {
      title: "Tap the Tiles",
      content: "Tiles will fall from the top of the screen. Tap them when they reach the hit zone line for maximum points!",
      image: "👆"
    },
    {
      title: "Timing is Everything",
      content: "The closer to perfect timing, the more points you'll earn. Watch for 'PERFECT', 'GOOD', and 'OK' ratings.",
      image: "⏱️"
    },
    {
      title: "Build Your Combo",
      content: "Each successful hit builds your combo multiplier. Miss a tile and your combo resets to zero!",
      image: "🔄"
    },
    {
      title: "Track Your Progress",
      content: "Check the leaderboards to see how you rank against other players. Practice to improve your scores!",
      image: "🏆"
    }
  ]
  
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleComplete()
    }
  }
  
  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }
  
  const handleComplete = () => {
    setIsVisible(false)
    if (onComplete) onComplete()
  }
  
  const handleOpen = () => {
    setCurrentStep(0)
    setIsVisible(true)
  }
  
  return (
    <>
      {/* Tutorial Button */}
      {!isVisible && (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleOpen}
          className="fixed bottom-20 right-4 z-40 rounded-full w-10 h-10 flex items-center justify-center"
          aria-label="Open Tutorial"
        >
          <HelpCircle size={24} className="text-primary" />
        </Button>
      )}
      
      {/* Tutorial Modal */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md"
            >
              <Card className="relative overflow-hidden">
                {/* Close Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleComplete}
                  className="absolute top-2 right-2 z-10"
                  aria-label="Close Tutorial"
                >
                  <X size={20} />
                </Button>
                
                {/* Step Content */}
                <div className="p-lg">
                  <div className="text-center mb-lg">
                    <div className="text-5xl mb-md">{steps[currentStep].image}</div>
                    <h2 className="text-heading text-primary mb-md">{steps[currentStep].title}</h2>
                    <p className="text-body text-text-secondary">{steps[currentStep].content}</p>
                  </div>
                  
                  {/* Progress Indicators */}
                  <div className="flex justify-center gap-2 mb-lg">
                    {steps.map((_, index) => (
                      <div
                        key={index}
                        className={`w-2 h-2 rounded-full ${
                          index === currentStep ? 'bg-primary' : 'bg-surface'
                        }`}
                      />
                    ))}
                  </div>
                  
                  {/* Navigation Buttons */}
                  <div className="flex justify-between">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handlePrevious}
                      disabled={currentStep === 0}
                      className={currentStep === 0 ? 'invisible' : ''}
                    >
                      <ArrowLeft size={16} className="mr-1" />
                      Previous
                    </Button>
                    
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleNext}
                    >
                      {currentStep < steps.length - 1 ? (
                        <>
                          Next
                          <ArrowRight size={16} className="ml-1" />
                        </>
                      ) : (
                        'Got it!'
                      )}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
