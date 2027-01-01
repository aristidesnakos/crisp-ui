// @vitest-environment jsdom
import { act, createElement, type ReactElement } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { LearningSite } from "../registry/crisp/blocks/learning-site"
import { FeedbackWidget } from "../registry/crisp/ui/feedback-widget"
import { OnboardingForm } from "../registry/crisp/ui/onboarding-form"
import { Quiz } from "../registry/crisp/ui/quiz"

// What an automated scan misses: where focus goes when the thing that had it
// unmounts, and what a screen reader hears.

let host: HTMLDivElement
let root: Root

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  host = document.body.appendChild(document.createElement("div"))
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  document.body.replaceChildren()
  vi.unstubAllGlobals()
})

const render = (element: ReactElement) => act(() => root.render(element))

function button(text: string) {
  const found = [...host.querySelectorAll("button")].find((item) =>
    item.textContent?.includes(text)
  )
  if (!found) throw new Error(`No button "${text}"`)
  return found
}

/** Focus then click, as Enter does. */
async function press(element: HTMLElement) {
  await act(async () => {
    element.focus()
    element.click()
  })
}

/** The text a screen reader gets: everything but `aria-hidden`. */
function heard(element: Element) {
  const copy = element.cloneNode(true) as Element
  copy.querySelectorAll("[aria-hidden=true]").forEach((item) => item.remove())
  return copy.textContent
}

function deferred() {
  let resolve!: () => void
  let reject!: (reason: Error) => void
  const promise = new Promise<void>((yes, no) => {
    resolve = yes
    reject = no
  })
  return { promise, resolve, reject }
}

const questions = [
  {
    prompt: "Where does raw chicken go?",
    options: ["Top", "Bottom"],
    answer: 1,
  },
]
const steps = [
  { id: "name", title: "Your name?", type: "text" as const, optional: true },
]

describe("quiz", () => {
  it("names the right answer instead of a letter nobody can hear", async () => {
    await render(createElement(Quiz, { questions }))
    await press(button("Top"))
    const status = host.querySelector("[role=status]")!
    expect(heard(status)).toBe("Not quite. The answer is Bottom")
    expect(status.querySelector("[aria-hidden=true]")?.textContent).toBe("B.")
    expect(heard(button("Bottom"))).toBe("Bottom, right answer")
    expect(heard(button("Top"))).toBe("Top")
  })
})

describe("feedback", () => {
  const open = async (onSend: () => Promise<void>) => {
    await render(createElement(FeedbackWidget, { question: "Clear?", onSend }))
    await press(button("Feedback"))
    await press(host.querySelector<HTMLElement>("input[value='4']")!)
  }

  it("keeps focus in the panel after sending, so Escape still closes it", async () => {
    await open(async () => {})
    await press(button("Send"))
    expect(document.activeElement).toBe(
      host.querySelector("[role=dialog] [role=status] p")
    )
    act(() => {
      document.activeElement!.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
      )
    })
    expect(host.querySelector("[role=dialog]")).toBeNull()
    expect(document.activeElement).toBe(button("Feedback"))
  })

  it("keeps focus on Send while sending and after a failure", async () => {
    const save = deferred()
    const onSend = vi.fn(() => save.promise)
    await open(onSend)
    await press(button("Send"))
    const send = button("Sending")
    // A browser drops focus from a disabled button; jsdom does not.
    expect(send.disabled).toBe(false)
    await press(send)
    expect(onSend).toHaveBeenCalledTimes(1)
    await act(async () => save.reject(new Error("offline")))
    expect(document.activeElement).toBe(send)
    expect(host.querySelector("[role=alert]")?.textContent).toContain(
      "did not send"
    )
  })
})

describe("onboarding form", () => {
  it("moves focus to the done message", async () => {
    await render(
      createElement(OnboardingForm, {
        steps,
        onComplete: () => {},
        done: "All done",
      })
    )
    await press(button("Finish"))
    // Not just its text: the body holds the same words.
    expect(document.activeElement).toBe(host.querySelector("[role=status]"))
    expect(document.activeElement?.textContent).toBe("All done")
  })

  it("leaves focus alone if the person moved on during a slow save", async () => {
    const elsewhere = document.body.appendChild(document.createElement("input"))
    const save = deferred()
    await render(
      createElement(OnboardingForm, { steps, onComplete: () => save.promise })
    )
    await press(button("Finish"))
    elsewhere.focus()
    await act(async () => save.resolve())
    expect(host.textContent).toContain("All set.")
    expect(document.activeElement).toBe(elsewhere)
  })
})

describe("learning site", () => {
  const site = () =>
    createElement(LearningSite, {
      brand: "Brand",
      links: [],
      course: "Course",
      sections: [
        {
          id: "s",
          title: "Section",
          lessons: [
            { id: "1", title: "First" },
            { id: "2", title: "Second" },
          ],
        },
      ],
      lessons: {
        "1": { body: "One", questions },
        "2": { body: "Two", questions },
      },
      onboarding: steps,
      events: [],
    })

  it("moves focus to the new lesson after Next", async () => {
    await render(site())
    await press(button("Bottom"))
    await press(button("Next: Second"))
    expect(document.activeElement?.tagName).toBe("H2")
    expect(document.activeElement?.textContent).toBe("Second")
  })

  it("keeps focus in the outline when a lesson is picked there", async () => {
    await render(site())
    await press(button("Second"))
    expect(document.activeElement).toBe(button("Second"))
  })

  it("puts the form and the lesson at the same heading level", async () => {
    await render(site())
    expect(
      [...host.querySelectorAll("h1,h2,h3,h4")].map((item) => item.tagName)
    ).toEqual(["H2", "H2"])
  })
})
