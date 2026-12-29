"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import {
  dayLabel,
  eventsFor,
  groupByDay,
  type AgendaEvent,
  type AgendaPerson,
} from "@/registry/crisp/lib/agenda"

export interface DayAgendaProps
  extends Omit<React.ComponentProps<"section">, "children"> {
  /** Names the section for screen readers, e.g. "This week". */
  label: string
  events: AgendaEvent[]
  /** Two or more adds a filter with one button per person. */
  people?: AgendaPerson[]
  /** Today as "YYYY-MM-DD", in the reader's time zone. Marks that day. */
  today?: string
  /** For day names. Default "en-GB". */
  locale?: string
  /** Shown when there is nothing to list. */
  empty?: React.ReactNode
}

const INK = ["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5"]

/**
 * What is happening, day by day, for a group or for one person in it. Cancelled
 * events stay in the list, struck through and labelled.
 */
function DayAgenda({
  label,
  events,
  people = [],
  today,
  locale,
  empty = "Nothing planned.",
  className,
  ...props
}: DayAgendaProps) {
  const [person, setPerson] = React.useState<string | null>(null)
  const days = groupByDay(eventsFor(events, person))
  const colour = (id: string) => {
    const index = people.findIndex((item) => item.id === id)
    return `var(${INK[Math.max(index, 0) % INK.length]})`
  }

  return (
    <section
      aria-label={label}
      className={cn("flex w-full flex-col gap-5", className)}
      {...props}
    >
      {people.length > 1 && (
        <div role="group" aria-label="Show" className="flex flex-wrap gap-1.5">
          {[{ id: null, name: "Everyone" }, ...people].map((item) => (
            <button
              key={item.id ?? "everyone"}
              type="button"
              aria-pressed={person === item.id}
              onClick={() => setPerson(item.id)}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
                person === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background hover:bg-muted"
              )}
            >
              {item.id !== null && (
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ background: colour(item.id) }}
                />
              )}
              {item.name}
            </button>
          ))}
        </div>
      )}

      {days.length === 0 && (
        <p className="text-sm text-muted-foreground">{empty}</p>
      )}

      {days.map((day) => (
        <div key={day.date} className="flex flex-col gap-2">
          <h3 className="flex items-baseline gap-2 text-sm font-semibold">
            {dayLabel(day.date, locale)}
            {day.date === today && (
              <span className="font-normal text-muted-foreground">Today</span>
            )}
          </h3>
          <ul className="flex list-none flex-col gap-2 p-0">
            {day.events.map((event) => (
              <li
                key={event.id}
                className="flex gap-4 rounded-lg border bg-card px-4 py-3 text-card-foreground"
              >
                <p
                  className={cn(
                    "w-11 shrink-0 text-sm font-medium tabular-nums",
                    event.cancelled && "text-muted-foreground line-through"
                  )}
                >
                  <time>{event.start}</time>
                  {event.end && (
                    <span className="block font-normal text-muted-foreground">
                      <span className="sr-only">to </span>
                      {event.end}
                    </span>
                  )}
                </p>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "font-medium",
                      event.cancelled && "text-muted-foreground line-through"
                    )}
                  >
                    {event.title}
                  </p>
                  {event.place && (
                    <p className="text-sm text-muted-foreground">
                      {event.place}
                    </p>
                  )}
                  {(event.cancelled || !!event.people?.length) && (
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      {event.cancelled && (
                        <span className="font-medium text-[color:var(--destructive-ink,var(--destructive))]">
                          Cancelled
                        </span>
                      )}
                      {event.people?.map((id) => (
                        <span key={id} className="flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className="size-2 rounded-full"
                            style={{ background: colour(id) }}
                          />
                          {people.find((item) => item.id === id)?.name ?? id}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export { DayAgenda }
