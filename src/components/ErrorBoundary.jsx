import React, { Component } from 'react'
import { ErrorMessage } from './ErrorMessage'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { 
      hasError: false,
      error: null,
      errorInfo: null
    }
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to an error reporting service
    console.error('Error caught by ErrorBoundary:', error, errorInfo)
    this.setState({ errorInfo })
  }

  handleReset = () => {
    this.setState({ 
      hasError: false,
      error: null,
      errorInfo: null
    })
    
    // If a reset handler was provided, call it
    if (this.props.onReset) {
      this.props.onReset()
    }
  }

  render() {
    if (this.state.hasError) {
      // Render fallback UI
      return (
        <ErrorMessage 
          title={this.props.title || "Something went wrong"}
          message={this.props.message || "We're sorry, but an error occurred. Please try again."}
          error={this.state.error}
          onReset={this.handleReset}
        />
      )
    }

    // If no error, render children normally
    return this.props.children
  }
}
