import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function Tooltip({ 
  children, 
  content, 
  position = 'top', 
  delay = 0.5,
  className = '',
  showArrow = true
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [timeoutId, setTimeoutId] = useState(null)
  
  const handleMouseEnter = () => {
    const id = setTimeout(() => {
      setIsVisible(true)
    }, delay * 1000)
    setTimeoutId(id)
  }
  
  const handleMouseLeave = () => {
    if (timeoutId) clearTimeout(timeoutId)
    setIsVisible(false)
  }
  
  const positions = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2'
  }
  
  const arrows = {
    top: 'top-full left-1/2 transform -translate-x-1/2 border-t-surface border-l-transparent border-r-transparent border-b-transparent',
    bottom: 'bottom-full left-1/2 transform -translate-x-1/2 border-b-surface border-l-transparent border-r-transparent border-t-transparent',
    left: 'left-full top-1/2 transform -translate-y-1/2 border-l-surface border-t-transparent border-b-transparent border-r-transparent',
    right: 'right-full top-1/2 transform -translate-y-1/2 border-r-surface border-t-transparent border-b-transparent border-l-transparent'
  }
  
  return (
    <div 
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleMouseEnter}
      onBlur={handleMouseLeave}
    >
      {children}
      
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-50 ${positions[position]} ${className}`}
          >
            <div className="bg-surface text-text-primary rounded-md py-sm px-md shadow-lg text-sm whitespace-nowrap">
              {content}
            </div>
            
            {showArrow && (
              <div 
                className={`absolute w-0 h-0 border-4 ${arrows[position]}`}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
