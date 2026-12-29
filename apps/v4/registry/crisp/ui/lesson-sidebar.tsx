"use client"

import * as React from "react"
import { Check, Lock } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  lessonProgress,
  type Lesson,
  type LessonSection,
} from "@/registry/crisp/lib/lessons"

export interface LessonSidebarProps
  extends Omit<React.ComponentProps<"nav">, "title" | "onSelect" | "children"> {
  /** The course name. Also names the navigation for screen readers. */
  title: string
  sections: LessonSection[]
  /** The ids of finished lessons. You keep this list. */
  done: string[]
  /** The id of the open lesson. */
  current?: string
  /** Called when a lesson without an `href` is picked. Not called for locked ones. */
  onSelect?: (lesson: Lesson) => void
  /** Rendered for lessons with an `href`. Pass your router's link. Default "a". */
  linkComponent?: React.ElementType
}

/**
 * A course outline: overall progress, then every lesson with its state (done,
 * open, locked). It keeps no state; you own `done` and `current`.
 */
function LessonSidebar({
  title,
  sections,
  done,
  current,
  onSelect,
  linkComponent: LinkComponent = "a",
  className,
  ...props
}: LessonSidebarProps) {
  const progress = lessonProgress(sections, done)

  return (
    <nav
      aria-label={title}
      className={cn("flex w-full flex-col gap-5", className)}
      {...props}
    >
      <div className="flex flex-col gap-2 px-2">
        <p className="font-semibold tracking-tight">{title}</p>
        <div
          role="progressbar"
          aria-label={`${title} progress`}
          aria-valuemin={0}
          aria-valuemax={progress.total}
          aria-valuenow={progress.done}
          aria-valuetext={`${progress.done} of ${progress.total} lessons done`}
          className="h-2 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground tabular-nums">
          {progress.done} of {progress.total} done
        </p>
      </div>

      {sections.map((section) => (
        <div key={section.id} className="flex flex-col gap-1">
          <p className="px-2 text-sm text-muted-foreground">{section.title}</p>
          <ol className="flex list-none flex-col gap-0.5 p-0">
            {section.lessons.map((lesson) => {
              const isDone = done.includes(lesson.id)
              const isCurrent = lesson.id === current
              const status = lesson.locked ? "Locked" : isDone ? "Done" : null
              const row = cn(
                "flex w-full items-center gap-3 rounded-md px-2 py-2 text-left text-sm outline-none",
                "focus-visible:ring-2 focus-visible:ring-ring",
                lesson.locked
                  ? "cursor-not-allowed text-muted-foreground"
                  : "cursor-pointer hover:bg-muted",
                isCurrent && "bg-muted font-medium"
              )
              const inner = (
                <>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full border",
                      isDone
                        ? "border-primary bg-primary text-primary-foreground"
                        : isCurrent
                          ? "border-primary"
                          : "border-border"
                    )}
                  >
                    {lesson.locked ? (
                      <Lock className="size-3" />
                    ) : isDone ? (
                      <Check className="size-3" />
                    ) : isCurrent ? (
                      <span className="size-2 rounded-full bg-primary" />
                    ) : null}
                  </span>
                  <span className="min-w-0 flex-1">{lesson.title}</span>
                  {status && <span className="sr-only">, {status}</span>}
                  {lesson.minutes !== undefined && (
                    <span className="shrink-0 text-xs font-normal text-muted-foreground tabular-nums">
                      {lesson.minutes} min
                    </span>
                  )}
                </>
              )
              return (
                <li key={lesson.id}>
                  {lesson.href && !lesson.locked ? (
                    <LinkComponent
                      href={lesson.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={row}
                    >
                      {inner}
                    </LinkComponent>
                  ) : (
                    <button
                      type="button"
                      aria-current={isCurrent ? "true" : undefined}
                      aria-disabled={lesson.locked || undefined}
                      onClick={() => {
                        if (!lesson.locked) onSelect?.(lesson)
                      }}
                      className={row}
                    >
                      {inner}
                    </button>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      ))}
    </nav>
  )
}

export { LessonSidebar }
