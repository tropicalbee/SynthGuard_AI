import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Slider({ className, "aria-label": label, "aria-valuetext": valueText, children, ...props }: React.ComponentProps<typeof SliderPrimitive.Root> & { "aria-valuetext"?: string }) {
  return (
    <SliderPrimitive.Root data-slot="slider" className={cn("relative flex w-full touch-none items-center select-none", className)} {...props}>
      <SliderPrimitive.Track data-slot="slider-track" className="relative h-full w-full grow overflow-hidden rounded-xl">
        {children}
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        data-slot="slider-thumb"
        aria-label={label}
        aria-valuetext={valueText}
        className="relative block h-[7.25rem] w-1.5 md:h-[8.25rem] cursor-grab rounded-full bg-white shadow-[0_0_0_5px_var(--color-background)] transition-shadow outline-none after:absolute after:inset-y-0 after:-inset-x-5 focus-visible:shadow-[0_0_0_5px_var(--color-background),0_0_0_7px_var(--color-ring)] active:cursor-grabbing"
      />
    </SliderPrimitive.Root>
  )
}

export { Slider }
