import React from 'react'

export function ProgressBar({ value = 0, max = 100, className = '' }) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div className={`progress-bar ${className}`}>
      <div 
        className="progress-fill" 
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}