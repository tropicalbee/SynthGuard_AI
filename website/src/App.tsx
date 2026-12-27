import { useEffect } from "react"

import { Answers } from "@/sections/answers"
import { Damage } from "@/sections/damage"
import { Footer, Nav } from "@/sections/chrome"
import { Docs } from "@/sections/docs"
import { Hero } from "@/sections/hero"
import { Limits } from "@/sections/limits"
import { Mistakes } from "@/sections/mistakes"
import { Files } from "@/sections/files"

export default function App() {
  // the sections exist only after React has drawn them, so a link such as /#docs is followed here
  useEffect(() => {
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView()
  }, [])

  return (
    <div id="top">
      <Nav />
      <Hero />
      <main>
        <Answers />
        <Damage />
        <Mistakes />
        <Docs />
        <Limits />
        <Files />
      </main>
      <Footer />
    </div>
  )
}
