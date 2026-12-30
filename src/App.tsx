import { useCallback, useState } from 'react'
import { Desktop } from './components/desktop/Desktop'
import { BootScreen } from './components/desktop/BootScreen'

function App() {
  const [booting, setBooting] = useState(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
    ) {
      return false
    }

    try {
      return (
        sessionStorage.getItem('studyflow-booted') !==
        'true'
      )
    } catch {
      return true
    }
  })

  const completeBoot = useCallback(() => {
    try {
      sessionStorage.setItem(
        'studyflow-booted',
        'true',
      )
    } catch {
      // Continue if session storage is unavailable.
    }

    setBooting(false)
  }, [])

  if (booting) {
    return <BootScreen onComplete={completeBoot} />
  }

  return <Desktop />
}

export default App