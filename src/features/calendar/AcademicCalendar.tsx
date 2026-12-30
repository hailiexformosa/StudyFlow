import { useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  FileText,
  CheckCircle2,
} from 'lucide-react'
import type { Assignment } from '../../types/assignment'
import {
  getCalendarDays,
  formatCalendarMonth,
  formatSelectedDate,
  toDateKey,
} from '../../utils/calendarUtils'
import {
  getTodayDate,
  isOverdue,
} from '../../utils/assignmentUtils'
import './AcademicCalendar.css'

interface AcademicCalendarProps {
  assignments: Assignment[]
}

const weekdays = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
]

export function AcademicCalendar({
  assignments,
}: AcademicCalendarProps) {
  const [viewDate, setViewDate] = useState(
    () => new Date(),
  )

  const [selectedDate, setSelectedDate] =
    useState(getTodayDate)

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const today = getTodayDate()

  const days = getCalendarDays(year, month)

  const monthKey = `${year}-${String(
    month + 1,
  ).padStart(2, '0')}`

  const monthlyAssignments = assignments.filter(
    (assignment) =>
      assignment.deadline.startsWith(monthKey),
  )

  const selectedAssignments = assignments.filter(
    (assignment) =>
      assignment.deadline === selectedDate,
  )

  function changeMonth(direction: number) {
    const nextMonth = new Date(
      year,
      month + direction,
      1,
    )

    setViewDate(nextMonth)
    setSelectedDate(toDateKey(nextMonth))
  }

  function goToToday() {
    setViewDate(new Date())
    setSelectedDate(getTodayDate())
  }

  function selectDay(date: string) {
    const selected = new Date(`${date}T00:00:00`)

    setSelectedDate(date)

    if (
      selected.getMonth() !== month ||
      selected.getFullYear() !== year
    ) {
      setViewDate(selected)
    }
  }

  return (
    <div className="academic-calendar">
      <div className="calendar-toolbar">
        <button
          type="button"
          className="retro-button"
          aria-label="Previous month"
          onClick={() => changeMonth(-1)}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>

        <h3 aria-live="polite">
          {formatCalendarMonth(year, month)}
        </h3>

        <button
          type="button"
          className="retro-button"
          aria-label="Next month"
          onClick={() => changeMonth(1)}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="retro-button"
          onClick={goToToday}
        >
          <CalendarDays size={16} aria-hidden="true" />
          Today
        </button>
      </div>

      <div className="calendar-summary">
        <span>
          {monthlyAssignments.length}{' '}
          {monthlyAssignments.length === 1
            ? 'deadline'
            : 'deadlines'}{' '}
          this month
        </span>

        <span>
          {
            monthlyAssignments.filter(
              (assignment) =>
                assignment.status === 'completed',
            ).length
          }{' '}
          completed
        </span>
      </div>

      <div className="calendar-grid">
        {weekdays.map((weekday) => (
          <div
            key={weekday}
            className="calendar-weekday"
          >
            {weekday}
          </div>
        ))}

        {days.map((day) => {
          const dayAssignments = assignments.filter(
            (assignment) =>
              assignment.deadline === day.date,
          )

          const classes = [
            'calendar-day',
            !day.isCurrentMonth
              ? 'calendar-day--outside'
              : '',
            day.date === today
              ? 'calendar-day--today'
              : '',
            day.date === selectedDate
              ? 'calendar-day--selected'
              : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <button
              key={day.date}
              type="button"
              className={classes}
              aria-pressed={day.date === selectedDate}
              aria-current={
                day.date === today ? 'date' : undefined
              }
              aria-label={`${formatSelectedDate(
                day.date,
              )}, ${dayAssignments.length} assignments`}
              onClick={() => selectDay(day.date)}
            >
              <span className="calendar-day-number">
                {day.day}
              </span>

              <span className="calendar-day-events">
                {dayAssignments
                  .slice(0, 2)
                  .map((assignment) => (
                    <span
                      key={assignment.id}
                      className={`calendar-event calendar-event--${
                        assignment.status === 'completed'
                          ? 'completed'
                          : assignment.priority
                      }`}
                      title={assignment.title}
                    >
                      {assignment.title}
                    </span>
                  ))}

                {dayAssignments.length > 2 && (
                  <span className="calendar-more">
                    +{dayAssignments.length - 2} more
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      <div className="calendar-legend">
        <span>
          <i className="calendar-event--high" />
          High
        </span>

        <span>
          <i className="calendar-event--medium" />
          Medium
        </span>

        <span>
          <i className="calendar-event--low" />
          Low
        </span>

        <span>
          <i className="calendar-event--completed" />
          Completed
        </span>
      </div>

      <section
        className="calendar-day-details"
        aria-labelledby="selected-date-heading"
      >
        <h3 id="selected-date-heading">
          {formatSelectedDate(selectedDate)}
        </h3>

        {selectedAssignments.length === 0 ? (
          <div className="calendar-empty">
            <CalendarDays
              size={32}
              aria-hidden="true"
            />

            <p>No assignments due on this date.</p>

            <small>
              Enjoy the extra breathing room.
            </small>
          </div>
        ) : (
          <div className="calendar-deadline-list">
            {selectedAssignments.map((assignment) => (
              <article
                key={assignment.id}
                className="calendar-deadline"
              >
                <div className="calendar-deadline-icon">
                  {assignment.status === 'completed' ? (
                    <CheckCircle2
                      size={28}
                      className="subject-completed-icon"
                      aria-hidden="true"
                    />
                  ) : (
                    <FileText
                      size={28}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="calendar-deadline-info">
                  <h4>{assignment.title}</h4>

                  <small>{assignment.subject}</small>

                  {assignment.description && (
                    <p>{assignment.description}</p>
                  )}
                </div>

                <div className="calendar-deadline-status">
                  <span
                    className={`priority-label priority-label--${assignment.priority}`}
                  >
                    {assignment.priority}
                  </span>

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
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="assignment-manager-status">
        <span>
          {selectedAssignments.length} deadlines selected
        </span>

        <span>Calendar synchronised</span>
      </div>
    </div>
  )
}