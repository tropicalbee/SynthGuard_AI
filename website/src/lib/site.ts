import data from "@/data.json"

export const AUTHOR = "https://github.com/tropicalbee"
export const REPO = `${AUTHOR}/SynthGuard_AI`
export const { damage, limit, chosen, again, mistakes, examples } = data

// run names are the notebook's own; only "E, F and G voting" and "32px" need explaining to visitors
const names: Record<string, string> = { G: "Small ResNet-18", H: "Three-model ensemble" }
export const runs = data.runs.map((run) => ({ ...run, name: names[run.id] ?? run.name }))
export type Run = (typeof runs)[number]
export const final = runs.find((run) => run.id === chosen)!
export const percent = (value: number) => `${value.toFixed(2)}%`
export const count = (value: number) => value.toLocaleString("en-US")
