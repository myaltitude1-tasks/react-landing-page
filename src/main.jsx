import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import App from './App.jsx'
import './index.css'
import './styles/fonts.css'

class AppErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('NuVique failed to render.', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-content-center bg-ink-950 px-6 text-center text-text-on-dark">
          <h1 className="text-2xl">NuVique could not load</h1>
          <p className="mt-3">Refresh the page to try again.</p>
          <a className="mt-5 font-semibold text-flux-400 underline" href="/">
            Refresh page
          </a>
        </main>
      )
    }

    return this.props.children
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>
    </MotionConfig>
  </StrictMode>,
)
