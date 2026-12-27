import { motion } from "motion/react"

import { damage } from "@/lib/site"

const names: Record<string, string> = { clean: "Clean", blur: "Blurred", shrink: "Shrunk", jpeg: "Compressed", noise: "Noisy", "low contrast": "Low contrast" }

export function Damage() {
  const rows = damage.map((row) => {
    const right = (row.answered * row.right) / 100
    return { ...row, name: names[row.kind], correct: right, wrong: row.answered - right, unsure: 100 - row.answered }
  }).sort((a, b) => a.unsure - b.unsure)

  return (
    <section className="border-t py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div>
          <h2>Harder images, more doubt</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            On clean images it answers 93.9% of the time and is right on 99.8% of those answers. When noise hides the evidence, it says Not sure for one image in four.
          </p>
        </div>
        <figure>
          <div className="grid gap-5">
            {rows.map((row, i) => (
              <div key={row.kind} className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 text-sm sm:grid-cols-[6.5rem_1fr_7.5rem]">
                <span className="font-medium">{row.name}</span>
                <span className="text-right text-muted-foreground tabular-nums sm:order-last">{row.unsure.toFixed(1)}% not sure</span>
                <motion.span
                  className="col-span-2 flex h-9 origin-left gap-0.5 overflow-hidden rounded-md sm:col-span-1"
                  initial={{ scaleX: 0.9, opacity: 0.4 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="bg-[#d5ded9]" style={{ width: `${row.correct}%` }} />
                  <span className="bg-wrong" style={{ width: `${row.wrong}%` }} />
                  <span className="bg-unsure/60" style={{ width: `${row.unsure}%` }} />
                </motion.span>
              </div>
            ))}
          </div>
          <figcaption className="mt-7 flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><i className="size-2.5 rounded-xs bg-[#d5ded9]" />Right answer</span>
            <span className="flex items-center gap-2"><i className="size-2.5 rounded-xs bg-wrong" />Wrong answer</span>
            <span className="flex items-center gap-2"><i className="size-2.5 rounded-xs bg-unsure/60" />Not sure</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
