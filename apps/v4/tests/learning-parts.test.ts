import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

import {
  KIT_COMMAND,
  KIT_PROMPT,
  SITE_PARTS_LIST,
  WORKFLOW_PARTS,
} from "../lib/parts"
import { SITES } from "../lib/sites"
import template from "../registry-crisp.template.json"
import { dayLabel, eventsFor, groupByDay } from "../registry/crisp/lib/agenda"
import { lessonProgress, nextLesson } from "../registry/crisp/lib/lessons"
import {
  answerProblems,
  stepProblem,
  type OnboardingStep,
} from "../registry/crisp/lib/onboarding"

const sections = [
  {
    id: "a",
    title: "A",
    lessons: [
      { id: "1", title: "1" },
      { id: "2", title: "2" },
    ],
  },
  {
    id: "b",
    title: "B",
    lessons: [
      { id: "3", title: "3", locked: true },
      { id: "4", title: "4" },
    ],
  },
]

describe("lessons", () => {
  it("counts only lessons that exist", () => {
    expect(lessonProgress(sections, ["1", "gone"])).toEqual({
      done: 1,
      total: 4,
      percent: 25,
    })
    expect(lessonProgress([], []).percent).toBe(0)
  })

  it("offers the next open lesson, skipping done and locked", () => {
    expect(nextLesson(sections, ["1", "2"], "2")?.id).toBe("4")
  })

  it("goes back to a skipped lesson, and ends with null", () => {
    expect(nextLesson(sections, ["2", "4"], "4")?.id).toBe("1")
    expect(nextLesson(sections, ["1", "2", "4"], "4")).toBeNull()
  })

  it("never offers the lesson that is already open", () => {
    expect(nextLesson(sections, ["1", "2"], "4")).toBeNull()
  })
})

describe("onboarding", () => {
  const one: OnboardingStep = {
    id: "role",
    title: "Role",
    type: "one",
    options: [{ value: "x", label: "X" }],
  }
  const email: OnboardingStep = { id: "email", title: "Email", type: "email" }

  it("asks for an answer unless the step is optional", () => {
    expect(stepProblem(one, undefined)).toBeTruthy()
    expect(stepProblem(email, "   ")).toBeTruthy()
    expect(stepProblem({ ...one, type: "many" }, [])).toBeTruthy()
    expect(stepProblem({ ...one, optional: true }, undefined)).toBeNull()
  })

  it("refuses a value that was not offered", () => {
    expect(stepProblem(one, "x")).toBeNull()
    expect(stepProblem(one, "y")).toBeTruthy()
    expect(stepProblem({ ...one, type: "many" }, ["x", "y"])).toBeTruthy()
  })

  it("checks the shape of an email, even when optional", () => {
    expect(stepProblem(email, "sam@example.com")).toBeNull()
    expect(stepProblem({ ...email, optional: true }, "sam")).toBeTruthy()
  })

  it("lists every step with a problem", () => {
    expect(
      answerProblems([one, email], { role: "x" }).map((p) => p.id)
    ).toEqual(["email"])
  })
})

describe("agenda", () => {
  const event = (
    id: string,
    date: string,
    start: string,
    people?: string[]
  ) => ({
    id,
    date,
    start,
    title: id,
    people,
  })
  const events = [
    event("c", "2026-10-08", "09:00", ["tom"]),
    event("b", "2026-10-07", "14:00", ["ana"]),
    event("a", "2026-10-07", "08:00"),
  ]

  it("groups by day in time order without changing the input", () => {
    const before = [...events]
    expect(
      groupByDay(events).map((d) => [d.date, d.events.map((e) => e.id)])
    ).toEqual([
      ["2026-10-07", ["a", "b"]],
      ["2026-10-08", ["c"]],
    ])
    expect(events).toEqual(before)
  })

  it("keeps events for everyone under each person", () => {
    expect(eventsFor(events, "tom").map((e) => e.id)).toEqual(["c", "a"])
    expect(eventsFor(events, null)).toHaveLength(3)
  })

  it("names the calendar day, whatever the time zone", () => {
    expect(dayLabel("2026-10-07")).toMatch(/Wed.* 7 Oct/)
  })
})

describe("marketing pages", () => {
  const items = new Set(template.items.map((item) => item.name))
  const slugs = SITE_PARTS_LIST.map((part) => part.slug)

  it("only offers parts that are in the registry", () => {
    const offered = [
      ...slugs,
      ...WORKFLOW_PARTS.map((part) => part.slug),
      ...SITES.flatMap((s) => s.pieces.flatMap((p) => p.part ?? [])),
    ]
    expect(offered.filter((slug) => !items.has(slug))).toEqual([])
  })

  it("hands an agent the wired block and the docs of every part in it", () => {
    expect(items.has("learning-site")).toBe(true)
    expect(KIT_PROMPT).toContain(KIT_COMMAND)
    for (const slug of slugs) {
      expect(KIT_PROMPT).toContain(`/docs/components/${slug}.md`)
    }
    const block = template.items.find((item) => item.name === "learning-site")
    for (const slug of slugs) {
      expect(block?.registryDependencies).toContain(
        `__REGISTRY_ORIGIN__/r/${slug}.json`
      )
    }
  })

  it("marks every listed part in the block, so the home page can outline it", () => {
    const source = readFileSync(
      path.join(
        import.meta.dirname,
        "../registry/crisp/blocks/learning-site.tsx"
      ),
      "utf8"
    )
    for (const part of SITE_PARTS_LIST) {
      expect(source).toContain(`data-part="${part.key}"`)
    }
  })

  it("has every teardown image", () => {
    const missing = SITES.flatMap((s) => [
      s.image,
      ...s.pieces.map((p) => p.image.src),
    ]).filter(
      (src) => !existsSync(path.join(import.meta.dirname, "../public", src))
    )
    expect(missing).toEqual([])
  })
})
