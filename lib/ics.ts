import { SCHOOL_TIME_ZONE, type CalendarEvent, getEventEnd, getEventStart } from '@/lib/calendar'

const encoder = new TextEncoder()
const nairobiDateStampFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: SCHOOL_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
}

function foldIcsLine(line: string): string {
  const chunks: string[] = []
  let current = ''
  let currentBytes = 0
  let limit = 75

  for (const char of line) {
    const charBytes = encoder.encode(char).length
    if (currentBytes + charBytes > limit && current.length > 0) {
      chunks.push(current)
      current = char
      currentBytes = charBytes
      limit = 74
    } else {
      current += char
      currentBytes += charBytes
    }
  }
  chunks.push(current)
  return chunks.join('\r\n ')
}

function toUtcStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
}

function toNairobiDateStamp(date: Date): string {
  const parts = nairobiDateStampFormatter.formatToParts(date)
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? ''
  return `${get('year')}${get('month')}${get('day')}`
}

function addDaysToDateStamp(stamp: string, days: number): string {
  const year = Number(stamp.slice(0, 4))
  const month = Number(stamp.slice(4, 6))
  const day = Number(stamp.slice(6, 8))
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10).replace(/-/g, '')
}

function buildEventLines(event: CalendarEvent, generatedAt: Date): string[] {
  const lines = ['BEGIN:VEVENT', `UID:${event.id}@laiserhillacademy.education`, `DTSTAMP:${toUtcStamp(generatedAt)}`]

  if (event.allDay) {
    const startStamp = toNairobiDateStamp(getEventStart(event))
    const lastDayStamp = event.end ? toNairobiDateStamp(new Date(event.end)) : startStamp
    lines.push(`DTSTART;VALUE=DATE:${startStamp}`, `DTEND;VALUE=DATE:${addDaysToDateStamp(lastDayStamp, 1)}`)
  } else {
    lines.push(`DTSTART:${toUtcStamp(getEventStart(event))}`, `DTEND:${toUtcStamp(getEventEnd(event))}`)
  }

  lines.push(`SUMMARY:${escapeIcsText(event.title)}`)

  const description = [
    event.note,
    event.location ? `Location: ${event.location}` : undefined,
    event.audience ? `Audience: ${event.audience}` : undefined,
  ]
    .filter(Boolean)
    .join('\n')
  if (description) lines.push(`DESCRIPTION:${escapeIcsText(description)}`)
  if (event.location) lines.push(`LOCATION:${escapeIcsText(event.location)}`)
  if (event.category) lines.push(`CATEGORIES:${escapeIcsText(event.category)}`)

  lines.push('END:VEVENT')
  return lines
}

export function buildIcsCalendar(events: CalendarEvent[], generatedAt: Date, calendarName: string): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Laiser Hill Academy//School Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(calendarName)}`,
    `X-WR-TIMEZONE:${SCHOOL_TIME_ZONE}`,
    ...events.flatMap((event) => buildEventLines(event, generatedAt)),
    'END:VCALENDAR',
  ]

  return `${lines.map(foldIcsLine).join('\r\n')}\r\n`
}

export function buildIcsFilename(value: string): string {
  const safe = value.replace(/[^a-zA-Z0-9._-]+/g, '-').replace(/^-+|-+$/g, '')
  return `${safe || 'event'}.ics`
}
