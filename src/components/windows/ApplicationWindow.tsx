import type { ReactNode } from 'react'
import { X, Minus } from 'lucide-react'
import type { Application } from '../../types/application'
import { ApplicationIcon } from '../desktop/ApplicationIcon'

interface ApplicationWindowProps {
  application: Application
  children: ReactNode
  status?: string
  onClose: () => void
  onMinimise: () => void
}

export function ApplicationWindow({
  application,
  children,
  status = 'Ready',
  onClose,
  onMinimise,
}: ApplicationWindowProps) {
  return (
    <section
      className="desktop-window"
      aria-labelledby="active-window-title"
    >
      <header className="desktop-window-titlebar">
        <ApplicationIcon id={application.id} size={20} />

        <h2 id="active-window-title">
          {application.windowTitle}
        </h2>

        <button
          type="button"
          className="window-close-button"
          aria-label={`Minimise ${application.windowTitle}`}
          onClick={onMinimise}
        >
          <Minus size={16} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="window-close-button"
          aria-label={`Close ${application.windowTitle}`}
          onClick={onClose}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </header>

      <div className="application-window-body">
        {children}
      </div>

      <footer className="desktop-window-statusbar">
        {status}
      </footer>
    </section>
  )
}