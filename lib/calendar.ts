import calendarData from '@/data/school-calendar.json'

export type CalendarEvent = {
  id: string
  title: string
  audience: string
  start: string
  end?: string
  allDay?: boolean
  location?: string
  note?: string
  category: string
}

export const SCHOOL_TIME_ZONE = 'Africa/Nairobi'

const ONE_HOUR_MS = 60 * 60 * 1000
const ONE_DAY_MS = 24 * 60 * 60 * 1000

function normalizeEvent(entry: Partial<CalendarEvent>): CalendarEvent | null {
  if (!entry.id || !entry.title || !entry.start) return null
  if (Number.isNaN(Date.parse(entry.start))) return null
  if (entry.end && Number.isNaN(Date.parse(entry.end))) return null

  return {
    id: String(entry.id).trim(),
    title: String(entry.title).trim(),
    audience: String(entry.audience ?? 'All').trim(),
    start: String(entry.start),
    ...(entry.end ? { end: String(entry.end) } : {}),
    ...(entry.allDay ? { allDay: true } : {}),
    ...(entry.location ? { location: String(entry.location).trim() } : {}),
    ...(entry.note ? { note: String(entry.note).trim() } : {}),
    category: String(entry.category ?? 'Events').trim(),
  }
}

export function getCalendarEvents(): CalendarEvent[] {
  return (calendarData as Array<Partial<CalendarEvent>>)
    .map(normalizeEvent)
    .filter((event): event is CalendarEvent => event !== null)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
}

export function getEventById(id: string): CalendarEvent | undefined {
  return getCalendarEvents().find((event) => event.id === id)
}

export function getEventStart(event: CalendarEvent): Date {
  return new Date(event.start)
}

export function getEventEnd(event: CalendarEvent): Date {
  if (event.end) return new Date(event.end)
  const duration = event.allDay ? ONE_DAY_MS : ONE_HOUR_MS
  return new Date(getEventStart(event).getTime() + duration)
}

export function isEventPast(event: CalendarEvent, now: Date): boolean {
  return getEventEnd(event).getTime() < now.getTime()
}

export function getUpcomingEvents(now: Date, limit?: number): CalendarEvent[] {
  const upcoming = getCalendarEvents().filter((event) => !isEventPast(event, now))
  return typeof limit === 'number' ? upcoming.slice(0, limit) : upcoming
}

export function getPastEvents(now: Date): CalendarEvent[] {
  return getCalendarEvents()
    .filter((event) => isEventPast(event, now))
    .reverse()
}

function getNairobiParts(date: Date, options: Intl.DateTimeFormatOptions): Record<string, string> {
  const parts = new Intl.DateTimeFormat('en-GB', { ...options, timeZone: SCHOOL_TIME_ZONE }).formatToParts(date)
  return Object.fromEntries(parts.map((part) => [part.type, part.value]))
}

export function getEventDateParts(date: Date): { day: string; month: string; weekday: string; year: string } {
  const parts = getNairobiParts(date, { day: 'numeric', month: 'short', weekday: 'short', year: 'numeric' })
  return { day: parts.day, month: parts.month, weekday: parts.weekday, year: parts.year }
}

export function formatEventFullDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: SCHOOL_TIME_ZONE,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function formatEventMonth(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: SCHOOL_TIME_ZONE, month: 'long', year: 'numeric' }).format(date)
}

export function getEventMonthKey(date: Date): string {
  const parts = getNairobiParts(date, { year: 'numeric', month: '2-digit' })
  return `${parts.year}-${parts.month}`
}

function isSameNairobiDay(a: Date, b: Date): boolean {
  const aParts = getNairobiParts(a, { year: 'numeric', month: '2-digit', day: '2-digit' })
  const bParts = getNairobiParts(b, { year: 'numeric', month: '2-digit', day: '2-digit' })
  return aParts.year === bParts.year && aParts.month === bParts.month && aParts.day === bParts.day
}

export function formatEventClockTime(date: Date): string {
  const parts = getNairobiParts(date, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  const hours24 = Number(parts.hour)
  const suffix = hours24 >= 12 ? 'pm' : 'am'
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12
  return `${hours12}:${parts.minute} ${suffix}`
}

export function formatEventTimeLabel(event: CalendarEvent): string {
  if (event.allDay) return 'All day'
  const start = getEventStart(event)
  const startLabel = formatEventClockTime(start)
  if (!event.end) return `by ${startLabel}`
  const end = new Date(event.end)
  const endLabel = formatEventClockTime(end)
  if (isSameNairobiDay(start, end)) return `${startLabel} – ${endLabel}`
  const endDate = getEventDateParts(end)
  return `${startLabel} – ${endDate.weekday} ${endDate.day} ${endDate.month}, ${endLabel}`
}
