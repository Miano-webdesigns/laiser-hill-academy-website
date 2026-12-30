import { formatEventFullDate, getEventDateParts } from '@/lib/calendar'

export function CalendarDateBadge({ start, className }: { start: string; className?: string }) {
  const date = new Date(start)
  const parts = getEventDateParts(date)

  return (
    <time className={className} dateTime={start}>
      <span className="calendar-date-day" aria-hidden="true">{parts.day}</span>
      <span className="calendar-date-month" aria-hidden="true">{parts.month}</span>
      <span className="sr-only">{formatEventFullDate(date)}</span>
    </time>
  )
}
