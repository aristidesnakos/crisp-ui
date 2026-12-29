// Pure helpers for a step-by-step form. No React and no dependencies, so you
// can check answers on your server with the same rules.

export interface OnboardingOption {
  value: string
  label: string
  /** A quieter line under the label. */
  description?: string
}

export interface OnboardingStep {
  /** The key this step's answer is stored under. */
  id: string
  /** The question. */
  title: string
  hint?: string
  /** "one" picks a single option, "many" any number, the rest are typed. */
  type: "one" | "many" | "text" | "email"
  /** For "one" and "many". */
  options?: OnboardingOption[]
  placeholder?: string
  /** Lets the person continue without answering. */
  optional?: boolean
}

/** A string for "one", "text" and "email"; a list for "many". */
export type OnboardingAnswers = Record<string, string | string[]>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** What is wrong with the answer to one step, or `null` when it is fine. */
export function stepProblem(
  step: OnboardingStep,
  answer: string | string[] | undefined
): string | null {
  const empty =
    answer === undefined ||
    (typeof answer === "string" ? !answer.trim() : answer.length === 0)

  if (empty) {
    if (step.optional) return null
    if (step.type === "one") return "Pick one to continue."
    if (step.type === "many") return "Pick at least one to continue."
    return "Fill this in to continue."
  }
  if (step.type === "email" && !EMAIL.test(String(answer).trim())) {
    return "Enter an email address, like name@example.com."
  }
  if (step.type === "one" || step.type === "many") {
    const known = (step.options ?? []).map((option) => option.value)
    const picked = typeof answer === "string" ? [answer] : answer
    if (picked.some((value) => !known.includes(value))) {
      return "Pick from the options shown."
    }
  }
  return null
}

/** Every step with a problem. Empty means the answers are ready to save. */
export function answerProblems(
  steps: OnboardingStep[],
  answers: OnboardingAnswers
): { id: string; problem: string }[] {
  return steps.flatMap((step) => {
    const problem = stepProblem(step, answers[step.id])
    return problem ? [{ id: step.id, problem }] : []
  })
}
