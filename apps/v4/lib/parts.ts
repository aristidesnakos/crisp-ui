// What the marketing pages say about each part. The parts themselves, their
// docs and their install commands come from the registry; this is only the
// order, the one-line reason to want one, and how it is previewed.

/** Where a visitor installs from, whichever deployment they are reading. */
export const INSTALL_ORIGIN = "https://realgood.site"

export type Part = {
  /** The registry item and docs page. */
  slug: string
  name: string
  /** Why someone would want it, in one sentence. */
  pitch: string
}

/** The parts of a training site, in the order a visitor meets them. */
export const SITE_PARTS_LIST = [
  {
    slug: "site-header",
    name: "Header",
    pitch: "Your main button stays in view at every screen size.",
    key: "header",
    job: "Says where I am and what to do next.",
  },
  {
    slug: "onboarding-form",
    name: "Onboarding form",
    pitch: "One question at a time, so people finish it.",
    key: "onboarding",
    job: "Finds out who I am before it teaches me.",
  },
  {
    slug: "lesson-sidebar",
    name: "Lesson sidebar",
    pitch: "People see how far they are and what comes next.",
    key: "sidebar",
    job: "Shows how far I am and what is left.",
  },
  {
    slug: "quiz",
    name: "Quiz",
    pitch: "Tap an answer and know at once if it was right.",
    key: "quiz",
    job: "Checks that I got it, while I still remember.",
  },
  {
    slug: "day-agenda",
    name: "Day agenda",
    pitch: "Everyone sees their own week, cancellations included.",
    key: "agenda",
    job: "Tells me when to turn up, and where.",
  },
  {
    slug: "feedback-widget",
    name: "Feedback widget",
    pitch: "One tap for a score, then room for a note.",
    key: "feedback",
    job: "Asks me what was unclear, so you can fix it.",
  },
] as const satisfies (Part & { key: string; job: string })[]

/** The parts of a screen that tracks people's training. */
export const WORKFLOW_PARTS: Part[] = [
  {
    slug: "status-strip",
    name: "Status strip",
    pitch: "How it is going, in one number and one bar.",
  },
  {
    slug: "confirm-send",
    name: "Confirm send",
    pitch: "Shows the count first, so nobody emails everyone by accident.",
  },
  {
    slug: "save-bar",
    name: "Save bar",
    pitch: "Appears when something changed, gone when it is saved.",
  },
  {
    slug: "recipient-roster",
    name: "Recipient roster",
    pitch: "One list of people, one switch per channel.",
  },
  {
    slug: "approval-step",
    name: "Approval step",
    pitch: "A sign-off that keeps the reason with it.",
  },
  {
    slug: "audit-timeline",
    name: "Audit timeline",
    pitch: "Who did what, when and why, grouped by day.",
  },
  {
    slug: "alert-rules",
    name: "Alert rules",
    pitch: "Reminder days and quiet hours, written as a sentence.",
  },
  {
    slug: "data-table",
    name: "Data table",
    pitch: "Saved views with live counts, and an action for the rows you pick.",
  },
]

/** The command that installs these items. */
export function installCommand(slugs: string[]) {
  const urls = slugs.map((slug) => `${INSTALL_ORIGIN}/r/${slug}.json`)
  return `npx shadcn@latest add ${urls.join(" ")}`
}

/** The block that installs all of SITE_PARTS_LIST, already wired together. */
export const KIT_COMMAND = installCommand(["learning-site"])

/** The whole training site, as instructions for an AI agent. */
export const KIT_PROMPT = `Goal: build a training site for [who] that teaches [what].

Install: ${KIT_COMMAND}
This is one block, components/learning-site.tsx, with every part below already wired together. If the project has no shadcn setup, run npx shadcn@latest init first.
Read the installed files before writing any code. Use only the props they export.

What each part is for:
${SITE_PARTS_LIST.map((part) => `- ${part.slug}: ${part.job} Docs: ${INSTALL_ORIGIN}/docs/components/${part.slug}.md`).join("\n")}

Full guide, with props and acceptance checks: ${INSTALL_ORIGIN}/docs/components/learning-site.md

Rules:
- Ask me for the lessons, questions and dates. Do not invent facts.
- These are screens only. Saving, sign-in and access control go in my own backend; ask me what I use.
- Run the typechecker and show me the output.`

/** What to say to an agent that can read the web. */
export const AGENT_LINE = `Read ${INSTALL_ORIGIN}/llms.txt, then build me a training site for [who] with its parts.`
