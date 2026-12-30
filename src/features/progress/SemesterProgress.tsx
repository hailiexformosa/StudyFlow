import {
  Activity,
  FileText,
  CheckCircle2,
  Clock,
  AlertTriangle,
  CalendarDays,
} from 'lucide-react'
import type { Assignment } from '../../types/assignment'
import {
  getCompletionPercentage,
  getSubjects,
  getTodayDate,
  formatDeadline,
  isOverdue,
} from '../../utils/assignmentUtils'
import './SemesterProgress.css'

interface SemesterProgressProps {
  assignments: Assignment[]
}

export function SemesterProgress({
  assignments,
}: SemesterProgressProps) {
  const total = assignments.length

  const completed = assignments.filter(
    (assignment) => assignment.status === 'completed',
  ).length

  const pending = assignments.filter(
    (assignment) => assignment.status === 'pending',
  ).length

  const overdue = assignments.filter(isOverdue).length

  const percentage = getCompletionPercentage(assignments)

  const subjects = getSubjects(assignments)

  const upcoming = assignments
    .filter(
      (assignment) =>
        assignment.status === 'pending' &&
        assignment.deadline >= getTodayDate(),
    )
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 3)

  const statistics = [
    {
      label: 'Total files',
      value: total,
      icon: FileText,
      variant: 'total',
    },
    {
      label: 'Completed',
      value: completed,
      icon: CheckCircle2,
      variant: 'completed',
    },
    {
      label: 'Pending',
      value: pending,
      icon: Clock,
      variant: 'pending',
    },
    {
      label: 'Overdue',
      value: overdue,
      icon: AlertTriangle,
      variant: 'overdue',
    },
  ]

  const systemStatus =
    total === 0
      ? 'AWAITING ASSIGNMENTS'
      : percentage === 100
        ? 'ALL ASSIGNMENTS COMPLETE'
        : overdue > 0
          ? 'ATTENTION REQUIRED'
          : 'IN PROGRESS'

  return (
    <div className="semester-progress">
      <div className="progress-monitor">
        <div className="progress-monitor-header">
          <Activity size={18} aria-hidden="true" />

          <span>
            STUDYFLOW SYSTEM MONITOR v1.0
          </span>
        </div>

        <div className="progress-monitor-reading">
          <div>
            <strong>{percentage}%</strong>

            <p>ACADEMIC COMPLETION</p>
          </div>

          <Activity
            size={76}
            strokeWidth={1}
            className="progress-monitor-symbol"
            aria-hidden="true"
          />
        </div>

        <progress
          className="monitor-progress-bar"
          value={percentage}
          max={100}
          aria-label="Overall academic completion"
        />

        <div className="progress-monitor-footer">
          <span>SYSTEM STATUS:</span>

          <strong>{systemStatus}</strong>
        </div>
      </div>

      <div className="progress-statistics">
        {statistics.map((statistic) => {
          const Icon = statistic.icon

          return (
            <article
              key={statistic.label}
              className={`progress-statistic progress-statistic--${statistic.variant}`}
            >
              <Icon size={24} aria-hidden="true" />

              <strong>{statistic.value}</strong>

              <span>{statistic.label}</span>
            </article>
          )
        })}
      </div>

      <section
        className="progress-section"
        aria-labelledby="subject-performance-heading"
      >
        <h3 id="subject-performance-heading">
          Subject performance
        </h3>

        <p className="progress-section-description">
          Individual completion readings for each subject.
        </p>

        {subjects.length === 0 ? (
          <p className="progress-empty">
            No subject data available.
          </p>
        ) : (
          <div className="progress-subject-list">
            {subjects.map((subject) => {
              const files = assignments.filter(
                (assignment) =>
                  assignment.subject === subject,
              )

              const subjectCompleted = files.filter(
                (assignment) =>
                  assignment.status === 'completed',
              ).length

              const subjectPercentage =
                getCompletionPercentage(files)

              return (
                <div
                  key={subject}
                  className="progress-subject"
                >
                  <div className="progress-subject-heading">
                    <strong>{subject}</strong>

                    <span>{subjectPercentage}%</span>
                  </div>

                  <progress
                    value={subjectPercentage}
                    max={100}
                    aria-label={`${subject} completion`}
                  />

                  <small>
                    {subjectCompleted} of {files.length}{' '}
                    assignments completed
                  </small>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <section
        className="progress-section"
        aria-labelledby="upcoming-deadlines-heading"
      >
        <h3 id="upcoming-deadlines-heading">
          Upcoming deadlines
        </h3>

        <p className="progress-section-description">
          Your next scheduled academic tasks.
        </p>

        {upcoming.length === 0 ? (
          <div className="progress-empty">
            <CheckCircle2
              size={32}
              aria-hidden="true"
            />

            <p>No upcoming deadlines.</p>
          </div>
        ) : (
          <div className="progress-deadline-list">
            {upcoming.map((assignment) => (
              <article
                key={assignment.id}
                className="progress-deadline"
              >
                <CalendarDays
                  size={28}
                  aria-hidden="true"
                />

                <div className="progress-deadline-information">
                  <h4>{assignment.title}</h4>

                  <p>{assignment.subject}</p>

                  <small>
                    {formatDeadline(assignment.deadline)}
                  </small>
                </div>

                <span
                  className={`priority-label priority-label--${assignment.priority}`}
                >
                  {assignment.priority}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="assignment-manager-status">
        <span>Analysis complete</span>

        <span>System operational</span>
      </div>
    </div>
  )
}