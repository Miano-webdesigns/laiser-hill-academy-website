'use client'

import { useMemo, useState } from 'react'
import { CalendarPlus, Clock } from 'lucide-react'
import { CalendarDateBadge } from '@/components/calendar-date-badge'
import {
  type CalendarEvent,
  formatEventMonth,
  formatEventTimeLabel,
  getEventDateParts,
  getEventMonthKey,
  isEventPast,
} from '@/lib/calendar'

type MonthGroup = { key: string; label: string; events: CalendarEvent[] }

function groupByMonth(events: CalendarEvent[]): MonthGroup[] {
  const groups = new Map<string, MonthGroup>()
  for (const event of events) {
    const date = new Date(event.start)
    const key = getEventMonthKey(date)
    const existing = groups.get(key)
    if (existing) existing.events.push(event)
    else groups.set(key, { key, label: formatEventMonth(date), events: [event] })
  }
  return [...groups.values()]
}

function CalendarEventItem({ event, isPast }: { event: CalendarEvent; isPast: boolean }) {
  const { weekday } = getEventDateParts(new Date(event.start))
  const TitleTag = isPast ? 'h4' : 'h3'

  return (
    <li className={isPast ? 'calendar-event is-past' : 'calendar-event'}>
      <CalendarDateBadge start={event.start} className="calendar-event-date" />
      <div className="calendar-event-body">
        <p className="calendar-event-weekday">{weekday} · {event.category}</p>
        <TitleTag className="calendar-event-title">{event.title}</TitleTag>
        <p className="calendar-event-meta">
          <Clock size={15} aria-hidden="true" />
          {formatEventTimeLabel(event)}
          {event.location ? <span className="calendar-event-location">· {event.location}</span> : null}
        </p>
        {event.note ? <p className="calendar-event-note">{event.note}</p> : null}
        <div className="calendar-event-footer">
          <span className="calendar-event-badge">{event.audience}</span>
          <a
            className="calendar-event-ics"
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
}

export function CalendarList({ events, now }: { events: CalendarEvent[]; now: string }) {
  const nowDate = useMemo(() => new Date(now), [now])
  const categories = useMemo(() => [...new Set(events.map((event) => event.category))].filter(Boolean), [events])
  const [activeCategory, setActiveCategory] = useState('All')

  const visibleEvents = useMemo(
    () => (activeCategory === 'All' ? events : events.filter((event) => event.category === activeCategory)),
    [events, activeCategory],
  )
  const upcomingGroups = useMemo(
    () => groupByMonth(visibleEvents.filter((event) => !isEventPast(event, nowDate))),
    [visibleEvents, nowDate],
  )
  const pastGroups = useMemo(
    () => groupByMonth(visibleEvents.filter((event) => isEventPast(event, nowDate)).reverse()),
    [visibleEvents, nowDate],
  )
  const hasVisibleEvents = upcomingGroups.length > 0 || pastGroups.length > 0

  return (
    <div className="calendar-list">
      {categories.length > 1 && (
        <div className="calendar-filters" role="group" aria-label="Filter events by category">
          {['All', ...categories].map((category) => (
            <button
              key={category}
              type="button"
              className="calendar-filter"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {upcomingGroups.map((group) => (
        <section className="calendar-month" key={group.key} aria-labelledby={`month-${group.key}`}>
          <h2 id={`month-${group.key}`}>{group.label}</h2>
          <ul className="calendar-events">
            {group.events.map((event) => (
              <CalendarEventItem event={event} isPast={false} key={event.id} />
            ))}
          </ul>
        </section>
      ))}

      {pastGroups.length > 0 && (
        <section className="calendar-past" aria-labelledby="past-events-heading">
          <h2 id="past-events-heading">Past events</h2>
          {pastGroups.map((group) => (
            <div className="calendar-month calendar-month--past" key={group.key}>
              <h3>{group.label}</h3>
              <ul className="calendar-events">
                {group.events.map((event) => (
                  <CalendarEventItem event={event} isPast key={event.id} />
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {!hasVisibleEvents && <p className="calendar-empty">More dates will be added soon.</p>}
    </div>
  )
}
