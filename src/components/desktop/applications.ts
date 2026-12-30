import type { Application } from '../../types/application'

export const applications: Application[] = [
  {
    id: 'assignments',
    name: 'My Assignments',
    windowTitle: 'Assignment Manager',
    description: 'Manage your assignments and academic deadlines.',
  },
  {
    id: 'calendar',
    name: 'Calendar',
    windowTitle: 'Academic Calendar',
    description: 'Keep track of your upcoming deadlines.',
  },
  {
    id: 'subjects',
    name: 'My Subjects',
    windowTitle: 'Subject Explorer',
    description: 'Organise your assignments into subject folders.',
  },
  {
    id: 'progress',
    name: 'Progress.exe',
    windowTitle: 'Semester Progress',
    description: 'Monitor your academic achievements.',
  },
  {
    id: 'recycle-bin',
    name: 'Recycle Bin',
    windowTitle: 'Recycle Bin',
    description: 'Manage your deleted assignments.',
  },
]