"use client"

import { FeedbackForm } from "@/registry/crisp/ui/feedback-widget"

export default function FeedbackWidgetDemo() {
  return (
    <FeedbackForm
      className="w-full max-w-sm"
      question="How clear was this lesson?"
      // Nothing is sent. The wait stands in for your own server.
      onSend={() => new Promise((resolve) => setTimeout(resolve, 500))}
    />
  )
}
