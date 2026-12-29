"use client"

import type { OnboardingStep } from "@/registry/crisp/lib/onboarding"
import { OnboardingForm } from "@/registry/crisp/ui/onboarding-form"

const STEPS: OnboardingStep[] = [
  {
    id: "role",
    title: "Where will you be working?",
    hint: "We put your lessons in the right order.",
    type: "one",
    options: [
      { value: "kitchen", label: "Kitchen", description: "Prep and cooking" },
      {
        value: "floor",
        label: "Front of house",
        description: "Tables and till",
      },
      { value: "both", label: "A bit of both" },
    ],
  },
  {
    id: "known",
    title: "What have you done before?",
    type: "many",
    optional: true,
    options: [
      { value: "hygiene", label: "Food hygiene course" },
      { value: "till", label: "Used a till" },
      { value: "allergens", label: "Handled allergen orders" },
    ],
  },
  {
    id: "name",
    title: "What should we call you?",
    type: "text",
    placeholder: "Sam",
  },
]

export default function OnboardingFormDemo() {
  return (
    <OnboardingForm
      className="w-full max-w-md"
      steps={STEPS}
      finishLabel="See my lessons"
      // Nothing is sent. The wait stands in for your own server.
      onComplete={() => new Promise((resolve) => setTimeout(resolve, 600))}
      done={(answers) => (
        <p>Welcome, {answers.name}. Your first lesson takes three minutes.</p>
      )}
    />
  )
}
