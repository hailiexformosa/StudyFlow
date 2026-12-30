import { useState } from 'react'
import {
  FolderClosed,
  FolderOpen,
  FileText,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react'
import type { Assignment } from '../../types/assignment'
import {
  getSubjects,
  getCompletionPercentage,
  formatDeadline,
  isOverdue,
} from '../../utils/assignmentUtils'
import './SubjectExplorer.css'

interface SubjectExplorerProps {
  assignments: Assignment[]
}

export function SubjectExplorer({
  assignments,
}: SubjectExplorerProps) {
  const [selectedSubject, setSelectedSubject] =
    useState<string | null>(null)

  const subjects = getSubjects(assignments)

  const subjectAssignments = assignments
    .filter(
      (assignment) => assignment.subject === selectedSubject,
    )
    .sort((a, b) => a.deadline.localeCompare(b.deadline))

  return (
    <div className="subject-explorer">
      <div className="subject-toolbar">
        <button
          type="button"
          className="retro-button"
          disabled={!selectedSubject}
          onClick={() => setSelectedSubject(null)}
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back
        </button>

        <span>Subject Explorer</span>
      </div>

      <div className="assignment-address-bar">
        <FolderOpen size={18} aria-hidden="true" />

        <span>
          {'StudyFlow:\\My Subjects'}
          {selectedSubject ? `\\${selectedSubject}` : ''}
        </span>
      </div>

      {!selectedSubject ? (
        <>
          <div className="subject-heading">
            <h3>My subject folders</h3>

            <p>
              Your academic files, organised by subject.
            </p>
          </div>

          <div className="subject-folder-grid">
            {subjects.map((subject) => {
              const files = assignments.filter(
                (assignment) =>
                  assignment.subject === subject,
              )

              const completed = files.filter(
                (assignment) =>
                  assignment.status === 'completed',
              ).length

              return (
                <button
                  key={subject}
                  type="button"
                  className="subject-folder"
                  onClick={() => setSelectedSubject(subject)}
                >
                  <FolderClosed
                    size={68}
                    fill="#f3d9a0"
                    stroke="#806a43"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />

                  <strong>{subject}</strong>

                  <span>
                    {files.length} {files.length === 1 ? 'file' : 'files'}
                  </span>

                  <small>
                    {completed}/{files.length} completed
                  </small>
                </button>
              )
            })}
          </div>

          {subjects.length === 0 && (
            <div className="assignment-empty">
              <FolderOpen size={48} aria-hidden="true" />

              <h3>No subject folders.</h3>

              <p>
                Create an assignment to generate your first folder.
              </p>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="subject-heading">
            <h3>{selectedSubject}</h3>

            <p>
              {subjectAssignments.length} assignment files
            </p>
          </div>

          <div className="subject-progress">
            <div className="subject-progress-heading">
              <span>Folder completion</span>

              <strong>
                {getCompletionPercentage(subjectAssignments)}%
              </strong>
            </div>

            <progress
              value={getCompletionPercentage(subjectAssignments)}
              max={100}
              aria-label={`${selectedSubject} completion`}
            />
          </div>

          <div className="subject-file-list">
            {subjectAssignments.map((assignment) => (
              <article
                key={assignment.id}
                className="subject-file"
              >
                <div className="subject-file-icon">
                  {assignment.status === 'completed' ? (
                    <CheckCircle2
                      size={30}
                      className="subject-completed-icon"
                      aria-hidden="true"
                    />
                  ) : (
                    <FileText size={30} aria-hidden="true" />
                  )}
                </div>

                <div className="subject-file-information">
                  <h4>{assignment.title}</h4>

                  <p>
                    {assignment.description ||
                      'No description provided.'}
                  </p>

                  <small>
                    Due: {formatDeadline(assignment.deadline)}
                  </small>
                </div>

                <div className="subject-file-status">
                  <span
                    className={`priority-label priority-label--${assignment.priority}`}
                  >
                    {assignment.priority}
                  </span>

                  <span
                    className={`assignment-state ${
                      isOverdue(assignment)
                        ? 'assignment-state--overdue'
                        : assignment.status === 'completed'
                          ? 'assignment-state--completed'
                          : ''
                    }`}
                  >
                    {isOverdue(assignment)
                      ? 'Overdue'
                      : assignment.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <div className="assignment-manager-status">
        <span>
          {selectedSubject
            ? `${subjectAssignments.length} files`
            : `${subjects.length} folders`}
        </span>

        <span>Ready</span>
      </div>
    </div>
  )
}