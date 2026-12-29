"use client"

import { cn } from "cn"
import { Check, Copy, Terminal } from "lucide-react"

import { trackEvent } from "@/lib/events"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"
import { Button } from "@/registry/new-york-v4/ui/button"

type Kind = "prompt" | "command"

function CopyAction({
  value,
  label,
  kind,
  item,
  primary,
  inverse,
  size,
}: {
  value: string
  label: string
  kind: Kind
  item: string
  primary: boolean
  inverse: boolean
  size: "sm" | "lg"
}) {
  const { copyToClipboard, isCopied } = useCopyToClipboard({
    onCopy: () =>
      trackEvent({
        name: "copy_registry_add_command",
        properties: { item, kind },
      }),
  })
  const Icon = kind === "prompt" ? Copy : Terminal
  return (
    <Button
      type="button"
      size={size}
      variant={inverse ? "ghost" : primary ? "default" : "outline"}
      onClick={() => copyToClipboard(value)}
      className={cn(
        inverse &&
          "px-2.5 text-background hover:bg-background/15 hover:text-background dark:hover:bg-background/15",
        inverse &&
          primary &&
          "bg-background text-foreground hover:bg-background/85 hover:text-foreground dark:hover:bg-background/85"
      )}
    >
      {isCopied ? <Check /> : <Icon />}
      {/* Both words are laid out, so the button keeps its width. */}
      <span
        className={cn(
          "grid text-left",
          // A phone has room for one worded button in the dark label.
          inverse && !primary && "max-sm:sr-only"
        )}
      >
        <span
          className={cn("col-start-1 row-start-1", isCopied && "invisible")}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className={cn("col-start-1 row-start-1", !isCopied && "invisible")}
        >
          Copied
        </span>
      </span>
      <span className="sr-only">: {item}</span>
      <span role="status" className="sr-only">
        {isCopied ? "Copied" : ""}
      </span>
    </Button>
  )
}

/** One button for a line of text to give an agent. */
export function CopyLine({ value }: { value: string }) {
  return (
    <CopyAction
      kind="prompt"
      value={value}
      label="Copy line"
      item="for your agent"
      size="sm"
      primary
      inverse={false}
    />
  )
}

/** The two ways to take something: a prompt for an AI agent, or the command. */
export function CopyActions({
  item,
  command,
  prompt,
  promptLabel = "Copy for AI",
  size = "sm",
  inverse = false,
}: {
  item: string
  command: string
  prompt?: string
  promptLabel?: string
  size?: "sm" | "lg"
  /** For a dark label: no borders, light text. */
  inverse?: boolean
}) {
  const shared = { item, size, inverse }
  return (
    <>
      {prompt ? (
        <CopyAction
          {...shared}
          kind="prompt"
          value={prompt}
          label={promptLabel}
          primary
        />
      ) : null}
      <CopyAction
        {...shared}
        kind="command"
        value={command}
        label="Command"
        primary={!prompt}
      />
    </>
  )
}
