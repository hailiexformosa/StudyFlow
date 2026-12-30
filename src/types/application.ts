export type ApplicationId =
  | 'assignments'
  | 'calendar'
  | 'subjects'
  | 'progress'
  | 'recycle-bin'

export interface Application {
  id: ApplicationId
  name: string
  windowTitle: string
  description: string
}