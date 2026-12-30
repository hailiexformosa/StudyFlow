export interface CalendarDay {
  date: string
  day: number
  isCurrentMonth: boolean
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear()

  const month = String(
    date.getMonth() + 1,
  ).padStart(2, '0')

  const day = String(
    date.getDate(),
  ).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function getCalendarDays(
  year: number,
  month: number,
): CalendarDay[] {
  const firstDay = new Date(year, month, 1)

  const startingOffset =
    (firstDay.getDay() + 6) % 7

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(
      year,
      month,
      index - startingOffset + 1,
    )

    return {
      date: toDateKey(date),
      day: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
    }
  })
}

export function formatCalendarMonth(
  year: number,
  month: number,
): string {
  return new Date(year, month, 1).toLocaleDateString(
    'en-GB',
    {
      month: 'long',
      year: 'numeric',
    },
  )
}

export function formatSelectedDate(
  date: string,
): string {
  return new Date(
    `${date}T00:00:00`,
  ).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}