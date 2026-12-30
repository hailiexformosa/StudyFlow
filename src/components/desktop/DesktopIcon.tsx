import type {
  Application,
  ApplicationId,
} from '../../types/application'
import { ApplicationIcon } from './ApplicationIcon'

interface DesktopIconProps {
  application: Application
  onOpen: (id: ApplicationId) => void
}

export function DesktopIcon({
  application,
  onOpen,
}: DesktopIconProps) {
  return (
    <button
      type="button"
      className="desktop-icon"
      onClick={() => onOpen(application.id)}
      aria-label={`Open ${application.name}`}
    >
      <div className="desktop-icon-image">
        <ApplicationIcon id={application.id} size={44} />
      </div>

      <span>{application.name}</span>
    </button>
  )
}