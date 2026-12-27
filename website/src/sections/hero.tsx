import { ArrowDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { AUTHOR, examples, limit, REPO } from "@/lib/site"
import { cn } from "@/lib/utils"
import { Glass } from "./glass"
import { Report } from "./report"

export function Hero() {
  return (
    <section className="relative isolate">
      <Glass />
      <div className="wrap relative pt-20 pb-24 md:pt-28 md:pb-32">
        <h1 className="max-w-[9em]">Real photo<br /> or AI-made?</h1>
        <p className="mt-6 max-w-[25rem] text-lg leading-relaxed text-[#c3cec8]">
          SynthGuard AI checks very small images, 32 by 32 pixels, and answers Real photo, AI-made or Not sure. Free and open source, made by{" "}
          <a href={AUTHOR} className="rounded-sm text-foreground underline decoration-real/60 underline-offset-4 transition-colors outline-none hover:text-real focus-visible:ring-2 focus-visible:ring-ring">tropicalbee</a>.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg"><a href={REPO}>Get the code</a></Button>
          <Button asChild size="lg" variant="outline" className="bg-background/70"><a href="#report">See the test report <ArrowDown /></a></Button>
        </div>
        <Examples />
        <Report />
      </div>
    </section>
  )
}

/** Two images from the test set with the final model's own answers. */
function Examples() {
  return (
    <figure className="mt-14 max-w-xl lg:absolute lg:top-28 lg:right-[max(2.5rem,calc(50%-34rem))] lg:mt-0 lg:w-[21rem]">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
        {examples.map((item, i) => {
          const answer = item.sure < limit ? "Not sure" : item.leaned
          return (
            <div key={item.subject} className={cn("flex items-center gap-4 rounded-2xl border border-white/14 bg-[#0b120e]/92 p-3 shadow-[0_24px_60px_-12px_rgb(0_0_0/.8),inset_0_1px_0_rgb(255_255_255/.08)]", i === 0 ? "lg:-translate-x-14" : "lg:translate-x-4")}>
              <span role="img" aria-label={item.subject} className="size-24 shrink-0 rounded-xl bg-[url(/examples.png)] bg-[length:200%_100%] [image-rendering:pixelated]" style={{ backgroundPosition: `${i * 100}% 0` }} />
              <span>
                <span className={cn("block text-[1.625rem] leading-tight font-medium tracking-[-.04em]", answer === "Not sure" ? "text-foreground" : "text-made")}>{answer}</span>
                <span className="mt-1.5 block text-sm leading-snug text-muted-foreground">{answer === "Not sure" ? `${item.sure.toFixed(1)}% sure, but it needs ${limit}%` : `${item.sure.toFixed(1)}% sure`}</span>
              </span>
            </div>
          )
        })}
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-[#c3cec8] lg:ml-4 lg:rounded-xl lg:bg-background/75 lg:px-3.5 lg:py-2.5">Its real answers on two test images: an AI-made truck and a real photo of a plane</figcaption>
    </figure>
  )
}
