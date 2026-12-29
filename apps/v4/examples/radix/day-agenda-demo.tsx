"use client"

import type { AgendaEvent, AgendaPerson } from "@/registry/crisp/lib/agenda"
import { DayAgenda } from "@/registry/crisp/ui/day-agenda"

const PEOPLE: AgendaPerson[] = [
  { id: "ana", name: "Ana" },
  { id: "tom", name: "Tom" },
]

const EVENTS: AgendaEvent[] = [
  {
    id: "1",
    date: "2026-10-07",
    start: "08:00",
    end: "08:30",
    title: "Kitchen walk-round",
    place: "Back entrance",
  },
  {
    id: "2",
    date: "2026-10-07",
    start: "14:15",
    end: "15:00",
    title: "Allergen practice",
    people: ["ana"],
    cancelled: true,
  },
  {
    id: "3",
    date: "2026-10-08",
    start: "10:00",
    title: "Sign-off with Priya",
    place: "Office",
    people: ["tom"],
  },
]

export default function DayAgendaDemo() {
  return (
    <DayAgenda
      className="max-w-sm"
      label="Training this week"
      events={EVENTS}
      people={PEOPLE}
      today="2026-10-07"
    />
  )
}
