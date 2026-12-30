import type { Metadata } from 'next'
import Link from 'next/link'
import { connection } from 'next/server'
import { ArrowRight, CalendarPlus } from 'lucide-react'
import { CalendarList } from '@/components/calendar-list'
import { PrintButton } from '@/components/print-button'
import { ShareBar } from '@/components/share-bar'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { type CalendarEvent, getCalendarEvents, getEventEnd, getUpcomingEvents } from '@/lib/calendar'
import { createPageMetadata, SITE_URL } from '@/lib/site'
import '@/components/calendar-policies.css'

export const metadata: Metadata = createPageMetadata({
  path: '/calendar',
  title: 'School Calendar 2027 – Term Dates & Events',
  description: 'Laiser Hill Academy, Ongata Rongai: 2027 term dates, opening days, exams and school events. Check key dates and add them to your calendar.',
})

const schoolAddress = {
  '@type': 'PostalAddress',
  streetAddress: 'Nairobi–Magadi Highway',
  addressLocality: 'Ongata Rongai',
  addressRegion: 'Kajiado County',
  addressCountry: 'KE',
}

function buildEventJsonLd(event: CalendarEvent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    startDate: event.start,
    ...(event.allDay ? {} : { endDate: event.end ?? getEventEnd(event).toISOString() }),
    description: event.note ?? `${event.title} at Laiser Hill Academy`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'Laiser Hill Academy',
      address: schoolAddress,
    },
    organizer: {
      '@type': 'School',
      name: 'Laiser Hill Academy',
      url: SITE_URL,
    },
    url: `${SITE_URL}/calendar`,
  }
}

export default async function CalendarPage() {
  await connection()
  const now = new Date()
  const events = getCalendarEvents()
  const futureEvents = getUpcomingEvents(now)
  const eventsJsonLd = futureEvents.map(buildEventJsonLd)
  const jsonLd = JSON.stringify(eventsJsonLd).replace(/</g, '\\u003c')

  return (
    <main className="content-page calendar-page">
      {eventsJsonLd.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      )}
      <SiteHeader />
      <div className="content-backbar">
        <div className="wide">
          <Link href="/" className="back-link">Back to home <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
      <section className="content-hero">
        <div className="wide">
          <span className="kicker purple">Key dates</span>
          <h1>School Calendar 2027</h1>
          <div className="content-hero-rule" />
        </div>
      </section>
      <section className="info-section">
        <div className="wide">
          <p className="info-lead">
            Term dates, exams, meetings and school events for 2027. All times are East Africa Time (EAT). Add events to
            your phone or computer calendar to get reminders.
          </p>
          <div className="calendar-actions">
            <a className="info-button info-button--primary" href="/calendar.ics" download>
              <CalendarPlus size={16} aria-hidden="true" />
              Add all to my calendar
            </a>
            <PrintButton label="Print calendar" />
          </div>
          <CalendarList events={events} now={now.toISOString()} />
          <ShareBar title="School Calendar 2027 | Laiser Hill Academy" url={`${SITE_URL}/calendar`} />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
