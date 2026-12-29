"use client"

import {
  LearningSite,
  type LearningSiteProps,
} from "@/registry/crisp/blocks/learning-site"

// A made-up restaurant. Nothing here is saved or sent.
const SITE: Omit<LearningSiteProps, "hide"> = {
  brand: "Harbour Kitchen",
  links: [
    { label: "Lessons", href: "#lessons", current: true },
    { label: "Rota", href: "#rota" },
    { label: "Help", href: "#help" },
  ],
  course: "New starter course",
  initialDone: ["hands"],
  sections: [
    {
      id: "day-one",
      title: "Day one",
      lessons: [
        { id: "hands", title: "Washing your hands", minutes: 3 },
        { id: "fridge", title: "Loading the fridge", minutes: 5 },
        { id: "allergens", title: "Allergen orders", minutes: 8 },
      ],
    },
    {
      id: "week-one",
      title: "Week one",
      lessons: [
        { id: "sign-off", title: "Sign-off with your lead", locked: true },
      ],
    },
  ],
  lessons: {
    hands: {
      body: "Wash for 20 seconds with soap and warm water: when you arrive, after raw food, and after every break.",
      questions: [
        {
          prompt: "How long should you wash your hands?",
          options: ["5 seconds", "20 seconds", "2 minutes"],
          answer: 1,
        },
      ],
    },
    fridge: {
      body: "Raw meat drips, so it goes on the bottom shelf. Food that is ready to eat goes above it.",
      questions: [
        {
          prompt: "Where does raw chicken go?",
          options: ["Top shelf", "Middle shelf", "Bottom shelf"],
          answer: 2,
          explanation: "Nothing sits below it for the juices to drip on.",
        },
      ],
    },
    allergens: {
      body: "If a guest mentions an allergy, write it on the ticket and tell the kitchen lead in person.",
      questions: [
        {
          prompt: "A guest asks if the soup has nuts. You are not sure.",
          options: ["Say no", "Ask the kitchen lead", "Suggest the salad"],
          answer: 1,
        },
      ],
    },
  },
  onboarding: [
    {
      id: "role",
      title: "Where will you be working?",
      type: "one",
      options: [
        { value: "kitchen", label: "Kitchen" },
        { value: "floor", label: "Front of house" },
      ],
    },
    {
      id: "name",
      title: "What should we call you?",
      type: "text",
      placeholder: "Sam",
    },
  ],
  today: "2026-10-07",
  events: [
    {
      id: "1",
      date: "2026-10-07",
      start: "08:00",
      end: "08:30",
      title: "Kitchen walk-round",
      place: "Back entrance",
    },
    {
      id: "2",
      date: "2026-10-08",
      start: "10:00",
      title: "Sign-off with Priya",
      place: "Office",
    },
  ],
}

export default function LearningSiteDemo({
  hide,
  className,
}: Pick<LearningSiteProps, "hide" | "className">) {
  return <LearningSite {...SITE} hide={hide} className={className} />
}
