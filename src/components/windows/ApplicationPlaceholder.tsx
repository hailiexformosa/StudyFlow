import type { Application } from '../../types/application'
import { ApplicationIcon } from '../desktop/ApplicationIcon'

interface ApplicationPlaceholderProps {
  application: Application
}

export function ApplicationPlaceholder({
  application,
}: ApplicationPlaceholderProps) {
  return (
    <div className="desktop-window-content">
      <ApplicationIcon id={application.id} size={72} />

      <h3>{application.name}</h3>

      <p>{application.description}</p>

      <div className="application-status">
        Application initialised.
      </div>
    </div>
  )
}