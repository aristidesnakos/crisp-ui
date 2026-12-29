"use client"

import { Quiz } from "@/registry/crisp/ui/quiz"

/** The quiz as shown on the wall: two questions, so the score is close by. */
export function WallQuiz() {
  return (
    <Quiz
      className="w-full"
      questions={[
        {
          prompt: "Where does raw chicken go in the fridge?",
          options: ["Top shelf", "Bottom shelf"],
          answer: 1,
          explanation: "Nothing sits below it for the juices to drip on.",
        },
        {
          prompt: "水",
          promptLang: "ja",
          hint: "What does this mean?",
          options: ["Fire", "Water", "Tree", "Mountain"],
          answer: 1,
        },
      ]}
    />
  )
}
