import { useRef, useState } from "react"
import { motion } from "motion/react"

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AUTHOR, final, limit, runs } from "@/lib/site"
import { GitHubIcon } from "./chrome"

// each link carries the one fact its section is about
const items = [
  ["Report", "#report", `${runs.length} results`],
  ["Answers", "#answers", `${limit}% cut-off`],
  ["Mistakes", "#mistakes", `${final.mistakes} in 20,000`],
  ["Docs", "#docs", "How it was trained"],
  ["Limits", "#limits", "Small images only"],
  ["Model files", "#files", "53.1 MB"],
]

const move = { duration: 0.3, ease: [0.16, 1, 0.3, 1] } as const
const line = "col-start-1 row-start-1 h-[1.5px] w-5 rounded-full bg-foreground"

/** The page links for phones and small tablets, in a small menu under a two-line button. */
export function Menu() {
  const [open, setOpen] = useState(false)
  const target = useRef<string | null>(null)

  return (
    <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
      <DropdownMenuTrigger
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-3 grid size-11 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
      >
        <motion.span aria-hidden className={line} initial={false} animate={open ? { y: 0, rotate: 45 } : { y: -3.5, rotate: 0 }} transition={move} />
        <motion.span aria-hidden className={line} initial={false} animate={open ? { y: 0, rotate: -45 } : { y: 3.5, rotate: 0 }} transition={move} />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        collisionPadding={12}
        className="w-[min(19rem,calc(100vw-1.5rem))] md:hidden"
        onCloseAutoFocus={(event) => {
          if (!target.current) return
          // scroll only after the menu has closed, or giving focus back would stop it
          event.preventDefault()
          document.querySelector(target.current)?.scrollIntoView()
          history.pushState(null, "", target.current)
          target.current = null
        }}
      >
        {items.map(([label, href, fact]) => (
          <DropdownMenuItem key={href} onSelect={() => { target.current = href }}>
            <span className="font-medium">{label}</span>
            <span className="ml-auto text-sm text-muted-foreground tabular-nums">{fact}</span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <a href={AUTHOR}>
            <GitHubIcon className="size-[1.125rem]" />
            <span><span className="text-muted-foreground">Made by</span> tropicalbee</span>
          </a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
