// Pure helpers for a course outline. No React and no dependencies, so you can
// use them in a test or on your server too.

export interface Lesson {
  id: string
  title: string
  /** Where the lesson lives. Leave out to handle the click with `onSelect`. */
  href?: string
  /** How long it takes, shown as "5 min". */
  minutes?: number
  /** Shown with a lock and cannot be opened. */
  locked?: boolean
}

export interface LessonSection {
  id: string
  title: string
  lessons: Lesson[]
}

/** Every lesson, in reading order. */
export function allLessons(sections: LessonSection[]): Lesson[] {
  return sections.flatMap((section) => section.lessons)
}

/** How far along someone is. An id in `done` that is not a lesson is ignored. */
export function lessonProgress(sections: LessonSection[], done: string[]) {
  const lessons = allLessons(sections)
  const finished = lessons.filter((lesson) => done.includes(lesson.id)).length
  return {
    done: finished,
    total: lessons.length,
    percent: lessons.length ? Math.round((finished / lessons.length) * 100) : 0,
  }
}

/**
 * The lesson to open next: the first after `currentId` that is neither done nor
 * locked, then the first such lesson from the top. `null` when none is left.
 */
export function nextLesson(
  sections: LessonSection[],
  done: string[],
  currentId?: string
): Lesson | null {
  const lessons = allLessons(sections)
  const at = lessons.findIndex((lesson) => lesson.id === currentId)
  return (
    [...lessons.slice(at + 1), ...lessons.slice(0, at + 1)].find(
      (lesson) =>
        lesson.id !== currentId && !lesson.locked && !done.includes(lesson.id)
    ) ?? null
  )
}
