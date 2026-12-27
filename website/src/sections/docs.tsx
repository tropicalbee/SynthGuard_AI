import type { ReactNode } from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { again, final, limit, percent } from "@/lib/site"

type Topic = { id: string; title: string; text: ReactNode[]; facts: [string, string][] }

// Every value here comes from the training notebook.
const topics: Topic[] = [
  {
    id: "data",
    title: "The images",
    text: [
      "SynthGuard was trained on CIFAKE, a public set of 120,000 very small images. Each one is 32 by 32 pixels. Half are real photos from a set called CIFAR-10. The other half were made by an AI image generator, Stable Diffusion 1.4, and show the same ten subjects.",
      "10,000 of the images were held back to check the models during training. Another 566 were thrown out because they looked almost the same as an image used for checking or testing. Keeping them would be like showing a student some of the exam answers.",
    ],
    facts: [["Used for training", "89,434"], ["Used for checking", "10,000"], ["Used for the final test", "20,000"], ["Thrown out as near-copies", "566"]],
  },
  {
    id: "damage",
    title: "Damaged images",
    text: [
      "Pictures lose quality when people share them online. To prepare the model for that, three out of every five training images were damaged on purpose. One was compressed as a JPEG, one was blurred, and one was shrunk and then stretched back.",
      "Noise and low contrast were left out of training. They show how the model copes with damage it has never seen, and it makes the most mistakes on those two.",
    ],
    facts: [["Seen in training", "JPEG, blur, shrinking"], ["Never seen", "Noise, low contrast"], ["JPEG quality", "40 to 95"], ["Shrunk to", "18 to 30 pixels"]],
  },
  {
    id: "training",
    title: "Training",
    text: [
      "The model is called ConvNeXt-Tiny. It had already learned to recognise everyday things from ImageNet, a large photo collection, so it did not start from zero. It was then trained on the CIFAKE images, enlarged to 224 by 224 pixels. Many were flipped or moved slightly, which makes them harder to memorise.",
      "It went through all the training images six times. After each round it was checked on the 10,000 images that were held back, and the best round was kept.",
    ],
    facts: [["Rounds", "6"], ["Images per step", "128"], ["Learning rate", "0.0001"], ["Optimizer", "AdamW"], ["Time on a Tesla T4 GPU", `${Math.round(final.minutes ?? 0)} minutes`]],
  },
  {
    id: "choice",
    title: "Choosing the model",
    text: [
      "Seven models were trained, and three of them were also combined into one. The final model is the single one that did best on the held-back images, with clean and damaged images counting equally. The 20,000 test images were used only for the final scores.",
      "Training always involves some luck, so the final model was trained a second time from a different random start. The scores were a little lower, but close.",
    ],
    facts: [["Clean, first time", percent(final.clean)], ["Clean, second time", percent(again.clean)], ["Damaged, first time", percent(final.damaged)], ["Damaged, second time", percent(again.damaged)]],
  },
  {
    id: "doubt",
    title: "When it is not sure",
    text: [
      "A model can sound very sure and still be wrong. To make its confidence more honest, its scores were toned down with a setting called temperature.",
      `Then a cut-off was chosen. The model gives an answer only when it is at least ${limit}% sure. On the held-back images, clean and damaged together, about 99 out of 100 of those answers were right. Below the cut-off it says Not sure.`,
    ],
    facts: [["Cut-off", `${limit}%`], ["Answers right above it", "About 99 in 100"], ["Temperature", "2.0"]],
  },
]

export function Docs() {
  return (
    <section id="docs" className="border-t py-24 md:py-36">
      <div className="wrap">
        <h2>How it was trained</h2>
        <Tabs defaultValue="data" className="mt-10 md:mt-16 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
          <TabsList aria-label="Documentation" className="flex-wrap gap-1 lg:flex-col lg:self-start">
            {topics.map((topic) => (
              <TabsTrigger key={topic.id} value={topic.id}>{topic.title}</TabsTrigger>
            ))}
          </TabsList>
          {topics.map((topic) => (
            <TabsContent key={topic.id} value={topic.id} className="lg:col-start-2 lg:row-start-1 lg:min-h-[24rem]">
              <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_22rem] xl:gap-16">
                <div className="max-w-[38rem] space-y-5 text-lg leading-relaxed text-[#c3cec8]">
                  <h3 className="text-2xl font-medium tracking-[-.03em] text-foreground">{topic.title}</h3>
                  {topic.text.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                </div>
                <dl className="h-fit rounded-2xl border bg-card px-6 py-2">
                  {topic.facts.map(([term, value]) => (
                    <div key={term} className="flex justify-between gap-6 border-b py-4 text-[.9375rem] last:border-0">
                      <dt className="text-muted-foreground">{term}</dt>
                      <dd className="text-right tabular-nums">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
