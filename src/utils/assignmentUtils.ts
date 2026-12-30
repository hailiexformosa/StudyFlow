import type { Assignment } from '../types/assignment'

export function getTodayDate(): string {
  const today = new Date()

  const year = today.getFullYear()

  const month = String(
    today.getMonth() + 1,
  ).padStart(2, '0')

  const day = String(
    today.getDate(),
  ).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function formatDeadline(deadline: string): string {
  return new Date(
    `${deadline}T00:00:00`,
  ).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function isOverdue(
  assignment: Assignment,
): boolean {
  return (
    assignment.status === 'pending' &&
    assignment.deletedAt === null &&
    assignment.deadline < getTodayDate()
  )
}

export function getCompletionPercentage(
  assignments: Assignment[],
): number {
  const active = assignments.filter(
    (assignment) => assignment.deletedAt === null,
  )

  if (active.length === 0) {
    return 0
  }

  const completed = active.filter(
    (assignment) => assignment.status === 'completed',
  ).length

  return Math.round(
    (completed / active.length) * 100,
  )
}

export function getSubjects(
  assignments: Assignment[],
): string[] {
  return [
    ...new Set(
      assignments
        .filter(
          (assignment) => assignment.deletedAt === null,
        )
        .map((assignment) => assignment.subject),
    ),
  ].sort()
}