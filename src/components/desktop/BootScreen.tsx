import { useEffect, useState } from 'react'
import { Monitor, Activity } from 'lucide-react'
import './BootScreen.css'

interface BootScreenProps {
  onComplete: () => void
}

const bootMessages = [
  'Initialising StudyFlow OS...',
  'Loading academic files...',
  'Mounting subject folders...',
  'Synchronising calendar...',
  'Calculating academic progress...',
  'System ready.',
]

export function BootScreen({
  onComplete,
}: BootScreenProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((current) =>
        Math.min(current + 5, 100),
      )
    }, 120)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress === 100) {
      onComplete()
    }
  }, [progress, onComplete])

  const messageIndex = Math.min(
    Math.floor(progress / 20),
    bootMessages.length - 1,
  )

  return (
    <main className="boot-screen">
      <section
        className="boot-window"
        aria-labelledby="boot-heading"
      >
        <header className="boot-titlebar">
          <Monitor size={18} aria-hidden="true" />

          <span>StudyFlow.exe</span>

          <button
            type="button"
            onClick={onComplete}
            aria-label="Skip startup"
          >
            ×
          </button>
        </header>

        <div className="boot-content">
          <div className="boot-computer">
            <Monitor
              size={76}
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <Activity
              size={32}
              className="boot-computer-activity"
              aria-hidden="true"
            />
          </div>

          <span className="boot-version">
            SYSTEM VERSION 1.0
          </span>

          <h1 id="boot-heading">
            StudyFlow OS
          </h1>

          <p className="boot-tagline">
            Your academic life, rebooted.
          </p>

          <div className="boot-loading">
            <progress
              value={progress}
              max={100}
              aria-label="StudyFlow startup progress"
            />

            <div className="boot-loading-status">
              <span>
                {bootMessages[messageIndex]}
              </span>

              <strong>{progress}%</strong>
            </div>
          </div>

          <button
            type="button"
            className="boot-skip"
            onClick={onComplete}
          >
            Skip startup
          </button>
        </div>

        <footer className="boot-footer">
          <span>STUDYFLOW SYSTEMS</span>

          <span>v1.0</span>
        </footer>
      </section>
    </main>
  )
}