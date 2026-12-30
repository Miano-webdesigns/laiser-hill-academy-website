import Link from 'next/link'
import { ArrowRight, CalendarPlus, Clock } from 'lucide-react'
import { CalendarDateBadge } from '@/components/calendar-date-badge'
import { formatEventTimeLabel, getEventDateParts, getUpcomingEvents } from '@/lib/calendar'
import './key-dates-section.css'

export function KeyDatesSection({ now = new Date() }: { now?: Date }) {
  const events = getUpcomingEvents(now, 4)
  if (events.length === 0) return null

  return (
    <section className="key-dates" id="key-dates" aria-labelledby="key-dates-heading">
      <div className="wide">
        <div className="key-dates-header">
          <div>
            <span className="key-dates-kicker">School calendar</span>
            <h2 id="key-dates-heading">Key Dates</h2>
          </div>
          <p className="key-dates-term">Term 1 2027</p>
        </div>
        <ul className="key-dates-grid">
          {events.map((event) => {
            const { weekday } = getEventDateParts(new Date(event.start))
            return (
              <li className="key-dates-card" key={event.id}>
                <CalendarDateBadge start={event.start} className="key-dates-date" />
                <div className="key-dates-body">
                  <p className="key-dates-weekday">{weekday}</p>
                  <h3 className="key-dates-title">{event.title}</h3>
                  <p className="key-dates-meta">
                    <span className="key-dates-time">
                      <Clock size={15} aria-hidden="true" />
                      {formatEventTimeLabel(event)}
                    </span>
                    <span className="key-dates-badge">{event.audience}</span>
                  </p>
                  <div className="key-dates-actions">
                    <a
                      className="key-dates-add"
                      href={`/calendar/${event.id}/ics`}
                      download
                      aria-label={`Add ${event.title} to calendar`}
                    >
                      <CalendarPlus size={15} aria-hidden="true" />
                      Add to calendar
                    </a>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <div className="key-dates-footer">
          <p className="key-dates-note">The full calendar of events for 2027 will be published soon.</p>
          <Link className="key-dates-all" href="/calendar">
            View school calendar
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
