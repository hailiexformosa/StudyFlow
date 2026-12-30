import { useState } from 'react'
import type { FormEvent } from 'react'
import { X, Save } from 'lucide-react'
import type {
  Assignment,
  AssignmentInput,
  Priority,
} from '../../types/assignment'
import { getTodayDate } from '../../utils/assignmentUtils'

interface AssignmentFormProps {
  assignment?: Assignment
  onSave: (input: AssignmentInput) => void
  onCancel: () => void
}

export function AssignmentForm({
  assignment,
  onSave,
  onCancel,
}: AssignmentFormProps) {
  const [title, setTitle] = useState(assignment?.title ?? '')
  const [subject, setSubject] = useState(assignment?.subject ?? '')
  const [description, setDescription] = useState(
    assignment?.description ?? '',
  )
  const [deadline, setDeadline] = useState(
    assignment?.deadline ?? getTodayDate(),
  )
  const [priority, setPriority] = useState<Priority>(
    assignment?.priority ?? 'medium',
  )
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!title.trim() || !subject.trim() || !deadline) {
      setError('Please complete all required fields.')
      return
    }

    onSave({
      title: title.trim(),
      subject: subject.trim(),
      description: description.trim(),
      deadline,
      priority,
    })
  }

  return (
    <div className="assignment-form-window">
      <header className="assignment-form-titlebar">
        <h3>
          {assignment ? 'Edit Assignment' : 'New Assignment'}
        </h3>

        <button
          type="button"
          className="window-close-button"
          aria-label="Close assignment form"
          onClick={onCancel}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </header>

      <form
        className="assignment-form"
        onSubmit={handleSubmit}
      >
        <label>
          File name *
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Professional Portfolio"
            maxLength={100}
            required
          />
        </label>

        <label>
          Subject *
          <input
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            placeholder="e.g. Front-End Development"
            maxLength={80}
            required
          />
        </label>

        <div className="assignment-form-row">
          <label>
            Deadline *
            <input
              type="date"
              value={deadline}
              onChange={(event) => setDeadline(event.target.value)}
              required
            />
          </label>

          <label>
            Priority
            <select
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as Priority)
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>

        <label>
          Description
          <textarea
            rows={4}
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            placeholder="Assignment requirements and notes..."
            maxLength={1000}
          />
        </label>

        {error && (
          <p className="assignment-form-error" role="alert">
            {error}
          </p>
        )}

        <div className="assignment-form-actions">
          <button
            type="submit"
            className="retro-button retro-button--primary"
          >
            <Save size={16} aria-hidden="true" />
            Save file
          </button>

          <button
            type="button"
            className="retro-button"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}