"use client"

import * as React from "react"
import { ArrowLeft, Check } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  stepProblem,
  type OnboardingAnswers,
  type OnboardingStep,
} from "@/registry/crisp/lib/onboarding"
import { Button } from "@/registry/new-york-v4/ui/button"
import { Input } from "@/registry/new-york-v4/ui/input"

export interface OnboardingFormProps
  extends Omit<React.ComponentProps<"form">, "onSubmit" | "children"> {
  steps: OnboardingStep[]
  /**
   * Called with every answer when the last step passes. Return a promise and the
   * button waits for it; if it rejects, the person can try again.
   */
  onComplete: (answers: OnboardingAnswers) => void | Promise<void>
  /** Label of the last button. Default "Finish". */
  finishLabel?: string
  /** Shown once `onComplete` succeeds. */
  done?: React.ReactNode | ((answers: OnboardingAnswers) => React.ReactNode)
  /** The heading level that fits the page around it. Default "h3". */
  headingAs?: "h2" | "h3" | "h4"
}

/**
 * One question at a time, with a progress bar and a way back. Answers stay in
 * memory until `onComplete`.
 */
function OnboardingForm({
  steps,
  onComplete,
  finishLabel = "Finish",
  done = "All set.",
  headingAs: Heading = "h3",
  className,
  ...props
}: OnboardingFormProps) {
  const [at, setAt] = React.useState(0)
  const [answers, setAnswers] = React.useState<OnboardingAnswers>({})
  const [problem, setProblem] = React.useState<string | null>(null)
  const [status, setStatus] = React.useState<"asking" | "saving" | "done">(
    "asking"
  )
  const baseId = React.useId()
  const headingRef = React.useRef<HTMLHeadingElement>(null)
  const formRef = React.useRef<HTMLFormElement>(null)
  const doneRef = React.useRef<HTMLDivElement>(null)
  // The heading takes focus when the step changes, so a keyboard or screen
  // reader user lands on the new question. Not on first render.
  const moved = React.useRef(false)
  // The form unmounts once it is saved, and focus would go with it. Set only if
  // focus was still in the form, so a slow save never pulls someone back.
  const refocus = React.useRef(false)

  React.useEffect(() => {
    if (moved.current) headingRef.current?.focus()
  }, [at])

  React.useEffect(() => {
    if (status === "done" && refocus.current) doneRef.current?.focus()
  }, [status])

  if (status === "done") {
    return (
      <div
        ref={doneRef}
        role="status"
        tabIndex={-1}
        className={cn("flex items-start gap-3 outline-none", className)}
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 pt-1">
          {typeof done === "function" ? done(answers) : done}
        </div>
      </div>
    )
  }

  const step = steps[at]
  if (!step) return null

  const answer = answers[step.id]
  const last = at === steps.length - 1
  const saving = status === "saving"
  const titleId = `${baseId}-title`
  const hintId = `${baseId}-hint`
  const problemId = `${baseId}-problem`
  const describedBy =
    [step.hint && hintId, problem && problemId].filter(Boolean).join(" ") ||
    undefined

  const setAnswer = (value: string | string[]) => {
    setAnswers((all) => ({ ...all, [step.id]: value }))
    setProblem(null)
  }

  const go = (to: number) => {
    moved.current = true
    setProblem(null)
    setAt(to)
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (saving) return
    const found = stepProblem(step, answer)
    if (found) return setProblem(found)
    if (!last) return go(at + 1)

    setStatus("saving")
    try {
      await onComplete(answers)
      const focused = document.activeElement
      refocus.current =
        focused === document.body || !!formRef.current?.contains(focused)
      setStatus("done")
    } catch {
      setStatus("asking")
      setProblem("That did not save. Your answers are still here; try again.")
    }
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={submit}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <div className="flex items-center gap-3">
        <div aria-hidden="true" className="flex flex-1 gap-1.5">
          {steps.map((item, index) => (
            <span
              key={item.id}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none",
                index <= at ? "bg-primary" : "bg-muted"
              )}
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground tabular-nums">
          <span className="sr-only">Step </span>
          {at + 1} of {steps.length}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Heading
            ref={headingRef}
            id={titleId}
            tabIndex={-1}
            className="text-xl font-semibold tracking-tight text-balance outline-none"
          >
            {step.title}
          </Heading>
          {step.hint && (
            <p id={hintId} className="text-sm text-muted-foreground">
              {step.hint}
            </p>
          )}
        </div>

        {step.type === "one" || step.type === "many" ? (
          <div
            role={step.type === "one" ? "radiogroup" : "group"}
            aria-labelledby={titleId}
            aria-describedby={describedBy}
            className="grid gap-2"
          >
            {(step.options ?? []).map((option) => {
              const list = Array.isArray(answer) ? answer : []
              const checked =
                step.type === "one"
                  ? answer === option.value
                  : list.includes(option.value)
              return (
                <label
                  key={option.value}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-lg border bg-background px-4 py-3 transition-colors motion-reduce:transition-none",
                    "has-focus-visible:ring-2 has-focus-visible:ring-ring",
                    checked
                      ? "border-primary ring-1 ring-primary"
                      : "hover:bg-muted"
                  )}
                >
                  <input
                    type={step.type === "one" ? "radio" : "checkbox"}
                    name={`${baseId}-${step.id}`}
                    value={option.value}
                    checked={checked}
                    onChange={() =>
                      setAnswer(
                        step.type === "one"
                          ? option.value
                          : checked
                            ? list.filter((value) => value !== option.value)
                            : [...list, option.value]
                      )
                    }
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 grid size-5 shrink-0 place-items-center border",
                      step.type === "one" ? "rounded-full" : "rounded",
                      checked &&
                        "border-primary bg-primary text-primary-foreground"
                    )}
                  >
                    {checked && <Check className="size-3" />}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-medium">{option.label}</span>
                    {option.description && (
                      <span className="text-sm text-muted-foreground">
                        {option.description}
                      </span>
                    )}
                  </span>
                </label>
              )
            })}
          </div>
        ) : (
          <Input
            key={step.id}
            type={step.type}
            value={typeof answer === "string" ? answer : ""}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder={step.placeholder}
            autoComplete={step.type === "email" ? "email" : undefined}
            aria-labelledby={titleId}
            aria-describedby={describedBy}
            aria-invalid={problem ? true : undefined}
          />
        )}

        <p
          id={problemId}
          role="alert"
          className="min-h-5 text-sm text-[color:var(--destructive-ink,var(--destructive))]"
        >
          {problem}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3">
        {at > 0 ? (
          <Button
            type="button"
            variant="ghost"
            disabled={saving}
            onClick={() => go(at - 1)}
          >
            <ArrowLeft />
            Back
          </Button>
        ) : (
          <span />
        )}
        {/* Not `disabled` while saving: that would drop focus. */}
        <Button
          type="submit"
          aria-disabled={saving || undefined}
          className="aria-disabled:opacity-50"
        >
          {saving ? "Saving…" : last ? finishLabel : "Continue"}
        </Button>
      </div>
    </form>
  )
}

export { OnboardingForm }
