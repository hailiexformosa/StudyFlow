import { useState } from 'react'
import { Monitor, Volume2 } from 'lucide-react'
import type { ApplicationId } from '../../types/application'
import { useClock } from '../../hooks/useClock'
import { applications } from './applications'
import { ApplicationIcon } from './ApplicationIcon'

interface TaskbarProps {
  activeApplication: ApplicationId | null
  onOpen: (id: ApplicationId) => void
}

export function Taskbar({
  activeApplication,
  onOpen,
}: TaskbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { time, date } = useClock()

  const active = applications.find(
    (application) => application.id === activeApplication,
  )

  function openApplication(id: ApplicationId) {
    onOpen(id)
    setMenuOpen(false)
  }

  return (
    <footer
      className="taskbar"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      {menuOpen && (
        <nav
          id="start-menu"
          className="start-menu"
          aria-label="StudyFlow applications"
        >
          <div className="start-menu-banner">
            StudyFlow OS
          </div>

          <div className="start-menu-content">
            <p className="start-menu-label">
              APPLICATIONS
            </p>

            {applications.map((application) => (
              <button
                key={application.id}
                type="button"
                className="start-menu-item"
                onClick={() =>
                  openApplication(application.id)
                }
              >
                <ApplicationIcon
                  id={application.id}
                  size={24}
                />

                <span>{application.name}</span>
              </button>
            ))}

            <div className="start-menu-footer">
              StudyFlow Systems © 2026
            </div>
          </div>
        </nav>
      )}

      <button
        type="button"
        className={`start-button ${
          menuOpen ? 'start-button--active' : ''
        }`}
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? 'start-menu' : undefined}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <Monitor size={20} aria-hidden="true" />
        Start
      </button>

      <div className="taskbar-divider" />

      <div className="taskbar-applications">
        {active && (
          <button
            type="button"
            className="taskbar-application"
            onClick={() => onOpen(active.id)}
          >
            <ApplicationIcon id={active.id} size={18} />
            <span>{active.name}</span>
          </button>
        )}
      </div>

      <div className="system-tray">
        <Volume2 size={17} aria-hidden="true" />

        <div className="system-clock">
          <span>{time}</span>
          <span>{date}</span>
        </div>
      </div>
    </footer>
  )
}