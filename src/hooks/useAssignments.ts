import type {
  Assignment,
  AssignmentInput,
} from '../types/assignment'
import { demoAssignments } from '../features/assignments/demoAssignments'
import { useLocalStorage } from './useLocalStorage'

export function useAssignments() {
  const [assignments, setAssignments] =
    useLocalStorage<Assignment[]>(
      'studyflow-assignments',
      demoAssignments,
    )

  const activeAssignments = assignments.filter(
    (assignment) => assignment.deletedAt === null,
  )

  const deletedAssignments = assignments.filter(
    (assignment) => assignment.deletedAt !== null,
  )

  function addAssignment(input: AssignmentInput) {
    const assignment: Assignment = {
      ...input,
      id: crypto.randomUUID(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      completedAt: null,
      deletedAt: null,
    }

    setAssignments((previous) => [
      ...previous,
      assignment,
    ])
  }

  function updateAssignment(
    id: string,
    input: AssignmentInput,
  ) {
    setAssignments((previous) =>
      previous.map((assignment) =>
        assignment.id === id
          ? { ...assignment, ...input }
          : assignment,
      ),
    )
  }

  function toggleCompletion(id: string) {
    setAssignments((previous) =>
      previous.map((assignment) => {
        if (assignment.id !== id) {
          return assignment
        }

        const completed =
          assignment.status === 'completed'

        return {
          ...assignment,
          status: completed ? 'pending' : 'completed',
          completedAt: completed
            ? null
            : new Date().toISOString(),
        }
      }),
    )
  }

  function deleteAssignment(id: string) {
    setAssignments((previous) =>
      previous.map((assignment) =>
        assignment.id === id
          ? {
              ...assignment,
              deletedAt: new Date().toISOString(),
            }
          : assignment,
      ),
    )
  }

  function restoreAssignment(id: string) {
    setAssignments((previous) =>
      previous.map((assignment) =>
        assignment.id === id
          ? { ...assignment, deletedAt: null }
          : assignment,
      ),
    )
  }

  function permanentlyDeleteAssignment(id: string) {
    setAssignments((previous) =>
      previous.filter(
        (assignment) =>
          assignment.id !== id ||
          assignment.deletedAt === null,
      ),
    )
  }

  function emptyRecycleBin() {
    setAssignments((previous) =>
      previous.filter(
        (assignment) => assignment.deletedAt === null,
      ),
    )
  }

  return {
    activeAssignments,
    deletedAssignments,
    addAssignment,
    updateAssignment,
    toggleCompletion,
    deleteAssignment,
    restoreAssignment,
    permanentlyDeleteAssignment,
    emptyRecycleBin,
  }
}