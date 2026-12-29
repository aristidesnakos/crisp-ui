"use client"

import * as React from "react"

import type { LessonSection } from "@/registry/crisp/lib/lessons"
import { LessonSidebar } from "@/registry/crisp/ui/lesson-sidebar"

const SECTIONS: LessonSection[] = [
  {
    id: "day-one",
    title: "Day one",
    lessons: [
      { id: "hands", title: "Washing your hands", minutes: 3 },
      { id: "fridge", title: "Loading the fridge", minutes: 5 },
      { id: "allergens", title: "Allergen orders", minutes: 8 },
    ],
  },
  {
    id: "week-one",
    title: "Week one",
    lessons: [
      { id: "closing", title: "Closing down", minutes: 6 },
      { id: "sign-off", title: "Sign-off with your lead", locked: true },
    ],
  },
]

export default function LessonSidebarDemo() {
  const [current, setCurrent] = React.useState("fridge")
  const [done, setDone] = React.useState(["hands"])

  return (
    <LessonSidebar
      className="max-w-xs"
      title="New starter course"
      sections={SECTIONS}
      done={done}
      current={current}
      onSelect={(lesson) => {
        // Moving on ticks off the lesson you were reading.
        setDone((ids) => (ids.includes(current) ? ids : [...ids, current]))
        setCurrent(lesson.id)
      }}
    />
  )
}
