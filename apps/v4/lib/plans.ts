// The paid offers, in one place so every page that shows a price agrees.
// The line: everything is free while it runs on sample data; the paid work is
// getting it safely live with real people's records. Write only what one person
// can deliver, and make no compliance or security-certification claims.

const BOOKING_URL = "https://cal.com/ari-nakos/chat"

export type OfferId = "review" | "launch"

export type Offer = {
  id: OfferId
  name: string
  price: string
  note: string
  blurb: string
  cta: string
  features: string[]
}

export const REVIEW: Offer = {
  id: "review",
  name: "Launch review",
  price: "$350",
  note: "once",
  blurb:
    "You built it with your AI assistant. We check it before people sign in.",
  cta: "Book a launch review",
  features: [
    "We test sign-in and what each role can see and change",
    "We try to open other people's records, so you know if someone else could",
    "A written list of what to fix, most urgent first",
    "One call to go through it",
    "The $350 comes off the price if you then ask us to launch it",
  ],
}

export const LAUNCH: Offer = {
  id: "launch",
  name: "Done-for-you launch",
  price: "$1,500",
  note: "once, for our first three launches",
  blurb: "We take one training site or tracker live for you.",
  cta: "Book a launch call",
  features: [
    "Your content, name and colours in place of the samples",
    "Sign-in, and roles for who sees what",
    "Progress and records saved in a database you own",
    "A handover call, so you can run it without us",
    "30 days of help after launch",
  ],
}

export const OFFERS = [REVIEW, LAUNCH]

/** The booking page, with the offer already written in the notes. */
export function bookingUrl(offer?: Offer) {
  return offer
    ? `${BOOKING_URL}?notes=${encodeURIComponent(`I'm interested in: ${offer.name} (${offer.price})`)}`
    : BOOKING_URL
}
