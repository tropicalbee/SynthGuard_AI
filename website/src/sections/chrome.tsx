import { Button } from "@/components/ui/button"
import { AUTHOR, REPO } from "@/lib/site"
import { Menu } from "./menu"

export const links: [string, string][] = [
  ["Report", "#report"],
  ["Answers", "#answers"],
  ["Mistakes", "#mistakes"],
  ["Docs", "#docs"],
  ["Limits", "#limits"],
]

export function Brand() {
  return (
    <a href="#top" className="flex items-center gap-2.5 rounded-sm font-medium tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <img src="./mark.svg" alt="" className="size-6" />
      SynthGuard AI
    </a>
  )
}

export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
    </svg>
  )
}

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[.06] bg-background/85 backdrop-blur-md">
      <nav aria-label="Main" className="wrap flex h-16 items-center gap-1 md:gap-7">
        <Brand />
        <div className="ml-auto hidden gap-7 text-sm text-muted-foreground md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="rounded-sm transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
              {label}
            </a>
          ))}
        </div>
        <Button asChild size="icon" variant="ghost" className="ml-auto size-11 text-foreground md:-mr-3 md:ml-0">
          <a href={REPO} aria-label="SynthGuard AI on GitHub" title="GitHub"><GitHubIcon className="size-5" /></a>
        </Button>
        <Menu />
      </nav>
    </header>
  )
}

const columns: [string, [string, string][]][] = [
  ["On this page", links],
  ["Project", [["Source code", REPO], ["Apache 2.0 license", `${REPO}/blob/main/LICENSE`], ["Model files", "#files"]]],
  ["Data", [["CIFAKE", "https://www.kaggle.com/datasets/birdy654/cifake-real-and-ai-generated-synthetic-images"], ["CIFAR-10", "https://www.cs.toronto.edu/~kriz/cifar.html"]]],
]

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="wrap pt-16 pb-10 md:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
          <div className="col-span-full lg:col-span-1">
            <div className="text-lg"><Brand /></div>
            <p className="mt-4 max-w-[17rem] leading-relaxed text-muted-foreground">Real photo, AI-made or Not sure. For small images, free and open source.</p>
          </div>
          {columns.map(([title, items]) => (
            <nav key={title} aria-label={title}>
              <p className="text-[.9375rem] font-medium">{title}</p>
              <ul className="mt-4 grid gap-1">
                {items.map(([label, href]) => (
                  <li key={href}><a href={href} className="inline-block rounded-sm py-1.5 text-[.9375rem] text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">{label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t pt-8">
          <a href={AUTHOR} className="group flex items-center gap-2 rounded-sm text-[.9375rem] outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <GitHubIcon className="size-5 transition-colors group-hover:text-real" />
            <span><span className="text-muted-foreground">Made by</span> <span className="font-medium transition-colors group-hover:text-real">tropicalbee</span></span>
          </a>
          <p className="text-[.9375rem] text-muted-foreground">Answers are estimates, not proof.</p>
        </div>
      </div>
    </footer>
  )
}
