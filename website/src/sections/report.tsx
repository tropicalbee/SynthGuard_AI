import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { again, chosen, count, percent, runs, type Run } from "@/lib/site"
import { cn } from "@/lib/utils"

const about: Record<string, string> = {
  A: "No neural network. It only measures how much fine and coarse detail an image has.",
  B: "Where SynthGuard started: a ResNet-50 with only its last block trained.",
  C: "The same ResNet-50, with every layer trained.",
  D: "The same network, trained with better settings.",
  E: "Also trained on blurred, shrunk and compressed images.",
  F: "A newer network. It did best of any single model on images held back for checking, so it is the final one.",
  G: "A small network that reads the original 32 by 32 pixels without enlarging them.",
  H: "ConvNeXt-Tiny, the damage-trained ResNet-50 and the small ResNet-18 share the decision. It scores slightly higher, but all three have to run, so the best single model was chosen.",
}

const columns = "grid grid-cols-[minmax(0,1fr)_4.75rem_4rem] items-center gap-3 md:grid-cols-[15rem_minmax(0,1fr)_4.75rem_4rem] md:gap-5"
const START = 50
const at = (value: number) => `${((value - START) / (100 - START)) * 100}%`

export function Report() {
  const [id, setId] = useState(chosen)
  const run = runs.find((item) => item.id === id)!

  return (
    <div id="report" className="relative mt-16 md:mt-24">
      <div aria-hidden className="absolute -inset-x-10 -top-20 h-72 bg-[radial-gradient(closest-side,rgb(70_210_140/.22),transparent)]" />
      <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-card shadow-[0_40px_120px_-20px_rgb(0_0_0/.9),inset_0_1px_0_rgb(255_255_255/.07)]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b px-5 py-4 md:px-6">
          <h2 className="text-[.9375rem] leading-normal tracking-tight">Test report</h2>
          <p className="text-sm text-muted-foreground">Seven models and one combination, scored on the same 20,000 images. Damaged is the average of five kinds of damage.</p>
        </div>

        <div className="grid xl:grid-cols-[minmax(0,1fr)_21rem]">
          <div role="radiogroup" aria-label="Training run" className="flex flex-col p-2 md:p-3">
            <div aria-hidden className={cn(columns, "h-10 px-3 text-[.8125rem] text-muted-foreground")}>
              <span>Model</span>
              <span className="flex justify-between max-md:hidden"><span>{START}%</span><span>75%</span><span>100% right</span></span>
              <span className="flex items-center justify-end gap-1.5"><i className="size-2 rounded-full border-[1.5px] border-current" />Damaged</span>
              <span className="flex items-center justify-end gap-1.5"><i className="size-2 rounded-full bg-current" />Clean</span>
            </div>
            {runs.map((item) => (
              <Row key={item.id} run={item} active={item.id === id} onSelect={() => setId(item.id)} />
            ))}
          </div>
          <Detail run={run} />
        </div>
      </div>
    </div>
  )
}

function Row({ run, active, onSelect }: { run: Run; active: boolean; onSelect: () => void }) {
  return (
    <label
      className={cn(
        columns,
        "relative min-h-12 grow cursor-pointer rounded-lg px-3 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
        active ? "bg-white/[.075] text-foreground" : "text-muted-foreground hover:bg-white/[.035] hover:text-foreground"
      )}
    >
      <input type="radio" name="run" className="sr-only" checked={active} onChange={onSelect} />
      <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 py-2">
        <span className="leading-tight font-medium">{run.name}</span>
        {run.id === chosen && <Badge>Chosen</Badge>}
      </span>
      <span aria-hidden className="relative h-full max-md:hidden">
        <span className="absolute inset-x-0 top-1/2 h-px bg-white/[.07]" />
        <span className={cn("absolute top-1/2 h-0.5 -translate-y-1/2", active ? "bg-foreground" : "bg-white/25")} style={{ left: at(run.damaged), right: `calc(100% - ${at(run.clean)})` }} />
        <i className={cn("absolute top-1/2 size-2.5 -translate-1/2 rounded-full border-2 bg-card", active ? "border-foreground" : "border-white/45")} style={{ left: at(run.damaged) }} />
        <i className={cn("absolute top-1/2 size-2.5 -translate-1/2 rounded-full", active ? "bg-foreground" : "bg-white/55")} style={{ left: at(run.clean) }} />
      </span>
      <span className="text-right tabular-nums"><span className="sr-only">Damaged </span>{percent(run.damaged)}</span>
      <span className="text-right tabular-nums"><span className="sr-only">Clean </span>{percent(run.clean)}</span>
    </label>
  )
}

function Detail({ run }: { run: Run }) {
  const facts = [
    ["Clean images right", percent(run.clean)],
    ["Damaged images right", percent(run.damaged)],
    ["Real photos called AI-made", count(run.realWrong)],
    ["AI images called real", count(run.aiWrong)],
  ]
  return (
    <div className="border-t bg-white/[.015] p-5 md:p-6 xl:border-t-0 xl:border-l" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={run.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }} className="flex h-full flex-col">
          <p className="font-medium">{run.name}</p>
          <p className="mt-2 min-h-[4.5rem] text-sm leading-relaxed text-muted-foreground">{about[run.id]}</p>
          <p className="mt-5 text-6xl font-medium tracking-[-.05em] tabular-nums">{count(run.mistakes)}</p>
          <p className="mt-1 text-sm text-muted-foreground">mistakes in 20,000</p>
          <dl className="mt-6 grid gap-3 text-sm xl:mt-auto xl:pt-6">
            {facts.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          {run.id === chosen && (
            <p className="mt-5 rounded-lg bg-white/[.045] p-3 text-sm leading-relaxed text-muted-foreground">
              Trained a second time to check for luck: {percent(again.clean)} clean, {percent(again.damaged)} damaged.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
