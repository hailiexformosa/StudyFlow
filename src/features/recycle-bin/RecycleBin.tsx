import { useState } from 'react'
import {
  Trash2,
  RotateCcw,
  FileX,
  FileText,
} from 'lucide-react'
import type { Assignment } from '../../types/assignment'
import './RecycleBin.css'

interface RecycleBinProps {
  assignments: Assignment[]
  onRestore: (id: string) => void
  onPermanentDelete: (id: string) => void
  onEmpty: () => void
}

export function RecycleBin({
  assignments,
  onRestore,
  onPermanentDelete,
  onEmpty,
}: RecycleBinProps) {
  const [selectedId, setSelectedId] =
    useState<string | null>(null)

  const [announcement, setAnnouncement] =
    useState('Ready')

  const selected = assignments.find(
    (assignment) => assignment.id === selectedId,
  )

  const sortedAssignments = [...assignments].sort(
    (a, b) =>
      (b.deletedAt ?? '').localeCompare(
        a.deletedAt ?? '',
      ),
  )

  function formatDeletedDate(date: string | null) {
    if (!date) return 'Unknown'

    return new Date(date).toLocaleDateString(
      'en-GB',
      {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      },
    )
  }

  function handleRestore() {
    if (!selected) return

    onRestore(selected.id)
    setSelectedId(null)

    setAnnouncement(
      `"${selected.title}" restored successfully.`,
    )
  }

  function handlePermanentDelete() {
    if (!selected) return

    const confirmed = window.confirm(
      `Permanently delete "${selected.title}"? This action cannot be undone.`,
    )

    if (!confirmed) return

    onPermanentDelete(selected.id)
    setSelectedId(null)

    setAnnouncement(
      'Assignment permanently deleted.',
    )
  }

  function handleEmpty() {
    if (assignments.length === 0) return

    const confirmed = window.confirm(
      `Permanently delete all ${assignments.length} files in the Recycle Bin? This action cannot be undone.`,
    )

    if (!confirmed) return

    onEmpty()
    setSelectedId(null)

    setAnnouncement('Recycle Bin emptied.')
  }

  return (
    <div className="recycle-bin">
      <div className="assignment-toolbar">
        <button
          type="button"
          className="retro-button"
          disabled={!selected}
          onClick={handleRestore}
        >
          <RotateCcw
            size={22}
            aria-hidden="true"
          />

          Restore
        </button>

        <button
          type="button"
          className="retro-button"
          disabled={!selected}
          onClick={handlePermanentDelete}
        >
          <FileX
            size={22}
            aria-hidden="true"
          />

          Delete permanently
        </button>

        <button
          type="button"
          className="retro-button"
          disabled={assignments.length === 0}
          onClick={handleEmpty}
        >
          <Trash2
            size={22}
            aria-hidden="true"
          />

          Empty bin
        </button>
      </div>

      <div className="assignment-address-bar">
        <Trash2
          size={18}
          aria-hidden="true"
        />

        <span>
          {'StudyFlow:\\Recycle Bin'}
        </span>
      </div>

      <div className="recycle-bin-banner">
        <div className="recycle-bin-banner-icon">
          <Trash2
            size={48}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        <div>
          <h3>Deleted files</h3>

          <p>
            Restore your assignments before they
            are permanently removed.
          </p>
        </div>
      </div>

      <div className="recycle-bin-table-wrapper">
        {assignments.length === 0 ? (
          <div className="recycle-bin-empty">
            <Trash2
              size={76}
              strokeWidth={1.2}
              aria-hidden="true"
            />

            <h3>Your Recycle Bin is empty.</h3>

            <p>
              Deleted assignments will appear here.
            </p>

            <span>0 FILES / 0 ITEMS</span>
          </div>
        ) : (
          <table className="assignment-table recycle-bin-table">
            <thead>
              <tr>
                <th scope="col">File name</th>
                <th scope="col">Date deleted</th>
                <th scope="col">Original location</th>
              </tr>
            </thead>

            <tbody>
              {sortedAssignments.map(
                (assignment) => (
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
                        aria-pressed={
                          selectedId === assignment.id
                        }
                        onClick={() =>
                          setSelectedId(assignment.id)
                        }
                      >
                        <FileText
                          size={23}
                          aria-hidden="true"
                        />

                        <span>
                          <strong>
                            {assignment.title}
                          </strong>

                          <small>
                            {assignment.subject}
                          </small>
                        </span>
                      </button>
                    </td>

                    <td>
                      {formatDeletedDate(
                        assignment.deletedAt,
                      )}
                    </td>

                    <td>
                      My Assignments
                    </td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        )}
      </div>

      {selected && (
        <div className="assignment-details">
          <FileText
            size={32}
            aria-hidden="true"
          />

          <div>
            <h3>{selected.title}</h3>

            <p>
              {selected.description ||
                'No description provided.'}
            </p>

            <p className="recycle-bin-selected-note">
              Restore this file to return it to
              your active assignments.
            </p>
          </div>
        </div>
      )}

      <div className="recycle-bin-warning">
        <strong>Important:</strong>

        <p>
          Permanently deleted files cannot be
          recovered through StudyFlow OS.
        </p>
      </div>

      <div className="assignment-manager-status">
        <span>
          {assignments.length} deleted files |{' '}
          {selected ? 1 : 0} selected
        </span>

        <span role="status">
          {announcement}
        </span>
      </div>
    </div>
  )
}