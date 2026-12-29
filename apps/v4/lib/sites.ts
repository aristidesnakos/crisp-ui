// The sites taken apart under /sites. Each piece is something a visitor can see
// on the live site, with a capture of it. `part` is our copyable version of the
// same idea; a piece without one is not available yet and the page says so.

export type SitePiece = {
  title: string
  /** What the piece does for the person using the site. */
  why: string
  image: { src: string; alt: string; width: number; height: number }
  /** Registry item and docs slug. */
  part?: string
}

export type SiteTeardown = {
  slug: string
  name: string
  href: string
  /** A look in globals.css with this site's colours. */
  look: "michikanji" | "setian"
  summary: string
  lesson: string
  image: string
  alt: string
  pieces: SitePiece[]
}

export const SITES: SiteTeardown[] = [
  {
    slug: "michikanji",
    name: "MichiKanji",
    href: "https://michikanji.com",
    look: "michikanji",
    summary: "Teaches people to read Japanese, one short stop a day.",
    lesson:
      "A learning site works when people always know three things: where to start, how far they are, and whether they got it.",
    image: "/showcase/michikanji-home.webp",
    alt: "MichiKanji home page: a kanji search box above four numbered steps",
    pieces: [
      {
        title: "A course people can see the end of",
        why: "The whole path is on one page, in short numbered stops, and it says which are free. Nobody has to guess how long this will take.",
        image: {
          src: "/showcase/michikanji-path.webp",
          alt: "Tan's Path on MichiKanji: stops 1 to 5, then stops 6 to 14",
          width: 1280,
          height: 1316,
        },
        part: "lesson-sidebar",
      },
      {
        title: "A question right after the lesson",
        why: "Four big answers and a progress bar. You find out what you know now, not at the end of the month.",
        image: {
          src: "/showcase/michikanji-question.webp",
          alt: "MichiKanji quiz, question 1 of 10: how is this kanji read?",
          width: 1280,
          height: 827,
        },
        part: "quiz",
      },
      {
        title: "Feedback from any page",
        why: "The button sits in the same corner everywhere, so a confused learner can say so in the moment.",
        image: {
          src: "/showcase/michikanji-feedback.webp",
          alt: "The Feedback button in the corner of a MichiKanji page",
          width: 1280,
          height: 720,
        },
        part: "feedback-widget",
      },
      {
        title: "Start where you are",
        why: "Four numbered steps on the home page let a beginner start at one and everyone else skip ahead.",
        image: {
          src: "/showcase/michikanji-steps.webp",
          alt: "MichiKanji home page with steps for new and returning learners",
          width: 1280,
          height: 444,
        },
      },
    ],
  },
  {
    slug: "setian",
    name: "Setian",
    href: "https://setian.ai",
    look: "setian",
    summary: "Gives schools an assistant, and each child one clear calendar.",
    lesson:
      "A site for busy people shows the answer first. The product is on the first screen, working, before anyone is asked to book a call.",
    image: "/showcase/setian-home.webp",
    alt: "Setian home page: a headline beside a phone showing a family calendar",
    pieces: [
      {
        title: "One calendar per child",
        why: "Each day lists only what matters to this family. The cancelled tutorial is still there, struck through, so nobody drives to it.",
        image: {
          src: "/showcase/setian-calendar.webp",
          alt: "Setian calendar with a practice and a cancelled maths tutorial",
          width: 680,
          height: 740,
        },
        part: "day-agenda",
      },
      {
        title: "One action, always in view",
        why: "A few plain links and a single button. Whatever a school head reads, the next step is in the same place.",
        image: {
          src: "/showcase/setian-header.webp",
          alt: "Setian header with four links and a Request a call button",
          width: 1280,
          height: 560,
        },
        part: "site-header",
      },
      {
        title: "Answers that show their source",
        why: "Ask in plain words and the reply names the notice it came from, so a parent can check it.",
        image: {
          src: "/showcase/setian-ask.webp",
          alt: "A parent asks about Friday pickup; the answer cites the half-day notice",
          width: 1000,
          height: 840,
        },
      },
      {
        title: "A price you can argue with",
        why: "The calculator starts with an answer and lets each school put in its own numbers.",
        image: {
          src: "/showcase/setian-savings.webp",
          alt: "Setian savings calculator with a five-year chart",
          width: 1280,
          height: 800,
        },
      },
    ],
  },
]

export const getSite = (slug: string) =>
  SITES.find((site) => site.slug === slug)
