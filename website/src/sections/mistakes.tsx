import { final, mistakes } from "@/lib/site"
import { cn } from "@/lib/utils"

const all = mistakes.map((item, index) => ({ ...item, index }))
const groups = [
  { title: "Real photos it called AI-made", items: all.filter((item) => item.said === "AI-made") },
  { title: "AI-made, called real", items: all.filter((item) => item.said === "Real photo") },
]

export function Mistakes() {
  return (
    <section id="mistakes" className="border-t py-24 md:py-36">
      <div className="wrap">
        <div className="grid items-end gap-6 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <h2>Its most confident mistakes</h2>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            These 12 fooled it the most. It is stricter with real photos: it called {final.realWrong} of them AI-made, and {final.aiWrong} AI images real.
          </p>
        </div>
        <div className="mt-14 grid gap-x-16 gap-y-12 md:mt-20 xl:grid-cols-[minmax(0,6fr)_minmax(0,1fr)]">
          {groups.map(({ title, items }) => (
            <figure key={title}>
              <figcaption className="flex items-end text-xl leading-snug font-medium tracking-[-.025em] xl:min-h-14">{title}</figcaption>
              <ul className={cn("mt-6 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4 md:grid-cols-6 md:gap-x-6", items.length === 1 && "xl:grid-cols-1")}>
                {items.map(({ index, sure }) => (
                  <li key={index}>
                    <span
                      role="img"
                      aria-label={`Test image ${index + 1}`}
                      className="block aspect-square w-full rounded-xl bg-[url(/mistakes.png)] bg-[length:1200%_100%] [image-rendering:pixelated]"
                      style={{ backgroundPosition: `${(index / (mistakes.length - 1)) * 100}% 0` }}
                    />
                    <span className="mt-2.5 block text-sm text-muted-foreground tabular-nums">{sure === 100 ? "Over 99" : sure}% sure</span>
                  </li>
                ))}
              </ul>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
