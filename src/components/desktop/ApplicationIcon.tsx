import {
  CalendarDays,
  FolderOpen,
  FolderClosed,
  ChartNoAxesColumnIncreasing,
  Trash2,
} from 'lucide-react'
import type { ApplicationId } from '../../types/application'

interface ApplicationIconProps {
  id: ApplicationId
  size?: number
}

export function ApplicationIcon({
  id,
  size = 36,
}: ApplicationIconProps) {
  switch (id) {
    case 'assignments':
      return (
        <FolderOpen
          size={size}
          fill="#f3d9a0"
          stroke="#806a43"
          aria-hidden="true"
        />
      )

    case 'calendar':
      return (
        <CalendarDays
          size={size}
          fill="#f4f1ed"
          stroke="#b54b69"
          aria-hidden="true"
        />
      )

    case 'subjects':
      return (
        <FolderClosed
          size={size}
          fill="#e6a8c0"
          stroke="#665184"
          aria-hidden="true"
        />
      )

    case 'progress':
      return (
        <ChartNoAxesColumnIncreasing
          size={size}
          stroke="#665184"
          aria-hidden="true"
        />
      )

    case 'recycle-bin':
      return (
        <Trash2
          size={size}
          fill="#ded9e7"
          stroke="#665184"
          aria-hidden="true"
        />
      )
  }
}