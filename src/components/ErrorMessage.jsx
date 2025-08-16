import React from 'react'
import { Card } from './Card'
import { Button } from './Button'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export function ErrorMessage({ 
  title = "Something went wrong", 
  message = "We're sorry, but an error occurred. Please try again.",
  error = null,
  showHomeButton = true,
  onReset = null
}) {
  const navigate = useNavigate()
  
  const handleGoHome = () => {
    navigate('/')
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-bg">
      <Card className="max-w-md w-full">
        <div className="p-lg text-center">
          <AlertTriangle size={48} className="text-warning mx-auto mb-lg" />
          
          <h2 className="text-heading text-text-primary mb-md">{title}</h2>
          <p className="text-body text-text-secondary mb-lg">{message}</p>
          
          {error && process.env.NODE_ENV === 'development' && (
            <div className="mb-lg p-md bg-surface/50 rounded-md text-left overflow-auto max-h-40">
              <p className="text-sm font-mono text-red-400 whitespace-pre-wrap">
                {error.toString()}
              </p>
            </div>
          )}
          
          <div className="flex flex-col gap-md">
            {onReset && (
              <Button variant="primary" onClick={onReset}>
                <RefreshCw size={16} className="mr-2" />
                Try Again
              </Button>
            )}
            
            {showHomeButton && (
              <Button 
                variant={onReset ? "secondary" : "primary"} 
                onClick={handleGoHome}
              >
                <Home size={16} className="mr-2" />
                Go to Home
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
