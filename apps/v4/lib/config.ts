export const siteConfig = {
  name: "Real Good Site",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:4000",
  description:
    "Copy the parts good training sites are made of: quizzes, onboarding forms, lesson sidebars, agendas and feedback. Live, open source, ready for your project or your AI assistant.",
  links: {
    github: "https://github.com/aristidesnakos/crisp-ui",
  },
  navItems: [
    { href: "/components", label: "Components" },
    { href: "/sites", label: "Real sites" },
    { href: "/tools", label: "Tools" },
    { href: "/docs", label: "Docs" },
    { href: "/pricing", label: "Pricing" },
  ],
}

// The landing hero. The page and the social card (app/opengraph-image.tsx)
// both read it, so a link preview never shows an old headline.
export const heroCopy = {
  eyebrow: "Parts for training sites",
  lead: "Good sites are made of good parts.",
  emphasis: "Copy these.",
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#0a0a0a",
}
