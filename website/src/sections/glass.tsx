import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react"

const PLATES = 7

/** Seven sheets of glass standing in a row. They fan out on load and spread a little as the page scrolls. */
export function Glass() {
  const still = useReducedMotion()
  const { scrollY } = useScroll()
  const spread = useSpring(useTransform(scrollY, [0, 700], [1, 1.35]), { stiffness: 90, damping: 24 })

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      <div className="absolute top-[-14%] right-[-6%] h-[720px] w-[900px] bg-[radial-gradient(closest-side,rgb(46_170_110/.30),rgb(20_90_58/.12)_55%,transparent)] max-md:top-[14%] max-md:right-[-90%]" />
      <div className="absolute top-[64px] right-[max(-2rem,calc(50vw-44rem))] h-[430px] w-[620px] [perspective:1300px] max-lg:right-[-20rem] max-md:top-[380px] max-md:right-[-250px] max-md:scale-[.72]">
        {Array.from({ length: PLATES }, (_, i) => (
          <Plate key={i} index={i} spread={spread} still={Boolean(still)} />
        ))}
      </div>
    </div>
  )
}

function Plate({ index, spread, still }: { index: number; spread: ReturnType<typeof useSpring>; still: boolean }) {
  const x = useTransform(spread, (s) => (still ? 1 : s) * index * 74)
  const y = useTransform(spread, (s) => (still ? 1 : s) * (index - 3) * -13)
  return (
    <motion.div style={{ x, y, zIndex: PLATES - index }} className="absolute top-8 left-0 h-[390px] w-[300px] [transform-style:preserve-3d]">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, rotateY: -18, rotateZ: 0, x: 120 }}
        animate={{ opacity: 1 - index * 0.085, rotateY: -56, rotateZ: 9, x: 0 }}
        transition={{ duration: 1.3, delay: 0.06 * index, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="plate" />
      </motion.div>
    </motion.div>
  )
}
