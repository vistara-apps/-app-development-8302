import React from 'react'
import { motion } from 'framer-motion'

export function LoadingSpinner({ size = 'md', color = 'primary', className = '' }) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  }
  
  const colorClasses = {
    primary: 'border-primary',
    white: 'border-white',
    accent: 'border-accent',
    success: 'border-success'
  }
  
  const spinTransition = {
    repeat: Infinity,
    ease: "linear",
    duration: 1
  }
  
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <motion.div
        className={`${sizeClasses[size]} rounded-full border-4 border-t-transparent ${colorClasses[color]}`}
        animate={{ rotate: 360 }}
        transition={spinTransition}
        role="status"
        aria-label="Loading"
      />
    </div>
  )
}
