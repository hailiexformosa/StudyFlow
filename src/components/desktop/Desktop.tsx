import { useState } from 'react'
import { Monitor } from 'lucide-react'
import type { ApplicationId } from '../../types/application'
import { applications } from './applications'
import { DesktopIcon } from './DesktopIcon'
import { Taskbar } from './Taskbar'
import { ApplicationWindow } from '../windows/ApplicationWindow'
import { AssignmentManager } from '../../features/assignments/AssignmentManager'
import { SubjectExplorer } from '../../features/subjects/SubjectExplorer'
import { AcademicCalendar } from '../../features/calendar/AcademicCalendar'
import { SemesterProgress } from '../../features/progress/SemesterProgress'
import { RecycleBin } from '../../features/recycle-bin/RecycleBin'
import { useAssignments } from '../../hooks/useAssignments'
import {
  getSubjects,
  getCompletionPercentage,
} from '../../utils/assignmentUtils'
import './Desktop.css'

export function Desktop() {
  const [activeApplication, setActiveApplication] =
    useState<ApplicationId | null>('assignments')

  const [minimised, setMinimised] = useState(false)

  const assignmentStore = useAssignments()

  const active = applications.find(
    (application) => application.id === activeApplication,
  )

  function openApplication(id: ApplicationId) {
    setActiveApplication(id)
    setMinimised(false)
  }

  function closeApplication() {
    setActiveApplication(null)
    setMinimised(false)
  }

  function minimiseApplication() {
    setMinimised(true)
  }

  function getWindowStatus() {
    switch (activeApplication) {
      case 'assignments':
        return `${assignmentStore.activeAssignments.length} assignment files`

      case 'subjects':
        return `${getSubjects(assignmentStore.activeAssignments).length} subject folders`

      case 'calendar':
        return 'Academic calendar synchronised'

      case 'progress':
        return `${getCompletionPercentage(
          assignmentStore.activeAssignments,
        )}% academic completion`

      case 'recycle-bin':
        return `${assignmentStore.deletedAssignments.length} deleted files`

      default:
        return 'Ready'
    }
  }

  function renderApplication() {
    switch (activeApplication) {
      case 'assignments':
        return (
          <AssignmentManager
            assignments={assignmentStore.activeAssignments}
            onAdd={assignmentStore.addAssignment}
            onUpdate={assignmentStore.updateAssignment}
            onToggleCompletion={assignmentStore.toggleCompletion}
            onDelete={assignmentStore.deleteAssignment}
          />
        )

      case 'subjects':
        return (
          <SubjectExplorer
            assignments={assignmentStore.activeAssignments}
          />
        )

      case 'calendar':
        return (
          <AcademicCalendar
            assignments={assignmentStore.activeAssignments}
          />
        )

      case 'progress':
        return (
          <SemesterProgress
            assignments={assignmentStore.activeAssignments}
          />
        )

      case 'recycle-bin':
        return (
          <RecycleBin
            assignments={assignmentStore.deletedAssignments}
            onRestore={assignmentStore.restoreAssignment}
            onPermanentDelete={
              assignmentStore.permanentlyDeleteAssignment
            }
            onEmpty={assignmentStore.emptyRecycleBin}
          />
        )

      default:
        return null
    }
  }

  return (
    <div className="desktop-shell">
      <main className="desktop-workspace">
        <div className="desktop-brand">
          <Monitor size={32} aria-hidden="true" />

          <h1>StudyFlow OS</h1>

          <p>Your academic life, rebooted.</p>

          <span>
            PERSONAL ACADEMIC SYSTEM / v1.0
          </span>
        </div>

        <nav
          className="desktop-shortcuts"
          aria-label="Desktop applications"
        >
          {applications.map((application) => (
            <DesktopIcon
              key={application.id}
              application={application}
              onOpen={openApplication}
            />
          ))}
        </nav>

        {active && !minimised && (
          <ApplicationWindow
            application={active}
            onClose={closeApplication}
            onMinimise={minimiseApplication}
            status={getWindowStatus()}
          >
            {renderApplication()}
          </ApplicationWindow>
        )}

        <div className="desktop-watermark">
          STUDYFLOW SYSTEMS
          <br />
          EST. 2026
        </div>
      </main>

      <Taskbar
        activeApplication={activeApplication}
        onOpen={openApplication}
      />
    </div>
  )
}