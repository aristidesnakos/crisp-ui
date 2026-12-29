"use client"

import { SiteHeader } from "@/registry/crisp/ui/site-header"
import { Button } from "@/registry/new-york-v4/ui/button"

export default function SiteHeaderDemo() {
  return (
    <SiteHeader
      className="w-full rounded-lg border"
      brand="Harbour Kitchen"
      links={[
        { label: "Lessons", href: "#lessons", current: true },
        { label: "Rota", href: "#rota" },
        { label: "Help", href: "#help" },
      ]}
      action={<Button size="sm">Start lesson 1</Button>}
    />
  )
}
