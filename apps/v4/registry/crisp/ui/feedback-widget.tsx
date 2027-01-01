"use client"

import * as React from "react"
import { Check, MessageSquare, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/new-york-v4/ui/button"

export interface Feedback {
  /** 1 to 5. */
  score: number
  /** Trimmed. Empty when the person wrote nothing. */
  message: string
}

export interface FeedbackFormProps
  extends Omit<React.ComponentProps<"form">, "onSubmit" | "children"> {
  /** What you are asking about, e.g. "How clear was this lesson?" */
  question: string
  /** Says what 1 means. Default "Not at all". */
  lowLabel?: string
  /** Says what 5 means. Default "Very". */
  highLabel?: string
  /** Return a promise and the button waits for it. If it rejects, nothing is lost. */
  onSend: (feedback: Feedback) => void | Promise<void>
  /** Shown after sending. */
  thanks?: React.ReactNode
}

const SCORES = [1, 2, 3, 4, 5]

/** A score from 1 to 5 and an optional note, to place inside a page. */
function FeedbackForm({
  question,
  lowLabel = "Not at all",
  highLabel = "Very",
  onSend,
  thanks = "Thanks. That helps us fix the right thing.",
  className,
  ...props
}: FeedbackFormProps) {
  const [score, setScore] = React.useState<number | null>(null)
  const [message, setMessage] = React.useState("")
  const [status, setStatus] = React.useState<
    "idle" | "sending" | "sent" | "failed"
  >("idle")
  const id = React.useId()
  const rootRef = React.useRef<HTMLDivElement>(null)
  const thanksRef = React.useRef<HTMLParagraphElement>(null)
  // The form unmounts once it is sent, and focus would go with it. Set only if
  // focus was still in the form, so a slow send never pulls someone back.
  const refocus = React.useRef(false)

  React.useEffect(() => {
    if (status === "sent" && refocus.current) thanksRef.current?.focus()
  }, [status])

  const send = async (event: React.FormEvent) => {
    event.preventDefault()
    if (score === null || status === "sending") return
    setStatus("sending")
    try {
      await onSend({ score, message: message.trim() })
      const focused = document.activeElement
      refocus.current =
        focused === document.body || !!rootRef.current?.contains(focused)
      setStatus("sent")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <div ref={rootRef} className={className}>
      <div role="status">
        {status === "sent" && (
          <p
            ref={thanksRef}
            tabIndex={-1}
            className="flex items-start gap-3 py-2 outline-none"
          >
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-3.5" aria-hidden="true" />
            </span>
            <span>{thanks}</span>
          </p>
        )}
      </div>
      {status !== "sent" && (
        <form onSubmit={send} className="flex flex-col gap-4" {...props}>
          <fieldset className="flex min-w-0 flex-col gap-2">
            <legend className="mb-2 font-medium">{question}</legend>
            <div className="grid grid-cols-5 gap-1.5">
              {SCORES.map((value) => (
                <label
                  key={value}
                  className={cn(
                    "grid h-11 cursor-pointer place-items-center rounded-md border text-base font-medium tabular-nums transition-colors motion-reduce:transition-none",
                    "has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background",
                    score === value
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-background hover:bg-muted"
                  )}
                >
                  <input
                    type="radio"
                    name={`${id}-score`}
                    value={value}
                    checked={score === value}
                    onChange={() => setScore(value)}
                    className="sr-only"
                  />
                  {value}
                  {value === 1 && <span className="sr-only">, {lowLabel}</span>}
                  {value === 5 && (
                    <span className="sr-only">, {highLabel}</span>
                  )}
                </label>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex justify-between text-xs text-muted-foreground"
            >
              <span>{lowLabel}</span>
              <span>{highLabel}</span>
            </div>
          </fieldset>
          {/* The note appears once there is a score, so the first ask is one tap. */}
          {score !== null && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${id}-message`} className="text-sm">
                What would make it better?{" "}
                <span className="text-muted-foreground">(optional)</span>
              </label>
              <textarea
                id={`${id}-message`}
                rows={3}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="w-full resize-y rounded-md border bg-background px-3 py-2 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring md:text-sm"
              />
            </div>
          )}
          <div className="flex items-center justify-between gap-3">
            <p
              role="alert"
              className="text-sm text-[color:var(--destructive-ink,var(--destructive))]"
            >
              {status === "failed" ? "That did not send. Try again." : ""}
            </p>
            {/* Not `disabled` while sending: that would drop focus. */}
            <Button
              type="submit"
              disabled={score === null}
              aria-disabled={status === "sending" || undefined}
              className="aria-disabled:opacity-50"
            >
              {status === "sending" ? "Sending…" : "Send"}
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}

export interface FeedbackWidgetProps
  extends Omit<FeedbackFormProps, "className"> {
  /** The button's text. Default "Feedback". */
  label?: string
  /** Classes for the wrapper. Use "fixed right-4 bottom-4 z-50" to float it. */
  className?: string
}

/** A button that opens the form in a small panel above it. */
function FeedbackWidget({
  label = "Feedback",
  className,
  ...form
}: FeedbackWidgetProps) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (open) panelRef.current?.focus({ preventScroll: true })
  }, [open])

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  return (
    <div
      className={cn("relative w-fit", className)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation()
          close()
        }
      }}
    >
      {open && (
        <div
          ref={panelRef}
          id={id}
          role="dialog"
          aria-label={label}
          tabIndex={-1}
          className="absolute right-0 bottom-full z-10 mb-3 w-80 max-w-[calc(100vw-2rem)] rounded-xl border bg-popover p-4 pt-10 text-popover-foreground shadow-lg outline-none"
        >
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Close"
            onClick={close}
            className="absolute top-1.5 right-1.5 size-8"
          >
            <X />
          </Button>
          <FeedbackForm {...form} />
        </div>
      )}
      <Button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen((value) => !value)}
        className="rounded-full shadow-sm"
      >
        <MessageSquare />
        {label}
      </Button>
    </div>
  )
}

export { FeedbackForm, FeedbackWidget }
