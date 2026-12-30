import { getCalendarEvents } from '@/lib/calendar'
import { buildIcsCalendar } from '@/lib/ics'

export const dynamic = 'force-dynamic'

export function GET() {
  const body = buildIcsCalendar(getCalendarEvents(), new Date(), 'Laiser Hill Academy School Calendar')
  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="laiser-hill-academy-calendar.ics"',
      'Cache-Control': 'no-store',
    },
  })
}
