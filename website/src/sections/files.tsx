import { FileJson, FileText, Package } from "lucide-react"

import { Button } from "@/components/ui/button"
import { REPO } from "@/lib/site"

const files = [
  { icon: Package, name: "model.safetensors", about: "The trained ConvNeXt-Tiny. It gives the same answers as the full-size file on all 20,000 test images.", size: "53.1 MB" },
  { icon: FileJson, name: "synthguard_model.json", about: "Its settings, including the temperature and the cut-off for Not sure.", size: "1 KB" },
  { icon: FileText, name: "Training notebook", about: "Every experiment, setting and result on this page.", size: "338 KB" },
]

export function Files() {
  return (
    <section id="files" className="relative isolate overflow-clip border-t py-24 md:py-36">
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[420px] bg-[radial-gradient(60%_100%_at_50%_100%,rgb(46_170_110/.24),transparent)]" />
      <div className="wrap">
        <h2 className="text-center">Take the model with you</h2>
        <p className="mx-auto mt-5 max-w-md text-center text-lg leading-relaxed text-muted-foreground">Free and open source under Apache 2.0.</p>
        <ul className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-white/12 bg-card">
          {files.map(({ icon: Icon, name, about, size }) => (
            <li key={name} className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-2 border-b p-5 last:border-0 sm:grid-cols-[auto_1fr_auto] md:px-7 md:py-6">
              <Icon aria-hidden className="mt-0.5 size-5 text-real" />
              <div>
                <p className="font-medium">{name}</p>
                <p className="mt-1 max-w-md text-[.9375rem] leading-relaxed text-muted-foreground">{about}</p>
              </div>
              <span className="text-[.9375rem] text-muted-foreground tabular-nums max-sm:col-start-2">{size}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <Button asChild size="lg"><a href={REPO}>Get the code</a></Button>
        </div>
      </div>
    </section>
  )
}
