const limits = [
  ["Small images only", "It learned from pictures 32 by 32 pixels. It does badly on large photos, including ordinary phone photos."],
  ["Ten subjects", "Planes, cars, birds, cats, deer, dogs, frogs, horses, ships and trucks. Anything else is new to it."],
  ["One AI generator", "The AI images in its training set, CIFAKE, all came from Stable Diffusion 1.4. Other generators have not been tested."],
  ["Not proof", "The answer is an estimate. Do not use it as evidence that an image is real or fake."],
]

export function Limits() {
  return (
    <section id="limits" className="border-t py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <h2 className="lg:sticky lg:top-28 lg:self-start">What it can’t do</h2>
        <dl className="grid gap-12 md:gap-16">
          {limits.map(([title, text]) => (
            <div key={title}>
              <dt className="text-2xl font-medium tracking-tight md:text-[2rem] md:tracking-[-.035em]">{title}</dt>
              <dd className="mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
