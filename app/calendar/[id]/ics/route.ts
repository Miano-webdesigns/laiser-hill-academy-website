import { getEventById } from '@/lib/calendar'
import { buildIcsCalendar, buildIcsFilename } from '@/lib/ics'

export const dynamic = 'force-dynamic'

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = getEventById(id)
  if (!event) return new Response('Event not found', { status: 404 })

  const body = buildIcsCalendar([event], new Date(), `Laiser Hill Academy – ${event.title}`)
  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${buildIcsFilename(id)}"`,
      'Cache-Control': 'no-store',
    },
  })
}
