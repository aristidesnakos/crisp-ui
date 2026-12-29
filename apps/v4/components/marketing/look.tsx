"use client"

import * as React from "react"
import { cn } from "cn"

const LOOKS = [
  { id: "house", name: "Ours", swatch: "var(--brand)" },
  { id: "michikanji", name: "MichiKanji", swatch: "#1b365d" },
  { id: "setian", name: "Setian", swatch: "#2f6b38" },
  { id: "plain", name: "Plain shadcn", swatch: "var(--foreground)" },
] as const

type LookId = (typeof LOOKS)[number]["id"]

const LookContext = React.createContext<{
  look: LookId
  setLook: (look: LookId) => void
}>({ look: "house", setLook: () => {} })

/** Shares one choice of look between every `Look` area and switcher inside. */
export function LookProvider({ children }: { children: React.ReactNode }) {
  const [look, setLook] = React.useState<LookId>("house")
  const value = React.useMemo(() => ({ look, setLook }), [look])
  return <LookContext.Provider value={value}>{children}</LookContext.Provider>
}

/** An area whose components take the chosen look's tokens. */
export function Look(props: React.ComponentProps<"div">) {
  const { look } = React.useContext(LookContext)
  return <div data-look={look} {...props} />
}

export function LookSwitcher({ className }: { className?: string }) {
  const { look, setLook } = React.useContext(LookContext)
  return (
    <div
      role="group"
      aria-label="Colours for the live parts"
      className={cn("flex flex-wrap items-center gap-1.5", className)}
    >
      <span className="mr-1 text-sm text-muted-foreground">
        See them in colours from
      </span>
      {LOOKS.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={look === item.id}
          onClick={() => setLook(item.id)}
          className={cn(
            "flex cursor-pointer items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-sm",
            look === item.id
              ? "border-foreground font-medium"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <span
            aria-hidden="true"
            className="size-3 rounded-full"
            style={{ background: item.swatch }}
          />
          {item.name}
        </button>
      ))}
    </div>
  )
}
