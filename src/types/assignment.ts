export type Priority = 'low' | 'medium' | 'high'

export type AssignmentStatus = 'pending' | 'completed'

export interface Assignment {
  id: string
  title: string
  subject: string
  description: string
  deadline: string
  priority: Priority
  status: AssignmentStatus
  createdAt: string
  completedAt: string | null
  deletedAt: string | null
}

export interface AssignmentInput {
  title: string
  subject: string
  description: string
  deadline: string
  priority: Priority
}