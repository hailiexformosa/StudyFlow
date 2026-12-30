import { useState } from 'react'
import {
  FilePlus,
  FileText,
  Pencil,
  CheckSquare,
  Trash2,
  Search,
  FolderOpen,
  RotateCcw,
} from 'lucide-react'
import type {
  Assignment,
  AssignmentInput,
} from '../../types/assignment'
import {
  formatDeadline,
  isOverdue,
} from '../../utils/assignmentUtils'
import { AssignmentForm } from './AssignmentForm'
import './AssignmentManager.css'

interface AssignmentManagerProps {
  assignments: Assignment[]
  onAdd: (input: AssignmentInput) => void
  onUpdate: (id: string, input: AssignmentInput) => void
  onToggleCompletion: (id: string) => void
  onDelete: (id: string) => void
}

type StatusFilter = 'all' | 'pending' | 'completed' | 'overdue'

export function AssignmentManager({
  assignments,
  onAdd,
  onUpdate,
  onToggleCompletion,
  onDelete,
}: AssignmentManagerProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [formMode, setFormMode] = useState<'new' | 'edit' | null>(
    null,
  )
  const [announcement, setAnnouncement] = useState('Ready')

  const visibleAssignments = assignments
    .filter((assignment) => {
      const query = search.trim().toLowerCase()

      const matchesSearch =
        assignment.title.toLowerCase().includes(query) ||
        assignment.subject.toLowerCase().includes(query)

      const matchesFilter =
        filter === 'all' ||
        (filter === 'overdue'
          ? isOverdue(assignment)
          : assignment.status === filter)

      return matchesSearch && matchesFilter
    })
    .sort((a, b) => a.deadline.localeCompare(b.deadline))

  const selected = visibleAssignments.find(
    (assignment) => assignment.id === selectedId,
  )

  function handleSave(input: AssignmentInput) {
    if (formMode === 'edit' && selected) {
      onUpdate(selected.id, input)
      setAnnouncement('Assignment updated.')
    } else {
      onAdd(input)
      setAnnouncement('New assignment created.')
    }

    setFormMode(null)
  }

  function handleDelete() {
    if (!selected) return

    const confirmed = window.confirm(
      `Move "${selected.title}" to the Recycle Bin?`,
    )

    if (!confirmed) return

    onDelete(selected.id)
    setSelectedId(null)
    setAnnouncement('Assignment moved to the Recycle Bin.')
  }

  function handleCompletion() {
    if (!selected) return

    onToggleCompletion(selected.id)

    setAnnouncement(
      selected.status === 'completed'
        ? 'Assignment marked as pending.'
        : 'Assignment completed!',
    )
  }

  return (
    <div className="assignment-manager">
      <div className="assignment-toolbar">
        <button
          type="button"
          className="retro-button"
          onClick={() => setFormMode('new')}
        >
          <FilePlus size={22} aria-hidden="true" />
          New
        </button>

        <button
          type="button"
          className="retro-button"
          disabled={!selected}
          onClick={() => setFormMode('edit')}
        >
          <Pencil size={22} aria-hidden="true" />
          Edit
        </button>

        <button
          type="button"
          className="retro-button"
          disabled={!selected}
          onClick={handleCompletion}
        >
          {selected?.status === 'completed' ? (
            <RotateCcw size={22} aria-hidden="true" />
          ) : (
            <CheckSquare size={22} aria-hidden="true" />
          )}

          {selected?.status === 'completed'
            ? 'Reopen'
            : 'Complete'}
        </button>

        <button
          type="button"
          className="retro-button"
          disabled={!selected}
          onClick={handleDelete}
        >
          <Trash2 size={22} aria-hidden="true" />
          Delete
        </button>
      </div>

      <div className="assignment-address-bar">
        <FolderOpen size={18} aria-hidden="true" />
        <span>StudyFlow:\My Documents\Assignments</span>
      </div>

      <div className="assignment-filters">
        <label className="assignment-search">
          <Search size={18} aria-hidden="true" />

          <input
            type="search"
            aria-label="Search assignments"
            placeholder="Search files..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setSelectedId(null)
              setFormMode(null)
            }}
          />
        </label>

        <select
          aria-label="Filter assignments"
          value={filter}
          onChange={(event) => {
            setFilter(event.target.value as StatusFilter)
            setSelectedId(null)
            setFormMode(null)
          }}
        >
          <option value="all">All assignments</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      <div className="assignment-table-wrapper">
        <table className="assignment-table">
          <thead>
            <tr>
              <th scope="col">File name</th>
              <th scope="col">Deadline</th>
              <th scope="col">Priority</th>
              <th scope="col">Status</th>
            </tr>
          </thead>

          <tbody>
            {visibleAssignments.map((assignment) => (
              <tr
                key={assignment.id}
                className={
                  selectedId === assignment.id
                    ? 'assignment-row--selected'
                    : ''
                }
              >
                <td>
                  <button
                    type="button"
                    className="assignment-file"
                    aria-pressed={selectedId === assignment.id}
                    onClick={() => {
                      setSelectedId(assignment.id)
                      setFormMode(null)
                    }}
                  >
                    <FileText size={23} aria-hidden="true" />

                    <span>
                      <strong>{assignment.title}</strong>
                      <small>{assignment.subject}</small>
                    </span>
                  </button>
                </td>

                <td>{formatDeadline(assignment.deadline)}</td>

                <td>
                  <span
                    className={`priority-label priority-label--${assignment.priority}`}
                  >
                    {assignment.priority}
                  </span>
                </td>

                <td>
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {visibleAssignments.length === 0 && (
          <div className="assignment-empty">
            <FolderOpen size={48} aria-hidden="true" />
            <h3>No files found.</h3>
            <p>Create an assignment or change your filters.</p>
          </div>
        )}
      </div>

      {selected && !formMode && (
        <div className="assignment-details">
          <FileText size={32} aria-hidden="true" />

          <div>
            <h3>{selected.title}</h3>
            <p>{selected.description || 'No description provided.'}</p>
          </div>
        </div>
      )}

      {formMode && (
        <AssignmentForm
          key={formMode === 'edit' ? selected?.id : 'new'}
          assignment={formMode === 'edit' ? selected : undefined}
          onSave={handleSave}
          onCancel={() => setFormMode(null)}
        />
      )}

      <div className="assignment-manager-status">
        <span>
          {visibleAssignments.length} files | {selected ? 1 : 0} selected
        </span>

        <span role="status">{announcement}</span>
      </div>
    </div>
  )
}