// Pure helpers for a shared agenda. No React and no dependencies.

export interface AgendaPerson {
  id: string
  name: string
}

export interface AgendaEvent {
  id: string
  /** Local calendar day, "YYYY-MM-DD". */
  date: string
  /** 24-hour "HH:MM". */
  start: string
  end?: string
  title: string
  place?: string
  /** Who it is for: the ids of people. Empty or missing means everyone. */
  people?: string[]
  /** Kept in the list and struck through, so nobody turns up. */
  cancelled?: boolean
}

export interface AgendaDay {
  date: string
  events: AgendaEvent[]
}

/** The events one person needs to see. `null` means everyone's. */
export function eventsFor(events: AgendaEvent[], personId: string | null) {
  if (personId === null) return events
  return events.filter(
    (event) => !event.people?.length || event.people.includes(personId)
  )
}

/** Events grouped by day, both in time order. Days with nothing are left out. */
export function groupByDay(events: AgendaEvent[]): AgendaDay[] {
  const sorted = [...events].sort((a, b) =>
    `${a.date} ${a.start}`.localeCompare(`${b.date} ${b.start}`)
  )
  const days: AgendaDay[] = []
  for (const event of sorted) {
    const last = days.at(-1)
    if (last?.date === event.date) last.events.push(event)
    else days.push({ date: event.date, events: [event] })
  }
  return days
}

/**
 * "Wed 7 Oct". Parsed as UTC on purpose: the string is a calendar day, not a
 * moment, so it must read the same in every time zone.
 */
export function dayLabel(date: string, locale = "en-GB"): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`))
}
