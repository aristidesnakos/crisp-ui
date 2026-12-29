"use client"

import * as React from "react"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/new-york-v4/ui/button"

export interface SiteHeaderLink {
  label: string
  href: string
  /** Marks the page the person is on. */
  current?: boolean
}

export interface SiteHeaderProps
  extends Omit<React.ComponentProps<"header">, "children"> {
  /** Your logo or name. Wrap it in a link to your home page. */
  brand: React.ReactNode
  links: SiteHeaderLink[]
  /** The one thing you want people to do, usually a button. Always visible. */
  action?: React.ReactNode
  /** Rendered for each link. Pass your router's link. Default "a". */
  linkComponent?: React.ElementType
}

/**
 * Brand, links and one action. When the header itself is narrow the links fold
 * into a menu button, so it also works inside a column or a preview.
 */
function SiteHeader({
  brand,
  links,
  action,
  linkComponent: LinkComponent = "a",
  className,
  ...props
}: SiteHeaderProps) {
  const [open, setOpen] = React.useState(false)
  const menuId = React.useId()
  const toggleRef = React.useRef<HTMLButtonElement>(null)

  return (
    <header
      className={cn("@container w-full border-b bg-background", className)}
      {...props}
      onKeyDown={(event) => {
        props.onKeyDown?.(event)
        if (event.key === "Escape" && open) {
          setOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <div className="flex h-16 items-center gap-6 px-4 @2xl:px-6">
        <div className="shrink-0 font-semibold tracking-tight">{brand}</div>
        <nav aria-label="Main" className="hidden @2xl:block">
          <ul className="flex list-none items-center gap-1 p-0">
            {links.map((link) => (
              <li key={link.href}>
                <LinkComponent
                  href={link.href}
                  aria-current={link.current ? "page" : undefined}
                  className={cn(
                    "block rounded-md px-3 py-2 text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                    link.current
                      ? "font-medium text-foreground underline decoration-primary decoration-2 underline-offset-8"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.label}
                </LinkComponent>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {action}
          <Button
            ref={toggleRef}
            type="button"
            variant="ghost"
            size="icon"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="@2xl:hidden"
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <nav
        id={menuId}
        aria-label="Menu"
        hidden={!open}
        className="border-t px-2 py-2 @2xl:hidden"
      >
        <ul className="flex list-none flex-col p-0">
          {links.map((link) => (
            <li key={link.href}>
              <LinkComponent
                href={link.href}
                aria-current={link.current ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-md px-3 py-3 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                  link.current && "bg-muted font-medium"
                )}
              >
                {link.label}
              </LinkComponent>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export { SiteHeader }
