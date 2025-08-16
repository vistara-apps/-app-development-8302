import React from 'react'
import { motion } from 'framer-motion'

export function Card({ children, variant = 'default', className = '', ...props }) {
  const variantClasses = {
    default: 'card',
    elevated: 'card-elevated'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}