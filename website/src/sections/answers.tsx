import { useState } from "react"

import { Slider } from "@/components/ui/slider"
import { limit } from "@/lib/site"
import { cn } from "@/lib/utils"

const cut = 100 - limit

export function Answers() {
  // 0 is certainly AI-made, 100 is certainly a real photo
  const [score, setScore] = useState([97])
  const real = score[0]
  const sure = Math.max(real, 100 - real)
  const answer = sure < limit ? "Not sure" : real > 50 ? "Real photo" : "AI-made"
  const colour = answer === "Not sure" ? "text-muted-foreground" : answer === "Real photo" ? "text-real" : "text-made"

  return (
    <section id="answers" className="border-t py-24 md:py-36">
      <div className="wrap">
        <div className="grid items-end gap-6 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <h2>It answers only when it is 92% sure</h2>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            The model gives every image a score. Move the handle to see which answer each score gets.
          </p>
        </div>

        <div className="mt-12 md:mt-14">
          <output className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <span className={cn("text-[clamp(3.5rem,12vw,9.5rem)] leading-[.95] font-medium tracking-[-.06em] transition-colors duration-200", colour)}>{answer}</span>
            <span className="text-2xl tracking-tight tabular-nums md:pb-4 md:text-3xl">{sure.toFixed(1)}% sure</span>
          </output>
          <Slider
            value={score}
            onValueChange={setScore}
            max={100}
            step={0.5}
            aria-label="Score, from AI-made to real photo"
            aria-valuetext={`${answer}, ${sure.toFixed(1)}% sure`}
            className="mt-8 h-24 md:mt-10 md:h-28"
          >
            <span aria-hidden className="absolute inset-0 flex">
              <span className="bg-made" style={{ width: `${cut}%` }} />
              <span className="grow bg-[repeating-linear-gradient(90deg,#141b17_0_9px,#0e1411_9px_12px)]" />
              <span className="bg-real" style={{ width: `${cut}%` }} />
            </span>
          </Slider>
          <div aria-hidden className="mt-6 grid grid-cols-3 text-sm text-muted-foreground">
            <span><span className="block text-foreground">AI-made</span>{limit}% sure or more</span>
            <span className="text-center"><span className="block text-foreground">Not sure</span>anything between</span>
            <span className="text-right"><span className="block text-foreground">Real photo</span>{limit}% sure or more</span>
          </div>
        </div>
      </div>
    </section>
  )
}
