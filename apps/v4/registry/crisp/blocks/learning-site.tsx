"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import type { AgendaEvent, AgendaPerson } from "@/registry/crisp/lib/agenda"
import {
  allLessons,
  nextLesson,
  type LessonSection,
} from "@/registry/crisp/lib/lessons"
import type {
  OnboardingAnswers,
  OnboardingStep,
} from "@/registry/crisp/lib/onboarding"
import { DayAgenda } from "@/registry/crisp/ui/day-agenda"
import {
  FeedbackWidget,
  type Feedback,
} from "@/registry/crisp/ui/feedback-widget"
import { LessonSidebar } from "@/registry/crisp/ui/lesson-sidebar"
import { OnboardingForm } from "@/registry/crisp/ui/onboarding-form"
import {
  Quiz,
  type QuizQuestion,
  type QuizResult,
} from "@/registry/crisp/ui/quiz"
import {
  SiteHeader,
  type SiteHeaderLink,
} from "@/registry/crisp/ui/site-header"
import { Button } from "@/registry/new-york-v4/ui/button"

export type LearningSitePart =
  | "header"
  | "sidebar"
  | "onboarding"
  | "quiz"
  | "agenda"
  | "feedback"

export interface LearningSiteLesson {
  /** What the person reads before the quiz. */
  body: React.ReactNode
  questions: QuizQuestion[]
}

export interface LearningSiteProps
  extends Omit<React.ComponentProps<"div">, "children"> {
  brand: React.ReactNode
  links: SiteHeaderLink[]
  course: string
  sections: LessonSection[]
  /** The content of each lesson, by lesson id. */
  lessons: Record<string, LearningSiteLesson>
  /** Lessons finished on an earlier visit. */
  initialDone?: string[]
  onboarding: OnboardingStep[]
  events: AgendaEvent[]
  people?: AgendaPerson[]
  today?: string
  /** Parts to leave out. */
  hide?: LearningSitePart[]
  onOnboarded?: (answers: OnboardingAnswers) => void | Promise<void>
  onLessonDone?: (lessonId: string, result: QuizResult) => void
  onFeedback?: (lessonId: string, feedback: Feedback) => void | Promise<void>
}

/**
 * A whole training site on one screen: header, course outline, a first-visit
 * form, the lesson with its quiz, the week ahead and a feedback button. A
 * finished quiz ticks the lesson off. State is in memory; save it yourself.
 */
export function LearningSite({
  brand,
  links,
  course,
  sections,
  lessons,
  initialDone = [],
  onboarding,
  events,
  people,
  today,
  hide = [],
  onOnboarded,
  onLessonDone,
  onFeedback,
  className,
  ...props
}: LearningSiteProps) {
  const [done, setDone] = React.useState(initialDone)
  const [current, setCurrent] = React.useState(
    () =>
      nextLesson(sections, initialDone)?.id ?? allLessons(sections)[0]?.id ?? ""
  )
  const titleRef = React.useRef<HTMLHeadingElement>(null)
  // Set by Next: that button unmounts, so focus moves to the new lesson. Picking
  // a lesson in the outline keeps focus there.
  const refocus = React.useRef(false)

  React.useEffect(() => {
    if (!refocus.current) return
    refocus.current = false
    titleRef.current?.focus()
  }, [current])

  const shows = (part: LearningSitePart) => !hide.includes(part)

  const lesson = allLessons(sections).find((item) => item.id === current)
  const content = lessons[current]
  const next = nextLesson(sections, done, current)

  return (
    <div
      className={cn(
        "@container w-full bg-background text-foreground",
        className
      )}
      {...props}
    >
      {shows("header") && (
        <SiteHeader data-part="header" brand={brand} links={links} />
      )}
      <div className="flex flex-col gap-8 p-4 @2xl:flex-row @2xl:p-6">
        {shows("sidebar") && (
          <LessonSidebar
            data-part="sidebar"
            title={course}
            sections={sections}
            done={done}
            current={current}
            onSelect={(item) => setCurrent(item.id)}
            className="shrink-0 @2xl:w-52"
          />
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-8 @5xl:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-8">
            {shows("onboarding") && (
              <div
                data-part="onboarding"
                className="rounded-xl border bg-card p-5 text-card-foreground"
              >
                <OnboardingForm
                  headingAs="h2"
                  steps={onboarding}
                  onComplete={(answers) => onOnboarded?.(answers)}
                  done="Thanks. Your lessons are ready below."
                />
              </div>
            )}
            {lesson && (
              <article className="flex flex-col gap-4">
                <h2
                  ref={titleRef}
                  tabIndex={-1}
                  className="text-2xl font-semibold tracking-tight text-balance outline-none"
                >
                  {lesson.title}
                </h2>
                <div className="max-w-prose text-muted-foreground">
                  {content?.body}
                </div>
                {shows("quiz") && !!content?.questions.length && (
                  <Quiz
                    // A new lesson is a new quiz, even with as many questions.
                    key={current}
                    data-part="quiz"
                    questions={content.questions}
                    onComplete={(result) => {
                      setDone((ids) =>
                        ids.includes(current) ? ids : [...ids, current]
                      )
                      onLessonDone?.(current, result)
                    }}
                  />
                )}
                {done.includes(current) && next && (
                  <Button
                    className="self-start"
                    onClick={() => {
                      refocus.current = true
                      setCurrent(next.id)
                    }}
                  >
                    Next: {next.title}
                  </Button>
                )}
              </article>
            )}
          </div>

          {(shows("agenda") || shows("feedback")) && (
            <div className="flex shrink-0 flex-col justify-between gap-6 @5xl:w-64">
              {shows("agenda") && (
                <DayAgenda
                  data-part="agenda"
                  label="Coming up"
                  events={events}
                  people={people}
                  today={today}
                />
              )}
              {shows("feedback") && (
                <div data-part="feedback" className="self-end">
                  <FeedbackWidget
                    key={current}
                    question="How clear was this lesson?"
                    onSend={(feedback) => onFeedback?.(current, feedback)}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
